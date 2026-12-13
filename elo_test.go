package main

import (
	"encoding/json"
	"strconv"
	"testing"
	"time"
)

// A pretend game: rounds are played, the app polls now and then, the Elo moves when a match ends.
type sim struct {
	t      *testing.T
	h      *History
	tag    string
	log    []map[string]any // newest first, like the game
	now    time.Time
	elo    int
	matchT map[string]time.Time // match name -> time of its last round
}

func newSim(t *testing.T) *sim {
	return &sim{t: t, h: &History{dir: t.TempDir()}, tag: "ME1", now: t0, elo: 5000, matchT: map[string]time.Time{}}
}

func (s *sim) round(name, r, group string, ranked bool) {
	s.now = s.now.Add(150 * time.Second)
	res := map[string]string{"w": "victory", "l": "defeat"}[r]
	typ := "soloRanked"
	if !ranked {
		typ = "ranked"
	}
	it := map[string]any{"battleTime": bt(s.now), "event": map[string]any{"mode": "gemGrab"},
		"battle": map[string]any{"mode": "gemGrab", "type": typ, "result": res, "duration": 120,
			"teams": []any{[]any{map[string]any{"tag": "#ME1"}}, []any{map[string]any{"tag": "#" + group}}}}}
	s.log = append([]map[string]any{it}, s.log...)
	if len(s.log) > 25 {
		s.log = s.log[:25]
	}
	s.matchT[name] = s.now
}

// play adds a whole ranked match ("ww", "lwl" ...).
func (s *sim) play(name, res string) {
	for _, r := range res {
		s.round(name, string(r), name, true)
	}
}

func (s *sim) poll(after time.Duration) {
	s.now = s.now.Add(after)
	raw, _ := json.Marshal(map[string]any{"items": s.log})
	e := s.elo
	s.h.addAt(s.tag, raw, &e, s.now)
}

func (s *sim) pollNoElo(after time.Duration) {
	s.now = s.now.Add(after)
	raw, _ := json.Marshal(map[string]any{"items": s.log})
	s.h.addAt(s.tag, raw, nil, s.now)
}

func (s *sim) changes() map[string]int {
	return s.h.EloChanges(s.tag, s.now.Add(time.Hour), 0)
}

func (s *sim) expect(name string, want int, have bool) {
	s.t.Helper()
	k := strconv.FormatInt(s.matchT[name].UnixMilli(), 10)
	got, ok := s.changes()[k]
	if ok != have || ok && got != want {
		s.t.Errorf("%s: got %d (%v), want %d (%v); all %v", name, got, ok, want, have, s.changes())
	}
}

func TestEloNormal(t *testing.T) {
	s := newSim(t)
	s.poll(0)
	s.poll(30 * time.Second)
	s.play("a", "ww")
	s.elo += 21
	s.poll(20 * time.Second)
	s.play("b", "lwl")
	s.elo -= 13
	s.poll(20 * time.Second)
	s.poll(30 * time.Second)
	s.play("c", "wlw")
	s.elo += 17
	s.poll(20 * time.Second)
	s.expect("a", 21, true)
	s.expect("b", -13, true)
	s.expect("c", 17, true)
	if len(s.changes()) != 3 {
		t.Errorf("extra: %v", s.changes())
	}
}

func TestEloFirstUpdateOfARunIsNotUsed(t *testing.T) {
	s := newSim(t)
	s.play("old", "ww") // played before the app started
	s.elo += 20
	s.poll(time.Minute)
	s.expect("old", 0, false)
	s.play("a", "ll")
	s.elo -= 9
	s.poll(20 * time.Second)
	s.expect("a", -9, true)
}

func TestEloTwoMatchesInOneUpdate(t *testing.T) {
	s := newSim(t)
	s.poll(0)
	s.play("a", "ww")
	s.play("b", "ll")
	s.elo += 3
	s.poll(20 * time.Second)
	s.expect("a", 0, false)
	s.expect("b", 0, false)
}

func TestEloLongGapIsNotUsed(t *testing.T) {
	s := newSim(t)
	s.poll(0)
	s.play("a", "ww")
	s.elo += 20
	s.poll(11 * time.Minute) // more than 10 minutes since the last update
	s.expect("a", 0, false)
}

func TestEloBattleLogFirstThenElo(t *testing.T) {
	s := newSim(t)
	s.poll(0)
	s.play("a", "ww")
	s.poll(20 * time.Second) // the match shows, the Elo hasn't moved yet
	s.poll(30 * time.Second)
	s.elo += 24
	s.poll(30 * time.Second)
	s.expect("a", 24, true)
}

func TestEloFirstThenBattleLog(t *testing.T) {
	s := newSim(t)
	s.poll(0)
	s.play("a", "lwl")
	log := s.log
	s.log = s.log[3:] // the Elo moved, the battle log is behind
	s.elo -= 11
	s.poll(20 * time.Second)
	s.log = log
	s.poll(30 * time.Second)
	s.expect("a", -11, true)
}

