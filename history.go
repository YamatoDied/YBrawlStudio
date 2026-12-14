package main

// The game only shows the last ~25 battles, so the app keeps its own list of every battle it sees.
// That gives match counts and time in matches for this stream, today and since tracking began.
// The game doesn't tell total hours played, so time before tracking can't be known.

import (
	"crypto/sha1"
	"encoding/hex"
	"encoding/json"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"
)

type Battle struct {
	T        string `json:"t"` // battleTime as the game writes it, also the key
	Mode     string `json:"mode,omitempty"`
	Type     string `json:"type,omitempty"`
	R        string `json:"r"`             // w, l or d
	Dur      int    `json:"dur,omitempty"` // seconds, when the game says
	Brawler  int    `json:"b,omitempty"`
	Trophies int    `json:"tc,omitempty"` // trophy change
	Group    string `json:"g,omitempty"`  // who played (sorted tags), to join ranked rounds into one match
	P        int    `json:"p,omitempty"`  // the update (poll) that first saw this battle, see Poll
	// 1.5.0: details for the Profile tab. Battles saved by older versions don't have them.
	Map   string `json:"map,omitempty"`
	Star  int    `json:"star,omitempty"` // star player of the battle: 1 = me, 2 = a teammate, 3 = the other team
	Mates []Pl   `json:"mates,omitempty"`
	Foes  []Pl   `json:"foes,omitempty"`
}

// Pl is another player in a battle: tag, name and the brawler they played.
type Pl struct {
	Tag  string `json:"t"`
	Name string `json:"n,omitempty"`
	B    int    `json:"b,omitempty"`
}

// Poll is one successful update of the player, kept so each ranked match can show the Elo it gave or took.
// The game's battle log has no Elo change, so it is the difference between the Elo before and after the
// update that first showed the match. Only updates where something changed are kept.
type Poll struct {
	N    int       `json:"n"`
	T    time.Time `json:"t"`
	Elo  *int      `json:"e,omitempty"`
	Cont bool      `json:"c,omitempty"` // the update before it was a few minutes earlier in the same run, so nothing was missed
}

type History struct {
	mu      sync.Mutex
	dir     string
	tag     string
	Since   time.Time      `json:"since"`
	Battles []Battle       `json:"battles"`
	Polls   []Poll         `json:"polls,omitempty"`
	Names   map[int]string `json:"names,omitempty"` // brawler id -> name, as the battle log writes it
	lastOK  time.Time      // last successful update in this run (not saved: after a restart the first update can't be trusted)
	gap     time.Time      // when an update found a full log with no battle we already had: older matches were missed
}

// maxPolls: Elo updates kept for the Elo graph (only updates where something changed are kept). 1.4 kept 2000.
const maxPolls = 40000

// contGap: two updates further apart than this may have missed a match in between.
const contGap = 10 * time.Minute

func historyFile(dir, tag string) string { return filepath.Join(dir, "history-"+tag+".json") }

// Wipe deletes the saved match and Elo history of every player tag.
func (h *History) Wipe() error {
	h.mu.Lock()
	defer h.mu.Unlock()
	h.tag, h.Since, h.Battles, h.Polls, h.Names, h.lastOK, h.gap = "", time.Time{}, nil, nil, nil, time.Time{}, time.Time{}
	var first error
	for _, pat := range []string{"history-*.json", "history-*.json.tmp"} {
		files, _ := filepath.Glob(filepath.Join(h.dir, pat))
		for _, f := range files {
			if err := os.Remove(f); err != nil && !os.IsNotExist(err) && first == nil {
				first = err
			}
		}
	}
	return first
}

func (h *History) load(tag string) {
	if h.tag == tag {
		return
	}
	h.tag, h.Since, h.Battles, h.Polls, h.Names, h.lastOK, h.gap = tag, time.Time{}, nil, nil, nil, time.Time{}, time.Time{}
	if tag == "" {
		return
	}
	var x struct {
		Since   time.Time      `json:"since"`
		Battles []Battle       `json:"battles"`
		Polls   []Poll         `json:"polls"`
		Names   map[int]string `json:"names"`
	}
	readJSON(historyFile(h.dir, tag), &x)
	h.Since, h.Battles, h.Polls, h.Names = x.Since, x.Battles, x.Polls, x.Names
}

