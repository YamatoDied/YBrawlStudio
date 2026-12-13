package main

import (
	"encoding/json"
	"fmt"
	"testing"
	"time"
)

var t0 = time.Date(2026, 12, 12, 15, 0, 0, 0, time.UTC)

func bt(t time.Time) string { return t.UTC().Format("20060102T150405.000Z") }

// rounds builds ranked rounds: results like "wlw", 2.5 minutes apart, same players.
func rounds(start time.Time, res, group string) []Battle {
	var out []Battle
	for i, r := range res {
		out = append(out, Battle{T: bt(start.Add(time.Duration(i) * 150 * time.Second)), Type: "soloRanked", R: string(r), Dur: 120, Group: group})
	}
	return out
}

func summary(ms []Match) string {
	s := ""
	for _, m := range ms {
		f := ""
		if m.Flawless {
			f = "!"
		}
		if m.Live {
			f += "~"
		}
		if m.Ranked {
			s += fmt.Sprintf("%s%d%d%s ", m.R, m.Wins, m.Losses, f)
		} else {
			s += m.R + " "
		}
	}
	return s
}

func TestMatchesBestOfThree(t *testing.T) {
	var bs []Battle
	at := t0
	for i, res := range []string{"ww", "wlw", "lwl", "ll", "lww", "wll"} {
		bs = append(bs, rounds(at, res, fmt.Sprint("g", i))...)
		at = at.Add(12 * time.Minute)
	}
	got := summary(Matches(bs, at.Add(time.Hour)))
	want := "w20! w21 l12 l02 w21 l12 "
	if got != want {
		t.Fatalf("got %q want %q", got, want)
	}
}

func TestMatchesSamePlayersBackToBack(t *testing.T) {
	// two matches in a row against the same players: the first ends at 2 wins, so the next round starts a new match
	bs := rounds(t0, "wwlwl", "same")
	got := summary(Matches(bs, t0.Add(time.Hour)))
	if got != "w20! l12 " {
		t.Fatalf("got %q", got)
	}
}

func TestMatchesCutAtLogEdgeAndGaps(t *testing.T) {
	bs := rounds(t0, "w", "a") // only the last round of a match is still in the log
	bs = append(bs, rounds(t0.Add(30*time.Minute), "lw", "b")...)
	bs = append(bs, rounds(t0.Add(50*time.Minute), "l", "b")...) // same players but 17 minutes later: a new match
	got := summary(Matches(bs, t0.Add(3*time.Hour)))
	// cut matches take the last round's result and are never flawless
	if got != "w10 w11 l01 " {
		t.Fatalf("got %q", got)
	}
}

func TestMatchesUnknownPlayersJoinByTime(t *testing.T) {
	got := summary(Matches(rounds(t0, "wlw", ""), t0.Add(time.Hour)))
	if got != "w21 " {
		t.Fatalf("got %q", got)
	}
}

func TestMatchesLiveAndOtherModes(t *testing.T) {
	bs := []Battle{{T: bt(t0), Type: "ranked", R: "w", Dur: 100}} // trophy game, one battle = one match
	bs = append(bs, rounds(t0.Add(5*time.Minute), "ww", "x")...)
	bs = append(bs, Battle{T: bt(t0.Add(12 * time.Minute)), Type: "ranked", R: "l", Dur: 100})
	bs = append(bs, rounds(t0.Add(20*time.Minute), "w", "y")...)
	now := t0.Add(24 * time.Minute)
	got := summary(Matches(bs, now))
	if got != "w w20! l w10~ " {
		t.Fatalf("got %q", got)
	}
	// 20 minutes later nothing new came: the match is over and counts by its last round
	got = summary(Matches(bs, now.Add(20*time.Minute)))
	if got != "w w20! l w10 " {
		t.Fatalf("after: got %q", got)
	}
}

func TestStatsCountsMatches(t *testing.T) {
	h := &History{dir: t.TempDir(), tag: "ABC"}
	h.Battles = append(h.Battles, rounds(t0, "ww", "a")...)
	h.Battles = append(h.Battles, rounds(t0.Add(12*time.Minute), "lwl", "b")...)
	h.Battles = append(h.Battles, rounds(t0.Add(24*time.Minute), "wlw", "c")...)
	h.Battles = append(h.Battles, rounds(t0.Add(36*time.Minute), "w", "d")...) // live
	now := t0.Add(40 * time.Minute)
	st := h.Stats("ABC", t0.Add(10*time.Minute), now)
	stream, total := st["stream"].(Count), st["total"].(Count)
	if total.Games != 3 || total.Wins != 2 || total.Losses != 1 || total.Ranked != 3 || total.Flawless != 1 || total.Rounds != 9 || total.Seconds != 9*120 {
		t.Fatalf("total %+v", total)
	}
	if stream.Games != 2 || stream.Wins != 1 || stream.Losses != 1 || stream.Flawless != 0 {
		t.Fatalf("stream %+v", stream)
	}
}

func TestAddParsesLogAndDedupes(t *testing.T) {
	h := &History{dir: t.TempDir()}
	mk := func(t time.Time, typ, result string, rank int, opp string) map[string]any {
		b := map[string]any{"mode": "gemGrab", "type": typ, "duration": 130}
		if result != "" {
			b["result"] = result
			b["teams"] = [][]map[string]any{{{"tag": "#ME1", "brawler": map[string]any{"id": 16000000}}}, {{"tag": opp, "brawler": map[string]any{"id": 16000001}}}}
		} else {
			b["mode"] = "soloShowdown"
			b["rank"] = rank
			b["players"] = []map[string]any{{"tag": "#ME1", "brawler": map[string]any{"id": 16000005}}, {"tag": opp}}
		}
		return map[string]any{"battleTime": bt(t), "event": map[string]any{"mode": b["mode"]}, "battle": b}
	}
	items := []map[string]any{ // newest first, as the game sends it
		mk(t0.Add(30*time.Minute), "", "", 3, "#S"),
		mk(t0.Add(25*time.Minute), "", "", 7, "#S"),
		mk(t0.Add(5*time.Minute), "soloRanked", "victory", 0, "#OPP"),
		mk(t0, "soloRanked", "victory", 0, "#OPP"),
	}
	raw, _ := json.Marshal(map[string]any{"items": items})
	if n := h.Add("ME1", raw, nil); n != 4 {
		t.Fatalf("added %d", n)
	}
	if n := h.Add("ME1", raw, nil); n != 0 {
		t.Fatalf("dedupe failed, added %d", n)
	}
	if h.Battles[0].Brawler != 16000000 || h.Battles[0].Group == "" || h.Battles[0].Group != h.Battles[1].Group {
		t.Fatalf("battle %+v", h.Battles[0])
	}
	if h.Battles[2].R != "l" || h.Battles[3].R != "w" { // rank 7 of 10 lost, rank 3 won
		t.Fatalf("showdown results %s %s", h.Battles[2].R, h.Battles[3].R)
	}
	ms := Matches(h.Battles, t0.Add(2*time.Hour))
	if summary(ms) != "w20! l w " {
		t.Fatalf("matches %q", summary(ms))
	}
	// saved and read back
	h2 := &History{dir: h.dir}
	st := h2.Stats("ME1", t0, t0.Add(2*time.Hour))
	if st["total"].(Count).Games != 3 {
		t.Fatalf("reload %+v", st["total"])
	}
	if h.Add("ME1", []byte("not json"), nil) != 0 {
		t.Fatal("bad json added")
	}
}