func TestEloLagTooLong(t *testing.T) {
	s := newSim(t)
	s.poll(0)
	s.play("a", "ww")
	s.poll(20 * time.Second)
	for i := 0; i < 12; i++ {
		s.poll(30 * time.Second)
	}
	s.elo += 24
	s.poll(30 * time.Second)
	s.expect("a", 0, false)
}

func TestEloWrongSignIsDropped(t *testing.T) {
	s := newSim(t)
	s.poll(0)
	s.play("a", "ww")
	s.elo -= 40 // e.g. a season reset at the same moment
	s.poll(20 * time.Second)
	s.expect("a", 0, false)
	s.play("b", "ll")
	s.elo += 5
	s.poll(20 * time.Second)
	s.expect("b", 0, false)
	s.play("c", "ww")
	s.elo += 900 // far too big for one match
	s.poll(20 * time.Second)
	s.expect("c", 0, false)
}

func TestEloRoundsSeenInTwoUpdates(t *testing.T) {
	s := newSim(t)
	s.poll(0)
	s.round("a", "w", "a", true)
	s.poll(10 * time.Second) // round 1 only, no change yet
	s.round("a", "l", "a", true)
	s.poll(10 * time.Second)
	s.round("a", "w", "a", true)
	s.elo += 15
	s.poll(10 * time.Second)
	s.expect("a", 15, true)
}

func TestEloNextMatchStartedInSameUpdate(t *testing.T) {
	s := newSim(t)
	s.poll(0)
	s.play("a", "ww")
	s.elo += 19
	s.round("b", "w", "b", true) // round 1 of the next match is already in
	s.poll(20 * time.Second)
	s.expect("a", 19, true)
	s.round("b", "w", "b", true)
	s.elo += 18
	s.poll(20 * time.Second)
	s.expect("b", 18, true)
}

func TestEloTrophyGamesInBetween(t *testing.T) {
	s := newSim(t)
	s.poll(0)
	s.round("t1", "w", "x", false)
	s.poll(20 * time.Second)
	s.play("a", "ww")
	s.round("t2", "l", "y", false)
	s.elo += 22
	s.poll(20 * time.Second)
	s.expect("a", 22, true)
	if len(s.changes()) != 1 {
		t.Errorf("trophy games got an Elo number: %v", s.changes())
	}
}

func TestEloWithoutEloFromTheGame(t *testing.T) {
	s := newSim(t)
	s.pollNoElo(0)
	s.play("a", "ww")
	s.pollNoElo(20 * time.Second)
	s.expect("a", 0, false)
}

func TestEloSurvivesRestartAndTagChange(t *testing.T) {
	s := newSim(t)
	s.poll(0)
	s.play("a", "ww")
	s.elo += 21
	s.poll(20 * time.Second)
	h2 := &History{dir: s.h.dir} // the app restarted
	k := strconv.FormatInt(s.matchT["a"].UnixMilli(), 10)
	if got := h2.EloChanges("ME1", s.now.Add(time.Hour), 0); got[k] != 21 {
		t.Errorf("after restart: %v", got)
	}
	if got := h2.EloChanges("OTHER", s.now.Add(time.Hour), 0); len(got) != 0 {
		t.Errorf("other player: %v", got)
	}
	// the first update after the restart can't be trusted
	s.h = h2
	s.play("b", "ww")
	s.elo += 20
	s.poll(20 * time.Second)
	s.expect("b", 0, false)
	s.play("c", "ll")
	s.elo -= 8
	s.poll(20 * time.Second)
	s.expect("c", -8, true)
}

func TestEloQuietUpdatesAreNotStored(t *testing.T) {
	s := newSim(t)
	s.poll(0)
	for i := 0; i < 100; i++ {
		s.poll(30 * time.Second)
	}
	if len(s.h.Polls) != 1 {
		t.Errorf("stored %d updates with no change", len(s.h.Polls))
	}
	s.play("a", "ww")
	s.elo += 20
	s.poll(30 * time.Second)
	s.expect("a", 20, true)
}

func TestEloLastN(t *testing.T) {
	s := newSim(t)
	s.poll(0)
	for i := 0; i < 8; i++ {
		s.play(strconv.Itoa(i), "ww")
		s.elo += 10 + i
		s.poll(20 * time.Second)
	}
	got := s.h.EloChanges("ME1", s.now.Add(time.Hour), 3)
	if len(got) != 3 {
		t.Fatalf("got %v", got)
	}
	for i := 5; i < 8; i++ {
		if got[strconv.FormatInt(s.matchT[strconv.Itoa(i)].UnixMilli(), 10)] != 10+i {
			t.Errorf("newest 3 should stay: %v", got)
		}
	}
}

func TestEloMatchCutShort(t *testing.T) {
	// a best of 3 that ended after one round (someone left) still gets its number when it is alone
	s := newSim(t)
	s.poll(0)
	s.round("a", "w", "a", true)
	s.elo += 10
	s.poll(20 * time.Second)
	s.expect("a", 10, true)
}
