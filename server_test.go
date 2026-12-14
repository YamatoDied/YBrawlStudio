package main

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

const testKey = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiIsImtpZCI6IjI4YTMxOGY3LTAwMDAtYTFlYi03ZmExLTJjNzQzM2M2Y2NhNSJ9.TESTKEY1234"

type env struct {
	t     *testing.T
	store *Store
	f     *Fetcher
	srv   *Server
	game  *httptest.Server
	code  int    // answer of the fake game API for /players/...
	logCd int    // answer for /battlelog
	auth  string // Authorization header the fake API saw
	path  string
	// 1.5.0: other players' profiles the fake API knows, the tags asked for, and event rotation calls
	people map[string]string
	others []string
	events int
	log    string // battle log to answer with, when set
}

func newEnv(t *testing.T) *env {
	e := &env{t: t, code: 200, logCd: 200}
	st, err := openStore(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	e.store = st
	e.f = newFetcher(st)
	e.game = httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path == "/v1/events/rotation" {
			e.events++
			io.WriteString(w, `[{"startTime":"20261214T080000.000Z","endTime":"20261215T080000.000Z","slotId":1,"event":{"id":15000001,"mode":"gemGrab","map":"Hard Rock Mine"}}]`)
			return
		}
		if tag := strings.TrimPrefix(r.URL.EscapedPath(), "/v1/players/%23"); tag != r.URL.EscapedPath() && !strings.HasPrefix(tag, "2Q0PLY8") {
			e.others = append(e.others, tag)
			if p, ok := e.people[tag]; ok {
				io.WriteString(w, p)
			} else {
				w.WriteHeader(404)
			}
			return
		}
		e.auth, e.path = r.Header.Get("Authorization"), r.URL.EscapedPath()
		if strings.HasSuffix(r.URL.Path, "/battlelog") {
			w.WriteHeader(e.logCd)
			if e.log != "" {
				io.WriteString(w, e.log)
				return
			}
			io.WriteString(w, `{"items":[{"battleTime":"`+bt(time.Now().Add(-20*time.Minute))+`","event":{"mode":"gemGrab"},"battle":{"mode":"gemGrab","type":"soloRanked","result":"victory","duration":100,"teams":[[{"tag":"#2Q0PLY8","brawler":{"id":16000000,"name":"SHELLY"}}],[{"tag":"#X"}]]}}]}`)
			return
		}
		w.WriteHeader(e.code)
		io.WriteString(w, `{"tag":"#2Q0PLY8","name":"Tester","trophies":40000,"rankedElo":5100,"fame":1234}`)
	}))
	t.Cleanup(e.game.Close)
	e.f.base = func(bool) string { return e.game.URL + "/v1" }
	e.srv = newServer(st, e.f, 7373)
	return e
}

func (e *env) do(method, path, body string, hdr map[string]string) *httptest.ResponseRecorder {
	r := httptest.NewRequest(method, path, strings.NewReader(body))
	r.Host = "127.0.0.1:7373"
	if method != "GET" {
		r.Header.Set("X-Studio", "1")
	}
	for k, v := range hdr {
		if v == "" {
			r.Header.Del(k)
		} else if k == "Host" {
			r.Host = v
		} else {
			r.Header.Set(k, v)
		}
	}
	w := httptest.NewRecorder()
	e.srv.ServeHTTP(w, r)
	return w
}

func TestGuard(t *testing.T) {
	e := newEnv(t)
	for _, h := range []string{"evil.com:7373", "127.0.0.1:9999", "localhost", "127.0.0.2:7373"} {
		if w := e.do("GET", "/api/state", "", map[string]string{"Host": h}); w.Code != 403 {
			t.Errorf("host %s: %d", h, w.Code)
		}
	}
	if w := e.do("GET", "/api/state", "", map[string]string{"Host": "localhost:7373"}); w.Code != 200 {
		t.Errorf("localhost: %d", w.Code)
	}
	if w := e.do("POST", "/api/settings", `{"tag":"#AAA"}`, map[string]string{"X-Studio": ""}); w.Code != 403 {
		t.Errorf("post without header: %d", w.Code)
	}
	if w := e.do("POST", "/api/open", `{"url":"file:///c:/windows"}`, nil); w.Code != 400 {
		t.Errorf("open file url: %d", w.Code)
	}
	if w := e.do("POST", "/api/open", `{"url":"javascript:alert(1)"}`, nil); w.Code != 400 {
		t.Errorf("open js url: %d", w.Code)
	}
}

