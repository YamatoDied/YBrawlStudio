package main

// 1.5.0 Profile tab: what the app learns besides the player's own battle log.
//   - Opponents and teammates: right after a ranked match the app looks up the other 5 players once,
//     so the match report can show their rank and Elo. Lookups are cached and limited per hour.
//   - Today's maps: the game's event rotation, checked every 20 minutes.
//   - Friends: the profiles of up to 8 friends the player adds, checked every 10 minutes, for a race chart.
// Everything is saved in scout-<TAG>.json next to the match history.

import (
	"encoding/json"
	"net/url"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"time"
)

type Scouted struct {
	Name     string    `json:"n,omitempty"`
	Elo      *int      `json:"e,omitempty"`
	Rank     string    `json:"r,omitempty"` // rankedRankName as the game writes it
	Best     *int      `json:"be,omitempty"`
	Trophies int       `json:"tr,omitempty"`
	At       time.Time `json:"at"`
	Miss     bool      `json:"miss,omitempty"` // the game didn't answer for this tag
}

// RP: one player's Elo and rank at the time of a match.
type RP struct {
	Elo  *int   `json:"e,omitempty"`
	Rank string `json:"r,omitempty"`
}

// Report keeps the other players' Elo and rank as they were right after one ranked match.
type Report struct {
	At time.Time     `json:"at"`
	P  map[string]RP `json:"p"`
}

type Friend struct {
	Name     string     `json:"n,omitempty"`
	Elo      *int       `json:"e,omitempty"`
	Rank     string     `json:"r,omitempty"`
	Trophies int        `json:"tr,omitempty"`
	At       time.Time  `json:"at"`
	Miss     bool       `json:"miss,omitempty"`
	Pts      [][2]int64 `json:"pts,omitempty"` // [unix seconds, Elo], only when the Elo changed
}

type Scout struct {
	mu      sync.Mutex
	dir     string
	tag     string
	Players map[string]Scouted `json:"players"`
	Reports map[string]Report  `json:"reports"` // key: battleTime of the match's last round
	Friends map[string]*Friend `json:"friends"`
	calls   []time.Time        // lookups in the last hour (not saved)
	events  json.RawMessage    // the game's event rotation (not saved)
	evAt    time.Time
}

const (
	scoutFresh    = 3 * time.Hour    // a looked-up player is reused for this long
	scoutWindow   = 3 * time.Hour    // matches older than this get no report any more
	scoutPerRun   = 6                // lookups in one update
	scoutPerHour  = 90               // lookups per hour at most
	friendEvery   = 10 * time.Minute // how often a friend's profile is checked
	eventsEvery   = 20 * time.Minute
	maxFriends    = 8
	maxScouted    = 4000
	maxReports    = 6000
	maxFriendPts  = 3000
	scoutFilePref = "scout-"
)

func scoutFile(dir, tag string) string { return filepath.Join(dir, scoutFilePref+tag+".json") }

func (s *Scout) load(tag string) {
	if s.tag == tag && s.Players != nil {
		return
	}
	s.tag, s.Players, s.Reports, s.Friends = tag, map[string]Scouted{}, map[string]Report{}, map[string]*Friend{}
	if tag == "" {
		return
	}
	var x struct {
		Players map[string]Scouted `json:"players"`
		Reports map[string]Report  `json:"reports"`
		Friends map[string]*Friend `json:"friends"`
	}
	readJSON(scoutFile(s.dir, tag), &x)
	if x.Players != nil {
		s.Players = x.Players
	}
	if x.Reports != nil {
		s.Reports = x.Reports
	}
	if x.Friends != nil {
		s.Friends = x.Friends
	}
}