func parseBattleTime(s string) (time.Time, bool) {
	t, err := time.Parse("20060102T150405.000Z", s)
	if err != nil {
		t, err = time.Parse("20060102T150405Z", s)
	}
	return t, err == nil
}

func sameTag(a, b string) bool { return cleanTag(a) == cleanTag(b) && cleanTag(a) != "" }

// Add merges a battle log into the history and notes the player's Elo at this update. Returns how many battles were new.
func (h *History) Add(tag string, logJSON []byte, elo *int) int {
	return h.addAt(tag, logJSON, elo, time.Now().UTC())
}

func (h *History) addAt(tag string, logJSON []byte, elo *int, now time.Time) int {
	var log struct {
		Items []struct {
			BattleTime string `json:"battleTime"`
			Event      struct {
				Mode string `json:"mode"`
				Map  string `json:"map"`
			} `json:"event"`
			Battle struct {
				Mode         string     `json:"mode"`
				Type         string     `json:"type"`
				Result       string     `json:"result"`
				Rank         int        `json:"rank"`
				Duration     int        `json:"duration"`
				TrophyChange int        `json:"trophyChange"`
				Players      []player   `json:"players"`
				Teams        [][]player `json:"teams"`
				StarPlayer   *player    `json:"starPlayer"`
			} `json:"battle"`
		} `json:"items"`
	}
	if json.Unmarshal(logJSON, &log) != nil {
		return 0
	}
	h.mu.Lock()
	defer h.mu.Unlock()
	h.load(tag)
	if h.Since.IsZero() {
		h.Since = now
	}
	cont := !h.lastOK.IsZero() && now.Sub(h.lastOK) >= 0 && now.Sub(h.lastOK) <= contGap
	h.lastOK = now
	n := 1
	if len(h.Polls) > 0 {
		n = h.Polls[len(h.Polls)-1].N + 1
	}
	have := map[string]bool{}
	for _, b := range h.Battles {
		have[b.T] = true
	}
	if !cont && len(h.Battles) > 0 && len(log.Items) >= 25 {
		overlap := false
		for _, it := range log.Items {
			if have[it.BattleTime] {
				overlap = true
				break
			}
		}
		if !overlap {
			h.gap = now
		}
	}
	added := 0
	for _, it := range log.Items {
		b := it.Battle
		if _, ok := parseBattleTime(it.BattleTime); !ok || have[it.BattleTime] {
			continue
		}
		r := ""
		switch {
		case b.Result == "victory":
			r = "w"
		case b.Result == "defeat":
			r = "l"
		case b.Result == "draw":
			r = "d"
		case b.Rank > 0:
			mode := b.Mode
			if mode == "" {
				mode = it.Event.Mode
			}
			limit := 2
			if strings.Contains(strings.ToLower(mode), "solo") || len(b.Players) > 0 {
				limit = 4
			}
			if b.Rank <= limit {
				r = "w"
			} else {
				r = "l"
			}
		}
		if r == "" {
			continue
		}
		mode := b.Mode
		if mode == "" {
			mode = it.Event.Mode
		}
		nb := Battle{T: it.BattleTime, Mode: mode, Type: b.Type, R: r, Dur: b.Duration, Trophies: b.TrophyChange, P: n, Map: it.Event.Map}
		people := b.Players
		for _, team := range b.Teams {
			people = append(people, team...)
		}
		nb.Group = groupKey(people)
		mine := -1 // my team in a team battle
		for i, team := range b.Teams {
			for _, p := range team {
				if sameTag(p.Tag, tag) {
					mine = i
				}
			}
		}
		for _, p := range people {
			if id, name := p.used(); id != 0 && name != "" {
				if h.Names == nil {
					h.Names = map[int]string{}
				}
				h.Names[id] = name
			}
			if sameTag(p.Tag, tag) {
				nb.Brawler, _ = p.used()
			}
		}
		for i, team := range b.Teams {
			for _, p := range team {
				if sameTag(p.Tag, tag) {
					continue
				}
				id, _ := p.used()
				x := Pl{Tag: cleanTag(p.Tag), Name: p.Name, B: id}
				if i == mine {
					nb.Mates = append(nb.Mates, x)
				} else if mine >= 0 {
					nb.Foes = append(nb.Foes, x)
				}
			}
		}
		if len(b.Teams) == 0 {
			for _, p := range b.Players {
				if !sameTag(p.Tag, tag) {
					id, _ := p.used()
					nb.Foes = append(nb.Foes, Pl{Tag: cleanTag(p.Tag), Name: p.Name, B: id})
				}
			}
		}
		if sp := b.StarPlayer; sp != nil && cleanTag(sp.Tag) != "" {
			nb.Star = 3
			if sameTag(sp.Tag, tag) {
				nb.Star = 1
			} else {
				for _, m := range nb.Mates {
					if m.Tag == cleanTag(sp.Tag) {
						nb.Star = 2
					}
				}
			}
		}
		h.Battles = append(h.Battles, nb)
		have[nb.T] = true
		added++
	}
	keep := added > 0 || !cont || len(h.Polls) == 0 || !sameInt(h.Polls[len(h.Polls)-1].Elo, elo)
	if keep {
		h.Polls = append(h.Polls, Poll{N: n, T: now, Elo: copyInt(elo), Cont: cont})
		if len(h.Polls) > maxPolls {
			h.Polls = h.Polls[len(h.Polls)-maxPolls:]
		}
	}
	if added > 0 {
		sort.Slice(h.Battles, func(i, j int) bool { return h.Battles[i].T < h.Battles[j].T })
		if len(h.Battles) > 50000 {
			h.Battles = h.Battles[len(h.Battles)-50000:]
		}
	}
	if keep {
		b, _ := json.Marshal(map[string]any{"since": h.Since, "battles": h.Battles, "polls": h.Polls, "names": h.Names})
		tmp := historyFile(h.dir, tag) + ".tmp"
		if os.WriteFile(tmp, b, 0o600) == nil {
			os.Rename(tmp, historyFile(h.dir, tag))
		}
	}
	return added
}

