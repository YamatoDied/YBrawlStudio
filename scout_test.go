package main

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

// rankedLog: a battle log with one ranked match (rounds like "wlw"), me + 2 mates against 3 foes.
func rankedLog(end time.Time, res string, star string) string {
	var items []string
	n := len(res)
	for i := n - 1; i >= 0; i-- { // newest first, as the game writes it
		t := end.Add(-time.Duration(n-1-i) * 150 * time.Second)
		r := map[byte]string{'w': "victory", 'l': "defeat"}[res[i]]
		sp := ""
		if star != "" {
			sp = `,"starPlayer":{"tag":"#` + star + `","name":"S","brawler":{"id":16000000,"name":"SHELLY"}}`
		}
		items = append(items, fmt.Sprintf(`{"battleTime":"%s","event":{"id":1,"mode":"brawlBall","map":"Super Beach"},"battle":{"mode":"brawlBall","type":"soloRanked","result":"%s","duration":110%s,"teams":[[{"tag":"#2Q0PLY8","name":"Tester","brawler":{"id":16000000,"name":"SHELLY"}},{"tag":"#M1","name":"Mate One","brawler":{"id":16000001,"name":"COLT"}},{"tag":"#M2","name":"Mate Two","brawler":{"id":16000002,"name":"BULL"}}],[{"tag":"#F1","name":"Foe One","brawler":{"id":16000003,"name":"BROCK"}},{"tag":"#F2","name":"Foe Two","brawler":{"id":16000004,"name":"RICO"}},{"tag":"#F3","name":"Foe Three","brawler":{"id":16000005,"name":"SPIKE"}}]]}}`, bt(t), r, sp))
	}
	return `{"items":[` + strings.Join(items, ",") + `]}`
}

func person(name string, elo int) string {
	return fmt.Sprintf(`{"tag":"#X","name":%q,"trophies":30000,"rankedElo":%d,"rankedRankName":"Mythic II","highestAllTimeRankedElo":%d}`, name, elo, elo+100)
}

func TestScoutReportAfterRankedMatch(t *testing.T) {
	e := newEnv(t)
	e.store.UpdateSettings(func(s *Settings) { s.Key, s.Tag = testKey, "2Q0PLY8" })
	e.people = map[string]string{"M1": person("Mate One", 4800), "M2": person("Mate Two", 5000), "F1": person("Foe One", 5300), "F2": person("Foe Two", 5400)}
	// F3 is unknown to the game: the report goes on without it
	e.log = rankedLog(time.Now().Add(-3*time.Minute), "lww", "2Q0PLY8")
	if st := e.f.Update(); st.State != "ok" {
		t.Fatal(st.State)
	}
	if len(e.others) != 5 || e.events != 1 {
		t.Fatalf("lookups %v, events %d", e.others, e.events)
	}
	var p struct {
		Matches []PM              `json:"matches"`
		Reports map[string]Report `json:"reports"`
		Events  json.RawMessage   `json:"events"`
		Names   map[string]string `json:"names"`
	}
	if err := json.Unmarshal(e.do("GET", "/api/profile", "", nil).Body.Bytes(), &p); err != nil {
		t.Fatal(err)
	}
	if len(p.Matches) != 1 {
		t.Fatalf("matches %+v", p.Matches)
	}
	m := p.Matches[0]
	if !m.Rk || m.R != "w" || m.Seq != "lww" || m.Map != "Super Beach" || m.Mode != "brawlBall" || m.B != 16000000 || m.St != 3 || len(m.Mates) != 2 || len(m.Foes) != 3 {
		t.Fatalf("match %+v", m)
	}
	rep, ok := p.Reports[m.K]
	if !ok || len(rep.P) != 4 || rep.P["F2"].Elo == nil || *rep.P["F2"].Elo != 5400 || rep.P["F1"].Rank != "Mythic II" {
		t.Fatalf("report %+v", p.Reports)
	}
	if !strings.Contains(string(p.Events), "Hard Rock Mine") || p.Names["16000003"] != "BROCK" {
		t.Fatalf("events %s names %v", p.Events, p.Names)
	}
	// the next update asks for nobody again: the report is done and the rotation is fresh
	e.others = nil
	e.f.Update()
	if len(e.others) != 0 || e.events != 1 {
		t.Fatalf("second update asked again: %v %d", e.others, e.events)
	}
	// the overlay's snapshot has the match with its report
	snap := e.f.Snapshot()
	last, _ := snap["last"].(map[string]any)
	if last == nil || last["rep"] == nil || last["bn"] != "SHELLY" {
		t.Fatalf("last %+v", snap["last"])
	}
	// a profile reset forgets the looked-up players too
	if _, err := os.Stat(scoutFile(e.store.dir, "2Q0PLY8")); err != nil {
		t.Fatal("scout file missing")
	}
	if w := e.do("POST", "/api/profile/reset", "", nil); w.Code != 200 {
		t.Fatal(w.Code)
	}
	if files, _ := filepath.Glob(filepath.Join(e.store.dir, "scout-*")); len(files) != 0 {
		t.Fatalf("left after reset: %v", files)
	}
}

