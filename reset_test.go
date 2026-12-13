package main

import (
	"bytes"
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

func historyFiles(t *testing.T, dir string) []string {
	t.Helper()
	a, _ := filepath.Glob(filepath.Join(dir, "history-*"))
	return a
}

// Reset clears the player's data and nothing else.
func TestProfileResetKeepsOverlays(t *testing.T) {
	e := newEnv(t)
	dir := e.store.dir
	e.do("POST", "/api/settings", `{"key":"`+testKey+`","tag":"#2Q0PLY8","year":2019,"lang":"en","interval":60,"direct":true,"seeded":true,"tidied":true}`, nil)
	for _, id := range []string{"ranked-1", "mine", "arch-old"} {
		body := `{"id":"` + id + `","name":"N ` + id + `","w":500,"h":300,"els":[{"id":"a","type":"text"}]` + map[bool]string{true: `,"archived":true`, false: ``}[id == "arch-old"] + `}`
		if w := e.do("PUT", "/api/overlays/"+id, body, nil); w.Code != 200 {
			t.Fatalf("put %s: %d", id, w.Code)
		}
	}
	if st := e.f.Update(); st.State != "ok" {
		t.Fatalf("update: %+v", st)
	}
	os.WriteFile(filepath.Join(dir, "history-OTHERTAG.json"), []byte(`{"battles":[]}`), 0o600)
	os.WriteFile(filepath.Join(dir, "history-2Q0PLY8.json.tmp"), []byte(`x`), 0o600)
	if n := len(historyFiles(t, dir)); n != 3 {
		t.Fatalf("history files before: %d", n)
	}
	if e.store.GetSession().StartElo == nil {
		t.Fatal("session should know the start Elo before reset")
	}
	overBefore, _ := os.ReadFile(filepath.Join(dir, "overlays.json"))
	apiBefore := e.do("GET", "/api/overlays", "", nil).Body.String()

	// Only the app's own pages may reset, and only by POST.
	if w := e.do("POST", "/api/profile/reset", "", map[string]string{"X-Studio": ""}); w.Code != 403 {
		t.Fatalf("reset without header: %d", w.Code)
	}
	if w := e.do("GET", "/api/profile/reset", "", nil); w.Code == 200 {
		t.Fatal("GET must not reset")
	}
	if e.store.GetSettings().Tag == "" {
		t.Fatal("a refused request must not reset")
	}

	if w := e.do("POST", "/api/profile/reset", "", nil); w.Code != 200 {
		t.Fatalf("reset: %d %s", w.Code, w.Body.String())
	}

	set := e.store.GetSettings()
	if set.Key != "" || set.Tag != "" || set.Year != 0 {
		t.Errorf("profile not cleared: tag=%q year=%d keyLen=%d", set.Tag, set.Year, len(set.Key))
	}
	if set.Lang != "en" || set.Interval != 60 || !set.Direct || !set.Seeded || !set.Tidied || set.Port != 7373 {
		t.Errorf("other settings changed: %+v", set)
	}
	if n := historyFiles(t, dir); len(n) != 0 {
		t.Errorf("history left: %v", n)
	}
	if s := e.store.GetSession(); s.StartElo != nil || s.StartTrophies != nil {
		t.Errorf("session not reset: %+v", s)
	}
	overAfter, _ := os.ReadFile(filepath.Join(dir, "overlays.json"))
	if !bytes.Equal(overBefore, overAfter) {
		t.Error("overlays.json changed")
	}
	if got := e.do("GET", "/api/overlays", "", nil).Body.String(); got != apiBefore {
		t.Errorf("overlays changed:\n%s\n%s", apiBefore, got)
	}
	var data map[string]any
	json.Unmarshal(e.do("GET", "/api/data", "", nil).Body.Bytes(), &data)
	for _, k := range []string{"player", "log", "stats", "elo"} {
		if _, ok := data[k]; ok {
			t.Errorf("/api/data still has %s", k)
		}
	}
	state := e.do("GET", "/api/state", "", nil).Body.String()
	if strings.Contains(state, `"keySet":true`) || strings.Contains(state, "2Q0PLY8") {
		t.Errorf("state still shows the profile: %s", state)
	}
	if st := e.f.Update(); st.State != "nokey" {
		t.Errorf("after reset the app should ask for a key, got %s", st.State)
	}

	// Restart: everything still there, nothing added twice.
	st2, err := openStore(dir)
	if err != nil {
		t.Fatal(err)
	}
	if len(st2.Overlays()) != 3 {
		t.Errorf("overlays after restart: %d", len(st2.Overlays()))
	}
	s2 := st2.GetSettings()
	if !s2.Seeded || !s2.Tidied || s2.Tag != "" || s2.Key != "" || s2.Lang != "en" {
		t.Errorf("settings after restart: %+v", s2)
	}
	// A second reset on an empty profile is fine too.
	if w := e.do("POST", "/api/profile/reset", "", nil); w.Code != 200 {
		t.Errorf("second reset: %d", w.Code)
	}
	// A new profile starts cleanly.
	e.do("POST", "/api/settings", `{"key":"`+testKey+`","tag":"#2Q0PLY8"}`, nil)
	if st := e.f.Update(); st.State != "ok" {
		t.Errorf("new profile: %+v", st)
	}
	var h struct{ Battles []Battle }
	readJSON(historyFile(dir, "2Q0PLY8"), &h)
	if len(h.Battles) != 1 {
		t.Errorf("new history should start fresh with the 1 battle in the log, has %d", len(h.Battles))
	}
}

// An update that was already asking the game when the reset came must not bring the old data back.
func TestProfileResetDuringUpdate(t *testing.T) {
	e := newEnv(t)
	dir := e.store.dir
	e.do("POST", "/api/settings", `{"key":"`+testKey+`","tag":"#2Q0PLY8"}`, nil)
	arrived, release := make(chan struct{}, 4), make(chan struct{})
	slow := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if strings.HasSuffix(r.URL.Path, "/battlelog") {
			arrived <- struct{}{}
			<-release
			io.WriteString(w, `{"items":[{"battleTime":"`+bt(time.Now().Add(-5*time.Minute))+`","event":{"mode":"gemGrab"},"battle":{"mode":"gemGrab","type":"soloRanked","result":"victory","duration":100,"teams":[[{"tag":"#2Q0PLY8"}],[{"tag":"#X"}]]}}]}`)
			return
		}
		io.WriteString(w, `{"tag":"#2Q0PLY8","trophies":40000,"rankedElo":5100}`)
	}))
	defer slow.Close()
	e.f.base = func(bool) string { return slow.URL + "/v1" }
	done := make(chan Status)
	go func() { done <- e.f.Update() }()
	<-arrived
	if err := e.f.ResetProfile(); err != nil {
		t.Fatal(err)
	}
	close(release)
	<-done
	if n := historyFiles(t, dir); len(n) != 0 {
		t.Errorf("old update wrote history after reset: %v", n)
	}
	if s := e.store.GetSession(); s.StartElo != nil {
		t.Errorf("old update wrote the session after reset: %+v", s)
	}
	var data map[string]any
	json.Unmarshal(e.do("GET", "/api/data", "", nil).Body.Bytes(), &data)
	if _, ok := data["player"]; ok {
		t.Error("old player data came back after reset")
	}
}