func sameInt(a, b *int) bool { return (a == nil && b == nil) || (a != nil && b != nil && *a == *b) }

func copyInt(a *int) *int {
	if a == nil {
		return nil
	}
	v := *a
	return &v
}

type player struct {
	Tag     string `json:"tag"`
	Name    string `json:"name"`
	Brawler struct {
		ID   int    `json:"id"`
		Name string `json:"name"`
	} `json:"brawler"`
	Brawlers []struct {
		ID   int    `json:"id"`
		Name string `json:"name"`
	} `json:"brawlers"`
}

// used: the brawler this player played (id and name).
func (p player) used() (int, string) {
	if p.Brawler.ID != 0 {
		return p.Brawler.ID, p.Brawler.Name
	}
	if len(p.Brawlers) > 0 {
		return p.Brawlers[0].ID, p.Brawlers[0].Name
	}
	return 0, ""
}

// groupKey names the set of players in a battle. Rounds of one ranked match have the same players.
func groupKey(people []player) string {
	tags := make([]string, 0, len(people))
	for _, p := range people {
		if t := cleanTag(p.Tag); t != "" {
			tags = append(tags, t)
		}
	}
	if len(tags) == 0 {
		return ""
	}
	sort.Strings(tags)
	sum := sha1.Sum([]byte(strings.Join(tags, ",")))
	return hex.EncodeToString(sum[:6])
}

func isRanked(b Battle) bool { return strings.HasSuffix(b.Type, "Ranked") }

// Match is one game as the player sees it. A ranked match is a best of 3: the battle log lists each
// round on its own, so rounds with the same players, close in time, are joined until one side has 2 wins.
type Match struct {
	End      time.Time
	R        string // w, l or d
	Ranked   bool
	Rounds   int
	Wins     int // rounds won (ranked)
	Losses   int // rounds lost (ranked)
	Flawless bool
	Live     bool // still being played
	Dur      int
	LastT    string // battleTime of the last round
	LastP    int    // the update that first showed the last round
	FirstP   int    // the update that first showed the first round
	// 1.5.0 details (empty for battles saved by older versions)
	Mode     string
	Map      string
	Brawler  int
	Seq      string // round results in the order played, like "wlw"
	Stars    int    // rounds where I was the star player
	StarSeen bool   // the game named a star player in some round
	Trophies int    // trophy change (trophy games)
	Mates    []Pl   // teammates in the last round
	Foes     []Pl   // the other team in the last round
}