func TestScoutLimitsAndSwitch(t *testing.T) {
	e := newEnv(t)
	e.store.UpdateSettings(func(s *Settings) { s.Key, s.Tag, s.NoScout = testKey, "2Q0PLY8", true })
	e.log = rankedLog(time.Now().Add(-3*time.Minute), "ww", "")
	e.f.Update()
	if len(e.others) != 0 {
		t.Fatalf("looked up with the switch off: %v", e.others)
	}
	// an old match gets no report; a live (unfinished) one neither
	e = newEnv(t)
	e.store.UpdateSettings(func(s *Settings) { s.Key, s.Tag = testKey, "2Q0PLY8" })
	e.log = rankedLog(time.Now().Add(-5*time.Hour), "ww", "")
	e.f.Update()
	if len(e.others) != 0 {
		t.Fatalf("old match looked up: %v", e.others)
	}
	// the hourly limit holds
	s := &Scout{dir: t.TempDir()}
	now := time.Now()
	calls := 0
	get := func(string) (json.RawMessage, int, error) { calls++; return json.RawMessage(person("x", 1)), 200, nil }
	var ms []Match
	for i := 0; i < 40; i++ {
		var foes []Pl
		for j := 0; j < 3; j++ {
			foes = append(foes, Pl{Tag: fmt.Sprintf("T%d_%d", i, j)})
		}
		ms = append(ms, Match{Ranked: true, Seq: "ww", Wins: 2, End: now.Add(-time.Duration(40-i) * time.Minute), LastT: fmt.Sprint(i), Foes: foes})
	}
	for i := 0; i < 30; i++ {
		s.Run("ME", ms, nil, true, now, get)
	}
	if calls != scoutPerHour+1 { // +1: the event rotation
		t.Fatalf("calls %d", calls)
	}
}

func TestFriendsAndGoal(t *testing.T) {
	e := newEnv(t)
	e.store.UpdateSettings(func(s *Settings) { s.Key, s.Tag = testKey, "2Q0PLY8" })
	e.people = map[string]string{"QQQ": person("Friend", 6100)}
	w := e.do("POST", "/api/settings", `{"friends":["#qqq"," qqq ","#2Q0PLY8","bad tag!","#GGG","#RRR","#PPP","#LLL","#YYY","#UUU","#VVV","#CCC"],"goalElo":7000,"goalDate":"2027-01-31"}`, nil)
	if w.Code != 200 {
		t.Fatal(w.Code)
	}
	set := e.store.GetSettings()
	if len(set.Friends) != 8 || set.Friends[0] != "#QQQ" || set.GoalElo != 7000 || set.GoalDate != "2027-01-31" {
		t.Fatalf("settings %+v", set)
	}
	e.do("POST", "/api/settings", `{"goalDate":"soon","goalElo":-5}`, nil)
	if set := e.store.GetSettings(); set.GoalElo != 7000 || set.GoalDate != "2027-01-31" {
		t.Fatalf("bad goal accepted %+v", set)
	}
	e.f.Update()
	var p struct {
		Friends map[string]*Friend `json:"friends"`
		Goal    map[string]any     `json:"goal"`
	}
	json.Unmarshal(e.do("GET", "/api/profile", "", nil).Body.Bytes(), &p)
	fr := p.Friends["QQQ"]
	if fr == nil || fr.Name != "Friend" || fr.Elo == nil || *fr.Elo != 6100 || len(fr.Pts) != 1 {
		t.Fatalf("friends %+v", p.Friends)
	}
	if p.Friends["GGG"] == nil || !p.Friends["GGG"].Miss {
		t.Fatalf("unknown friend %+v", p.Friends["GGG"])
	}
	if p.Goal["elo"] != float64(7000) {
		t.Fatalf("goal %+v", p.Goal)
	}
	// removed friends stop being kept
	e.do("POST", "/api/settings", `{"friends":["#QQQ"]}`, nil)
	e.f.scout.mu.Lock()
	for _, f := range e.f.scout.Friends {
		f.At = time.Time{}
	}
	e.f.scout.mu.Unlock()
	e.f.Update()
	p.Friends = nil
	json.Unmarshal(e.do("GET", "/api/profile", "", nil).Body.Bytes(), &p)
	if len(p.Friends) != 1 {
		t.Fatalf("friends after removal %d", len(p.Friends))
	}
	// a reset clears friends and goal
	e.do("POST", "/api/profile/reset", "", nil)
	if set := e.store.GetSettings(); set.Friends != nil || set.GoalElo != 0 {
		t.Fatalf("after reset %+v", set)
	}
}

func TestEloBefore(t *testing.T) {
	e1, e2 := 5000, 5020
	polls := []Poll{{N: 1, Elo: &e1}, {N: 2, Elo: &e2, Cont: true}, {N: 3, Elo: &e2}}
	if b := eloBefore(polls, 2); b == nil || *b != 5000 {
		t.Fatalf("before %v", b)
	}
	if b := eloBefore(polls, 3); b != nil { // not continuous: unknown
		t.Fatalf("before after gap %v", *b)
	}
	if b := eloBefore(polls, 9); b != nil {
		t.Fatal("missing poll")
	}
}