func (s *Scout) saveLocked() {
	if s.tag == "" {
		return
	}
	if len(s.Players) > maxScouted { // drop the oldest lookups
		type kv struct {
			k  string
			at time.Time
		}
		var all []kv
		for k, v := range s.Players {
			all = append(all, kv{k, v.At})
		}
		sort.Slice(all, func(i, j int) bool { return all[i].at.After(all[j].at) })
		for _, x := range all[maxScouted:] {
			delete(s.Players, x.k)
		}
	}
	if len(s.Reports) > maxReports {
		keys := make([]string, 0, len(s.Reports))
		for k := range s.Reports {
			keys = append(keys, k)
		}
		sort.Strings(keys)
		for _, k := range keys[:len(keys)-maxReports] {
			delete(s.Reports, k)
		}
	}
	b, _ := json.Marshal(map[string]any{"players": s.Players, "reports": s.Reports, "friends": s.Friends})
	tmp := scoutFile(s.dir, s.tag) + ".tmp"
	if os.WriteFile(tmp, b, 0o600) == nil {
		os.Rename(tmp, scoutFile(s.dir, s.tag))
	}
}

// Wipe deletes everything the scout saved, for every player tag.
func (s *Scout) Wipe() error {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.tag, s.Players, s.Reports, s.Friends, s.calls, s.events, s.evAt = "", nil, nil, nil, nil, nil, time.Time{}
	var first error
	for _, pat := range []string{scoutFilePref + "*.json", scoutFilePref + "*.json.tmp"} {
		files, _ := filepath.Glob(filepath.Join(s.dir, pat))
		for _, f := range files {
			if err := os.Remove(f); err != nil && !os.IsNotExist(err) && first == nil {
				first = err
			}
		}
	}
	return first
}

// budget: how many more lookups are allowed now (per update and per hour).
func (s *Scout) budget(now time.Time) int {
	keep := s.calls[:0]
	for _, t := range s.calls {
		if now.Sub(t) < time.Hour {
			keep = append(keep, t)
		}
	}
	s.calls = keep
	n := scoutPerHour - len(s.calls)
	if n > scoutPerRun {
		n = scoutPerRun
	}
	return n
}

// profileInfo: the few fields of a player profile the scout keeps.
type profileInfo struct {
	Name     string `json:"name"`
	Elo      *int   `json:"rankedElo"`
	Rank     string `json:"rankedRankName"`
	Best     *int   `json:"highestAllTimeRankedElo"`
	Trophies int    `json:"trophies"`
}

// lookup asks the game for players' profiles. get returns the raw profile, or an error.
type getFunc func(path string) (json.RawMessage, int, error)

func playerPath(tag string) string { return "/players/" + url.PathEscape("#"+tag) }