// detail copies the 1.5.0 details of one battle into the match.
func (m *Match) detail(b Battle) {
	if b.Mode != "" {
		m.Mode = b.Mode
	}
	if b.Map != "" {
		m.Map = b.Map
	}
	if b.Brawler != 0 {
		m.Brawler = b.Brawler
	}
	if b.Star == 1 {
		m.Stars++
	}
	if b.Star != 0 {
		m.StarSeen = true
	}
	if len(b.Mates) > 0 || len(b.Foes) > 0 {
		m.Mates, m.Foes = b.Mates, b.Foes
	}
	m.Seq += b.R
}

const roundGap = 8 * time.Minute // longest pause between two rounds of one match

// Matches turns battles (oldest first) into matches (oldest first).
func Matches(bs []Battle, now time.Time) []Match {
	var out []Match
	var cur *Match
	var curGroup string
	var curLast time.Time
	closeCur := func() {
		if cur == nil {
			return
		}
		out = append(out, finish(*cur))
		cur = nil
	}
	for _, b := range bs {
		t, ok := parseBattleTime(b.T)
		if !ok {
			continue
		}
		if !isRanked(b) {
			closeCur()
			m := Match{End: t, R: b.R, Rounds: 1, Dur: b.Dur, LastT: b.T, LastP: b.P, FirstP: b.P, Trophies: b.Trophies}
			m.detail(b)
			out = append(out, m)
			continue
		}
		join := cur != nil && cur.Wins < 2 && cur.Losses < 2 && t.Sub(curLast) <= roundGap && t.Sub(curLast) >= 0 &&
			(b.Group == "" || curGroup == "" || b.Group == curGroup)
		if !join {
			closeCur()
			cur = &Match{Ranked: true, FirstP: b.P}
			curGroup = b.Group
		}
		cur.Rounds++
		cur.detail(b)
		cur.Dur += b.Dur
		cur.End = t
		cur.LastT, cur.LastP = b.T, b.P
		cur.R = b.R // the last round of a finished best of 3 is always won by the match winner
		switch b.R {
		case "w":
			cur.Wins++
		case "l":
			cur.Losses++
		}
		curLast = t
	}
	if cur != nil {
		m := *cur
		if m.Wins < 2 && m.Losses < 2 && now.Sub(m.End) < 10*time.Minute {
			m.Live = true
		}
		out = append(out, finish(m))
	}
	return out
}

func finish(m Match) Match {
	if m.Ranked {
		switch {
		case m.Wins >= 2:
			m.R = "w"
		case m.Losses >= 2:
			m.R = "l"
		}
		m.Flawless = m.R == "w" && m.Wins == 2 && m.Losses == 0 && m.Rounds == 2
	}
	return m
}

type Count struct {
	Games    int `json:"games"` // matches (a ranked best of 3 counts once)
	Wins     int `json:"wins"`
	Losses   int `json:"losses"`
	Ranked   int `json:"ranked"`   // ranked matches
	RWins    int `json:"rwins"`    // ranked matches won
	RLosses  int `json:"rlosses"`  // ranked matches lost
	Flawless int `json:"flawless"` // ranked 2-0 wins
	Rounds   int `json:"rounds"`   // every battle in the log, ranked rounds one by one
	Seconds  int `json:"seconds"`  // time in matches, from the battles' durations
}

func (c *Count) add(m Match) {
	c.Rounds += m.Rounds
	c.Seconds += m.Dur
	if m.Live {
		return // counted once it ends
	}
	c.Games++
	if m.R == "w" {
		c.Wins++
	} else if m.R == "l" {
		c.Losses++
	}
	if m.Ranked {
		c.Ranked++
		if m.R == "w" {
			c.RWins++
		} else if m.R == "l" {
			c.RLosses++
		}
	}
	if m.Flawless {
		c.Flawless++
	}
}

// Stats counts matches for this stream, today (local time) and everything tracked.
// A match belongs to the time it ended.
func (h *History) Stats(tag string, sessionStart time.Time, now time.Time) map[string]any {
	h.mu.Lock()
	defer h.mu.Unlock()
	h.load(tag)
	var stream, today, total Count
	y, m, d := now.Local().Date()
	midnight := time.Date(y, m, d, 0, 0, 0, 0, time.Local)
	for _, mt := range Matches(h.Battles, now) {
		total.add(mt)
		if !mt.End.Before(midnight) {
			today.add(mt)
		}
		if !mt.End.Before(sessionStart) {
			stream.add(mt)
		}
	}
	missed := !h.gap.IsZero() && !h.gap.Before(sessionStart)
	return map[string]any{"stream": stream, "today": today, "total": total, "since": h.Since, "missed": missed}
}