func TestKeyNeverLeaves(t *testing.T) {
	e := newEnv(t)
	if w := e.do("POST", "/api/settings", `{"key":"  `+testKey+` \n","tag":"#2q0ply8"}`, nil); w.Code != 200 {
		t.Fatal(w.Code)
	}
	if e.store.GetSettings().Key != testKey {
		t.Fatalf("key not cleaned: %q", e.store.GetSettings().Key)
	}
	for _, p := range []string{"/api/state", "/api/data", "/api/overlays", "/api/ping"} {
		w := e.do("GET", p, "", nil)
		if strings.Contains(w.Body.String(), "TESTKEY1234") || strings.Contains(w.Body.String(), "eyJ0eXAi") {
			t.Errorf("%s shows the key", p)
		}
	}
	var st struct {
		Settings map[string]any `json:"settings"`
	}
	json.Unmarshal(e.do("GET", "/api/state", "", nil).Body.Bytes(), &st)
	if st.Settings["keySet"] != true || st.Settings["keyHint"] != "1234" {
		t.Errorf("state %+v", st.Settings)
	}
	// the key file is private to the user
	fi, _ := os.Stat(filepath.Join(e.store.dir, "settings.json"))
	if fi.Mode().Perm()&0o077 != 0 {
		t.Errorf("settings.json mode %v", fi.Mode())
	}
}

func TestFetchOKAndErrors(t *testing.T) {
	e := newEnv(t)
	e.store.UpdateSettings(func(s *Settings) { s.Key, s.Tag = testKey, "2Q0PLY8" })
	if st := e.f.Update(); st.State != "ok" {
		t.Fatalf("state %s", st.State)
	}
	if e.auth != "Bearer "+testKey || !strings.HasPrefix(e.path, "/v1/players/%232Q0PLY8") {
		t.Fatalf("request auth=%q path=%q", e.auth, e.path)
	}
	snap := e.f.Snapshot()
	if snap["player"] == nil || snap["stats"].(map[string]any)["total"].(Count).Games != 1 {
		t.Fatalf("snapshot %+v", snap)
	}
	if s := e.store.GetSession(); s.StartElo == nil || *s.StartElo != 5100 {
		t.Fatal("start elo not noted")
	}
	e.logCd = 404 // no battles since the last game update: still fine
	if st := e.f.Update(); st.State != "ok" {
		t.Fatalf("battlelog 404 -> %s", st.State)
	}
	for code, want := range map[int]string{403: "badkey", 404: "notfound", 429: "ratelimit", 503: "maintenance", 500: "error"} {
		e.code = code
		if st := e.f.Update(); st.State != want {
			t.Errorf("%d -> %s, want %s", code, st.State, want)
		}
	}
	e.store.UpdateSettings(func(s *Settings) { s.Key = "short" })
	if st := e.f.Update(); st.State != "nokey" {
		t.Errorf("bad key -> %s", st.State)
	}
	e.store.UpdateSettings(func(s *Settings) { s.Key, s.Tag = testKey, "" })
	if st := e.f.Update(); st.State != "notag" {
		t.Errorf("no tag -> %s", st.State)
	}
	e.f.base = func(bool) string { return "http://127.0.0.1:1" }
	e.store.UpdateSettings(func(s *Settings) { s.Tag = "2Q0PLY8" })
	if st := e.f.Update(); st.State != "network" {
		t.Errorf("no network -> %s", st.State)
	}
}

func TestSettingsAndSession(t *testing.T) {
	e := newEnv(t)
	e.do("POST", "/api/settings", `{"tag":"#AAA","lang":"en","interval":5,"port":80,"year":2019,"direct":true}`, nil)
	s := e.store.GetSettings()
	if s.Tag != "#AAA" || s.Lang != "en" || s.Interval != 30 || s.Port != 7373 || s.Year != 2019 || !s.Direct {
		t.Fatalf("settings %+v", s)
	}
	e.do("POST", "/api/settings", `{"year":1999,"lang":"xx"}`, nil)
	if s := e.store.GetSettings(); s.Year != 2019 || s.Lang != "uk" {
		t.Fatalf("bad values taken %+v", s)
	}
	before := e.store.GetSession().Start
	time.Sleep(5 * time.Millisecond)
	e.do("POST", "/api/settings", `{"tag":"#BBB"}`, nil)
	if !e.store.GetSession().Start.After(before) {
		t.Fatal("new tag must start a new session")
	}
	var data map[string]any
	json.Unmarshal(e.do("GET", "/api/data", "", nil).Body.Bytes(), &data)
	if data["year"].(float64) != 2019 || data["now"] == nil {
		t.Fatalf("data %+v", data)
	}
}

func TestOldSessionResets(t *testing.T) {
	dir := t.TempDir()
	old := Session{Start: time.Now().Add(-20 * time.Hour), Seen: time.Now().Add(-2 * time.Hour)}
	b, _ := json.Marshal(old)
	os.WriteFile(filepath.Join(dir, "session.json"), b, 0o600)
	st, _ := openStore(dir)
	if !st.GetSession().Start.Equal(old.Start.UTC()) && st.GetSession().Start.Sub(old.Start) > time.Second {
		t.Fatal("a stream seen 2 hours ago must go on")
	}
	old.Seen = time.Now().Add(-9 * time.Hour)
	b, _ = json.Marshal(old)
	os.WriteFile(filepath.Join(dir, "session.json"), b, 0o600)
	st, _ = openStore(dir)
	if time.Since(st.GetSession().Start) > time.Minute {
		t.Fatal("after 9 hours away a new stream must start")
	}
}

