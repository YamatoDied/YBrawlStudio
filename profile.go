package main

// 1.5.0 Profile tab: everything the app tracked about the player, in one answer (GET /api/profile),
// and the latest ranked match with its report for the overlay that pops up after a match.

import (
	"encoding/json"
	"strconv"
	"time"
)

// PM: one match as the Profile tab reads it.
type PM struct {
	K     string `json:"k"`            // battleTime of the last round, the match's key
	T     int64  `json:"t"`            // end, unix ms
	R     string `json:"r"`            // w, l, d
	Rk    bool   `json:"rk,omitempty"` // ranked
	Live  bool   `json:"live,omitempty"`
	Seq   string `json:"seq,omitempty"` // ranked round results in order
	Mode  string `json:"mode,omitempty"`
	Map   string `json:"map,omitempty"`
	B     int    `json:"b,omitempty"`
	Dur   int    `json:"dur,omitempty"`
	D     *int   `json:"d,omitempty"`  // Elo change, when it could be matched
	Eb    *int   `json:"eb,omitempty"` // Elo before the match
	Tc    int    `json:"tc,omitempty"` // trophy change
	St    int    `json:"st,omitempty"` // rounds I was the star player
	Ss    bool   `json:"ss,omitempty"` // the game named a star player
	Mates []Pl   `json:"m,omitempty"`
	Foes  []Pl   `json:"f,omitempty"`
}

const profileMaxMatches = 6000
const profileMaxPolls = 30000

// eloBefore: the Elo at the update before the one that showed the match's last round.
func eloBefore(polls []Poll, n int) *int {
	lo, hi := 0, len(polls)
	for lo < hi { // polls are in order of N
		mid := (lo + hi) / 2
		if polls[mid].N < n {
			lo = mid + 1
		} else {
			hi = mid
		}
	}
	if lo > 0 && lo < len(polls) && polls[lo].N == n && polls[lo].Cont {
		return copyInt(polls[lo-1].Elo)
	}
	return nil
}

func toPM(m Match, polls []Poll, ch map[string]int) PM {
	x := PM{K: m.LastT, T: m.End.UnixMilli(), R: m.R, Rk: m.Ranked, Live: m.Live, Mode: m.Mode, Map: m.Map, B: m.Brawler,
		Dur: m.Dur, Tc: m.Trophies, St: m.Stars, Ss: m.StarSeen, Mates: m.Mates, Foes: m.Foes}
	if m.Ranked {
		x.Seq = m.Seq
		if d, ok := ch[strconv.FormatInt(x.T, 10)]; ok {
			d := d
			x.D = &d
			x.Eb = eloBefore(polls, m.LastP)
		}
	}
	return x
}

// Profile: matches, Elo updates, brawler names, reports, friends, today's events, goal.
func (f *Fetcher) Profile() map[string]any {
	st := f.store.GetSettings()
	tag := cleanTag(st.Tag)
	out := map[string]any{"tag": tag, "now": time.Now().UnixMilli(), "goal": map[string]any{"elo": st.GoalElo, "date": st.GoalDate},
		"scout": !st.NoScout, "matches": []PM{}, "polls": [][3]int64{}}
	f.mu.Lock()
	if f.player != nil {
		out["player"] = f.player
	}
	f.mu.Unlock()
	if tag == "" {
		return out
	}
	ms, polls, names, since, ch := f.history.AllMatches(tag, time.Now())
	if len(ms) > profileMaxMatches {
		ms = ms[len(ms)-profileMaxMatches:]
	}
	list := make([]PM, 0, len(ms))
	for _, m := range ms {
		list = append(list, toPM(m, polls, ch))
	}
	if len(polls) > profileMaxPolls {
		polls = polls[len(polls)-profileMaxPolls:]
	}
	pp := make([][3]int64, 0, len(polls))
	for _, p := range polls {
		if p.Elo == nil {
			continue
		}
		c := int64(0)
		if p.Cont {
			c = 1
		}
		pp = append(pp, [3]int64{p.T.UnixMilli(), int64(*p.Elo), c})
	}
	reps, friends, events := f.scout.View(tag)
	// only the reports of matches still in the list
	keep := map[string]Report{}
	for _, m := range list {
		if r, ok := reps[m.K]; ok {
			keep[m.K] = r
		}
	}
	out["matches"], out["polls"], out["names"], out["reports"], out["friends"] = list, pp, names, keep, friends
	if !since.IsZero() {
		out["since"] = since.UnixMilli()
	}
	if len(events) > 0 && json.Valid(events) {
		out["events"] = events
	}
	return out
}

// lastReport: the latest finished ranked match of the last 30 minutes, with its report when there is one,
// and the average Elo a win and a loss brought over the last 60 ranked matches.
func (f *Fetcher) lastReport(tag string, now time.Time) (any, any) {
	ms, polls, names, _, ch := f.history.AllMatches(tag, now)
	var w, l, nw, nl int
	var last any
	seen := 0
	for i := len(ms) - 1; i >= 0 && seen < 60; i-- {
		m := ms[i]
		if !m.Ranked || m.Live {
			continue
		}
		if d, ok := ch[strconv.FormatInt(m.End.UnixMilli(), 10)]; ok {
			seen++
			if d > 0 {
				w, nw = w+d, nw+1
			} else if d < 0 {
				l, nl = l+d, nl+1
			}
		}
		if last == nil && now.Sub(m.End) < 30*time.Minute && m.Wins+m.Losses >= 2 {
			x := toPM(m, polls, ch)
			rep, ok := f.scout.Report(tag, m.LastT)
			o := map[string]any{"match": x, "bn": names[m.Brawler]}
			if ok {
				o["rep"] = rep
			}
			last = o
		}
	}
	avg := map[string]any{}
	if nw > 0 {
		avg["win"], avg["wins"] = float64(w)/float64(nw), nw
	}
	if nl > 0 {
		avg["loss"], avg["losses"] = float64(l)/float64(nl), nl
	}
	return last, avg
}