// EloChanges gives the Elo each recent ranked match gave or took, keyed by the time of its last round
// (Unix ms). A match gets a number only when it is certain: the update that first showed it came a few
// minutes after the one before (nothing missed), it is the only ranked match that ended in that update,
// and the change has the right sign (a win never loses Elo, a loss never gains). The game may update the
// battle log and the Elo a moment apart, so a match and an Elo change seen in two updates in a row are
// joined. Anything else is left out: no number is better than a wrong one.
func (h *History) EloChanges(tag string, now time.Time, last int) map[string]int {
	h.mu.Lock()
	defer h.mu.Unlock()
	h.load(tag)
	return eloChanges(h.Battles, h.Polls, now, last)
}

const lagGap = 5 * time.Minute // longest wait between a match showing up and its Elo changing

func eloChanges(bs []Battle, polls []Poll, now time.Time, last int) map[string]int {
	out := map[string]int{}
	if len(polls) < 2 {
		return out
	}
	// ranked matches by the update that showed their last round. A best of 3 that never got to 2 wins
	// (a player left, or it is the first round of the next match) counts only when nothing complete is there.
	full, part := map[int][]Match{}, map[int][]Match{}
	for _, m := range Matches(bs, now) {
		if !m.Ranked || m.Live || m.LastP <= 0 {
			continue
		}
		if m.Wins >= 2 || m.Losses >= 2 {
			full[m.LastP] = append(full[m.LastP], m)
		} else {
			part[m.LastP] = append(part[m.LastP], m)
		}
	}
	type half struct {
		m     *Match // a match seen with no Elo change yet
		delta int    // or an Elo change seen with no match yet
		t     time.Time
	}
	var carry *half
	give := func(m Match, d int) {
		ok := d != 0 && d <= 200 && d >= -200 && !(m.R == "w" && d < 0) && !(m.R == "l" && d > 0)
		if ok {
			out[strconv.FormatInt(m.End.UnixMilli(), 10)] = d
		}
	}
	for i := 1; i < len(polls); i++ {
		p, prev := polls[i], polls[i-1]
		ms := full[p.N]
		if len(ms) == 0 {
			ms = part[p.N]
		}
		if !p.Cont || p.Elo == nil || prev.Elo == nil {
			carry = nil
			continue
		}
		d := *p.Elo - *prev.Elo
		if carry != nil && p.T.Sub(carry.t) > lagGap {
			carry = nil
		}
		switch {
		case len(ms) > 1:
			carry = nil
		case len(ms) == 1 && d != 0:
			if carry != nil { // something half-seen just before: can't tell which change is whose
				carry = nil
				continue
			}
			give(ms[0], d)
		case len(ms) == 1: // the match is in, its Elo not yet
			if carry != nil && carry.m == nil {
				give(ms[0], carry.delta)
				carry = nil
			} else if carry != nil {
				carry = nil
			} else {
				m := ms[0]
				carry = &half{m: &m, t: p.T}
			}
		case d != 0: // Elo moved with no new match
			if carry != nil && carry.m != nil {
				give(*carry.m, d)
				carry = nil
			} else if carry != nil {
				carry = nil
			} else {
				carry = &half{delta: d, t: p.T}
			}
		}
	}
	if last > 0 && len(out) > last {
		keys := make([]string, 0, len(out))
		for k := range out {
			keys = append(keys, k)
		}
		sort.Slice(keys, func(i, j int) bool {
			return len(keys[i]) > len(keys[j]) || len(keys[i]) == len(keys[j]) && keys[i] > keys[j]
		})
		for _, k := range keys[last:] {
			delete(out, k)
		}
	}
	return out
}

// AllMatches gives every tracked match of the player, oldest first, with the Elo updates and brawler names.
func (h *History) AllMatches(tag string, now time.Time) ([]Match, []Poll, map[int]string, time.Time, map[string]int) {
	h.mu.Lock()
	defer h.mu.Unlock()
	h.load(tag)
	names := map[int]string{}
	for k, v := range h.Names {
		names[k] = v
	}
	polls := append([]Poll(nil), h.Polls...)
	return Matches(h.Battles, now), polls, names, h.Since, eloChanges(h.Battles, h.Polls, now, 0)
}