func TestOverlaysCRUD(t *testing.T) {
	e := newEnv(t)
	body := `{"id":"ov1","name":"Банер","w":500,"h":300,"els":[]}`
	if w := e.do("PUT", "/api/overlays/ov1", body, nil); w.Code != 200 {
		t.Fatal(w.Code, w.Body.String())
	}
	if w := e.do("PUT", "/api/overlays/ov2", body, nil); w.Code != 400 {
		t.Error("id mismatch taken")
	}
	if w := e.do("PUT", "/api/overlays/..%2Fx", `{"id":"../x"}`, nil); w.Code == 200 {
		t.Error("bad id taken")
	}
	if w := e.do("PUT", "/api/overlays/ov1", `{bad`, nil); w.Code != 400 {
		t.Error("bad json taken")
	}
	w := e.do("GET", "/api/overlays/ov1", "", nil)
	if !strings.Contains(w.Body.String(), "Банер") {
		t.Fatal(w.Body.String())
	}
	// survives a restart
	st2, _ := openStore(e.store.dir)
	if st2.Overlay("ov1") == nil {
		t.Fatal("overlay lost after restart")
	}
	e.do("PUT", "/api/overlays/ov1", `{"id":"ov1","name":"New","w":500,"h":300,"els":[]}`, nil)
	if n := len(e.store.Overlays()); n != 1 {
		t.Fatalf("update made %d overlays", n)
	}
	if w := e.do("DELETE", "/api/overlays/ov1", "", nil); w.Code != 200 {
		t.Fatal(w.Code)
	}
	if w := e.do("GET", "/api/overlays/ov1", "", nil); w.Code != 404 {
		t.Fatal("not deleted")
	}
}

func TestPagesServed(t *testing.T) {
	e := newEnv(t)
	for p, want := range map[string]string{
		"/studio/":                 "app.js",
		"/studio/app.js":           "YBrawl",
		"/shared/render.js":        "computeInfo",
		"/overlay/anything":        "render.js",
		"/fonts/FONT-LICENSES.txt": "Open Font License",
	} {
		w := e.do("GET", p, "", nil)
		if w.Code != 200 || !strings.Contains(w.Body.String(), want) {
			t.Errorf("%s: %d", p, w.Code)
		}
	}
	if w := e.do("GET", "/", "", nil); w.Code != 302 {
		t.Errorf("root %d", w.Code)
	}
	if w := e.do("GET", "/fonts/LilitaOne-Regular.ttf", "", nil); w.Code != 200 || w.Body.Len() < 10000 {
		t.Errorf("font %d %d", w.Code, w.Body.Len())
	}
}

// 1.1: the new rank icons, the Cyrillic font and the icon are inside the program, so they work offline.
func TestBundledAssets(t *testing.T) {
	e := newEnv(t)
	// 1.4: back to the 22 numbered rank pictures (each with its I, II or III built in); the tier files are gone.
	for i := 0; i <= 21; i++ {
		p := fmt.Sprintf("/shared/ranks/%d.webp", i)
		w := e.do("GET", p, "", nil)
		if w.Code != 200 || w.Body.Len() < 1000 || w.Body.Len() > 80000 || !strings.HasPrefix(w.Body.String(), "RIFF") {
			t.Errorf("%s: %d %d", p, w.Code, w.Body.Len())
		}
		if ct := w.Header().Get("Content-Type"); ct != "image/webp" {
			t.Errorf("%s: content type %q", p, ct)
		}
	}
	for _, p := range []string{"ranks/22", "ranks/mythic", "fame/alien", "prestige/trophy"} {
		if w := e.do("GET", "/shared/"+p+".webp", "", nil); w.Code != 404 {
			t.Errorf("%s should be gone: %d", p, w.Code)
		}
	}
	if w := e.do("GET", "/fonts/RubikCyr800.ttf", "", nil); w.Code != 200 || w.Body.Len() < 10000 {
		t.Errorf("cyrillic font %d %d", w.Code, w.Body.Len())
	}
	if w := e.do("GET", "/studio/icon.png", "", nil); w.Code != 200 || !strings.HasPrefix(w.Body.String(), "\x89PNG") {
		t.Errorf("icon %d", w.Code)
	}
	// 1.2: fame tiers and prestige badges are bundled too.
	for _, p := range []string{"fame/global", "fame/lunar", "fame/martian", "fame/saturnian", "fame/solar", "fame/meteoric", "fame/starrforce",
		"prestige/1", "prestige/2", "prestige/3", "prestige/total", "icons/trophy", "icons/xp"} {
		w := e.do("GET", "/shared/"+p+".webp", "", nil)
		if w.Code != 200 || w.Body.Len() < 300 || w.Body.Len() > 80000 || !strings.HasPrefix(w.Body.String(), "RIFF") {
			t.Errorf("%s: %d %d", p, w.Code, w.Body.Len())
		}
	}
	if w := e.do("GET", "/api/state", "", nil); !strings.Contains(w.Body.String(), `"version":"1.5.0"`) {
		t.Errorf("version: %s", w.Body.String())
	}
}