// Run does the scout's work after a successful update of the player: reports for recent ranked
// matches, the event rotation, and friends. It is given the matches and a way to ask the game.
// Returns true if something changed.
func (s *Scout) Run(tag string, ms []Match, friends []string, lookOpponents bool, now time.Time, get getFunc) bool {
	s.mu.Lock()
	s.load(tag)
	// which players are needed: those of finished ranked matches of the last hours without a report
	var need []string
	want := map[string]bool{}
	var open []Match
	if lookOpponents {
		for i := len(ms) - 1; i >= 0; i-- {
			m := ms[i]
			if now.Sub(m.End) > scoutWindow {
				break
			}
			if !m.Ranked || m.Live || len(m.Foes) == 0 || len(m.Seq) < 2 {
				continue
			}
			if _, done := s.Reports[m.LastT]; done {
				continue
			}
			open = append(open, m)
			for _, p := range append(append([]Pl(nil), m.Mates...), m.Foes...) {
				if p.Tag == "" || want[p.Tag] {
					continue
				}
				want[p.Tag] = true
				if x, ok := s.Players[p.Tag]; !ok || now.Sub(x.At) > scoutFresh {
					need = append(need, p.Tag)
				}
			}
		}
	}
	// friends due for a check
	var due []string
	for _, f := range friends {
		f = cleanTag(f)
		if f == "" || f == tag {
			continue
		}
		if x, ok := s.Friends[f]; !ok || now.Sub(x.At) >= friendEvery {
			due = append(due, f)
		}
	}
	evDue := now.Sub(s.evAt) >= eventsEvery
	left := s.budget(now)
	s.mu.Unlock()

	changed := false
	ask := func(tag string) (profileInfo, bool) {
		var p profileInfo
		raw, code, err := get(playerPath(tag))
		s.mu.Lock()
		s.calls = append(s.calls, now)
		s.mu.Unlock()
		if err != nil || json.Unmarshal(raw, &p) != nil {
			return p, code == 404 // a tag that doesn't exist won't appear later either
		}
		return p, true
	}
	for _, t := range need {
		if left <= 0 {
			break
		}
		left--
		p, ok := ask(t)
		s.mu.Lock()
		if ok && s.tag == tag && s.Players != nil {
			s.Players[t] = Scouted{Name: p.Name, Elo: p.Elo, Rank: p.Rank, Best: p.Best, Trophies: p.Trophies, At: now, Miss: p.Name == "" && p.Elo == nil}
			changed = true
		}
		s.mu.Unlock()
	}
	for _, t := range due {
		if left <= 0 {
			break
		}
		left--
		p, ok := ask(t)
		s.mu.Lock()
		if s.tag != tag || s.Friends == nil {
			s.mu.Unlock()
			continue
		}
		fr := s.Friends[t]
		if fr == nil {
			fr = &Friend{}
			s.Friends[t] = fr
		}
		fr.At = now
		if ok && (p.Name != "" || p.Elo != nil) {
			fr.Name, fr.Rank, fr.Trophies, fr.Miss = p.Name, p.Rank, p.Trophies, false
			if p.Elo != nil && (fr.Elo == nil || *fr.Elo != *p.Elo || len(fr.Pts) == 0) {
				fr.Pts = append(fr.Pts, [2]int64{now.Unix(), int64(*p.Elo)})
				if len(fr.Pts) > maxFriendPts {
					fr.Pts = fr.Pts[len(fr.Pts)-maxFriendPts:]
				}
			}
			fr.Elo = copyInt(p.Elo)
		} else {
			fr.Miss = true
		}
		changed = true
		s.mu.Unlock()
	}
	if evDue {
		raw, _, err := get("/events/rotation")
		s.mu.Lock()
		s.evAt = now
		if err == nil {
			s.events = raw
		}
		s.mu.Unlock()
	}

	s.mu.Lock()
	defer s.mu.Unlock()
	if s.tag != tag || s.Players == nil { // the profile was reset meanwhile
		return false
	}
	// a report is written once every player of the match is known (or the game didn't know them)
	for _, m := range open {
		rep := Report{At: now, P: map[string]RP{}}
		ok := true
		for _, p := range append(append([]Pl(nil), m.Mates...), m.Foes...) {
			x, seen := s.Players[p.Tag]
			if !seen || now.Sub(x.At) > scoutFresh {
				ok = false
				break
			}
			if !x.Miss {
				rep.P[p.Tag] = RP{Elo: copyInt(x.Elo), Rank: x.Rank}
			}
		}
		if ok {
			s.Reports[m.LastT] = rep
			changed = true
		}
	}
	// friends that were removed stop being kept
	keep := map[string]bool{}
	for _, f := range friends {
		keep[cleanTag(f)] = true
	}
	for k := range s.Friends {
		if !keep[k] {
			delete(s.Friends, k)
			changed = true
		}
	}
	if changed {
		s.saveLocked()
	}
	return changed
}

// View gives what the Profile tab needs: reports, the players they mention, friends and the event rotation.
func (s *Scout) View(tag string) (map[string]Report, map[string]*Friend, json.RawMessage) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.load(tag)
	reps := make(map[string]Report, len(s.Reports))
	for k, v := range s.Reports {
		reps[k] = v
	}
	fr := map[string]*Friend{}
	for k, v := range s.Friends {
		c := *v
		c.Pts = append([][2]int64(nil), v.Pts...)
		fr[k] = &c
	}
	return reps, fr, s.events
}

// Report gives one match's report, if there is one.
func (s *Scout) Report(tag, key string) (Report, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.load(tag)
	r, ok := s.Reports[key]
	return r, ok
}

// cleanFriends keeps valid, distinct tags, at most maxFriends.
func cleanFriends(list []string, me string) []string {
	out := []string{}
	seen := map[string]bool{}
	for _, f := range list {
		t := cleanTag(f)
		if len(t) < 3 || len(t) > 14 || seen[t] || t == cleanTag(me) || strings.Trim(t, "0123456789PYLQGRJCUV") != "" {
			continue
		}
		seen[t] = true
		out = append(out, "#"+t)
		if len(out) == maxFriends {
			break
		}
	}
	return out
}
