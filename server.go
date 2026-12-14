package main

// Local web server: the studio screens (/studio/), overlays for OBS (/overlay/{id}) and a small JSON API.

import (
	"embed"
	"encoding/json"
	"io"
	"io/fs"
	"net"
	"net/http"
	"strconv"
	"strings"
	"time"
)

//go:embed web
var webFS embed.FS

const appID = "ybrawl-studio"

var version = "1.5.0"

type Server struct {
	store   *Store
	fetcher *Fetcher
	port    int // the port this server really listens on
	mux     *http.ServeMux
	upd     *updater
}

func newServer(st *Store, f *Fetcher, port int) *Server {
	s := &Server{store: st, fetcher: f, port: port, mux: http.NewServeMux(), upd: newUpdater()}
	web, _ := fs.Sub(webFS, "web")
	files := http.FileServer(http.FS(web))

	s.mux.HandleFunc("GET /{$}", func(w http.ResponseWriter, r *http.Request) {
		http.Redirect(w, r, "/studio/", http.StatusFound)
	})
	s.mux.Handle("GET /studio/", files)
	s.mux.Handle("GET /shared/", files)
	s.mux.Handle("GET /fonts/", files)
	s.mux.HandleFunc("GET /overlay/{id}", func(w http.ResponseWriter, r *http.Request) {
		b, _ := fs.ReadFile(web, "overlay/index.html")
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		w.Header().Set("Cache-Control", "no-store")
		w.Write(b)
	})

	s.mux.HandleFunc("GET /api/ping", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, map[string]any{"app": appID, "version": version})
	})
	s.mux.HandleFunc("GET /api/state", s.state)
	s.mux.HandleFunc("GET /api/update", func(w http.ResponseWriter, r *http.Request) {
		out, _ := s.upd.Check(r.URL.Query().Get("force") == "1")
		writeJSON(w, out)
	})
	s.mux.HandleFunc("POST /api/update/install", func(w http.ResponseWriter, r *http.Request) {
		exe, err := s.upd.Install()
		if err != nil {
			writeJSON(w, map[string]any{"ok": false, "error": err.Error()})
			return
		}
		writeJSON(w, map[string]any{"ok": true})
		go func() { time.Sleep(700 * time.Millisecond); restart(exe) }()
	})
	s.mux.HandleFunc("POST /api/settings", s.saveSettings)
	s.mux.HandleFunc("POST /api/check", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, s.fetcher.Update())
	})
	s.mux.HandleFunc("POST /api/session/reset", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, s.store.ResetSession())
		s.fetcher.Wake()
	})
	s.mux.HandleFunc("POST /api/profile/reset", func(w http.ResponseWriter, r *http.Request) {
		if err := s.fetcher.ResetProfile(); err != nil {
			http.Error(w, err.Error(), 500)
			return
		}
		s.fetcher.Wake()
		writeJSON(w, map[string]bool{"ok": true})
	})
	s.mux.HandleFunc("GET /api/data", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, s.fetcher.Snapshot())
	})
	s.mux.HandleFunc("GET /api/profile", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, s.fetcher.Profile())
	})
	s.mux.HandleFunc("GET /api/overlays", func(w http.ResponseWriter, r *http.Request) {
		list := s.store.Overlays()
		if list == nil {
			list = []json.RawMessage{}
		}
		writeJSON(w, list)
	})
	s.mux.HandleFunc("GET /api/overlays/{id}", func(w http.ResponseWriter, r *http.Request) {
		o := s.store.Overlay(r.PathValue("id"))
		if o == nil {
			http.Error(w, "not found", 404)
			return
		}
		writeJSON(w, o)
	})
	s.mux.HandleFunc("PUT /api/overlays/{id}", func(w http.ResponseWriter, r *http.Request) {
		raw, err := io.ReadAll(io.LimitReader(r.Body, 12<<20))
		var h overlayHead
		if err != nil || json.Unmarshal(raw, &h) != nil || h.ID != r.PathValue("id") {
			http.Error(w, "bad overlay", 400)
			return
		}
		if err := s.store.PutOverlay(raw); err != nil {
			http.Error(w, err.Error(), 400)
			return
		}
		writeJSON(w, map[string]bool{"ok": true})
	})
	s.mux.HandleFunc("DELETE /api/overlays/{id}", func(w http.ResponseWriter, r *http.Request) {
		if err := s.store.DeleteOverlay(r.PathValue("id")); err != nil {
			http.Error(w, err.Error(), 500)
			return
		}
		writeJSON(w, map[string]bool{"ok": true})
	})
	s.mux.HandleFunc("POST /api/open", func(w http.ResponseWriter, r *http.Request) {
		var b struct{ URL string }
		json.NewDecoder(io.LimitReader(r.Body, 4096)).Decode(&b)
		if !strings.HasPrefix(b.URL, "https://") && !strings.HasPrefix(b.URL, "http://127.0.0.1:") {
			http.Error(w, "bad url", 400)
			return
		}
		openURL(b.URL)
		writeJSON(w, map[string]bool{"ok": true})
	})
	return s
}

// ServeHTTP guards the API: only this computer's own pages may use it.
// The Host check stops other websites from reaching it by a trick with DNS,
// and the X-Studio header on writes stops other pages from sending forms to it.
func (s *Server) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	host, port, err := net.SplitHostPort(r.Host)
	if err != nil || (host != "127.0.0.1" && host != "localhost") || port != strconv.Itoa(s.port) {
		http.Error(w, "forbidden", 403)
		return
	}
	if r.Method != "GET" && r.Method != "HEAD" && r.Header.Get("X-Studio") != "1" {
		http.Error(w, "forbidden", 403)
		return
	}
	w.Header().Set("X-Content-Type-Options", "nosniff")
	s.mux.ServeHTTP(w, r)
}

func writeJSON(w http.ResponseWriter, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	json.NewEncoder(w).Encode(v)
}

// state: settings for the studio. The key itself never leaves the app, only whether it is set and its last 4 letters.
func (s *Server) state(w http.ResponseWriter, r *http.Request) {
	set := s.store.GetSettings()
	hint := ""
	if len(set.Key) > 4 {
		hint = set.Key[len(set.Key)-4:]
	}
	writeJSON(w, map[string]any{
		"version": version, "port": s.port,
		"settings": map[string]any{
			"keySet": validKey(set.Key), "keyHint": hint, "tag": set.Tag, "lang": set.Lang,
			"port": set.Port, "interval": set.Interval, "direct": set.Direct, "seeded": set.Seeded, "tidied": set.Tidied, "restored": set.Restored, "fixed140": set.Fixed140, "year": set.Year,
			"friends": nonNil(set.Friends), "goalElo": set.GoalElo, "goalDate": set.GoalDate, "scout": !set.NoScout,
		},
		"status": s.fetcher.Status(),
	})
}

func (s *Server) saveSettings(w http.ResponseWriter, r *http.Request) {
	var b struct {
		Key      *string   `json:"key"`
		Tag      *string   `json:"tag"`
		Lang     *string   `json:"lang"`
		Port     *int      `json:"port"`
		Interval *int      `json:"interval"`
		Direct   *bool     `json:"direct"`
		Seeded   *bool     `json:"seeded"`
		Tidied   *bool     `json:"tidied"`
		Restored *bool     `json:"restored"`
		Fixed140 *bool     `json:"fixed140"`
		Year     *int      `json:"year"`
		Friends  *[]string `json:"friends"`
		GoalElo  *int      `json:"goalElo"`
		GoalDate *string   `json:"goalDate"`
		Scout    *bool     `json:"scout"`
	}
	if err := json.NewDecoder(io.LimitReader(r.Body, 1<<16)).Decode(&b); err != nil {
		http.Error(w, "bad json", 400)
		return
	}
	old := s.store.GetSettings()
	set, err := s.store.UpdateSettings(func(x *Settings) {
		if b.Key != nil {
			x.Key = strings.Join(strings.Fields(*b.Key), "") // pasted keys often carry spaces or line breaks
		}
		if b.Tag != nil {
			x.Tag = strings.TrimSpace(*b.Tag)
		}
		if b.Lang != nil {
			x.Lang = *b.Lang
		}
		if b.Port != nil {
			x.Port = *b.Port
		}
		if b.Interval != nil {
			x.Interval = *b.Interval
		}
		if b.Direct != nil {
			x.Direct = *b.Direct
		}
		if b.Year != nil && (*b.Year == 0 || (*b.Year >= 2016 && *b.Year <= time.Now().Year())) {
			x.Year = *b.Year
		}
		if b.Seeded != nil {
			x.Seeded = *b.Seeded
		}
		if b.Tidied != nil {
			x.Tidied = *b.Tidied
		}
		if b.Restored != nil {
			x.Restored = *b.Restored
		}
		if b.Fixed140 != nil {
			x.Fixed140 = *b.Fixed140
		}
		if b.Friends != nil {
			x.Friends = cleanFriends(*b.Friends, x.Tag)
		}
		if b.GoalElo != nil && *b.GoalElo >= 0 && *b.GoalElo <= 10000 {
			x.GoalElo = *b.GoalElo
		}
		if b.GoalDate != nil {
			if _, err := time.Parse("2006-01-02", *b.GoalDate); err == nil || *b.GoalDate == "" {
				x.GoalDate = *b.GoalDate
			}
		}
		if b.Scout != nil {
			x.NoScout = !*b.Scout
		}
	})
	if err != nil {
		http.Error(w, err.Error(), 500)
		return
	}
	if cleanTag(old.Tag) != cleanTag(set.Tag) {
		s.fetcher.Forget()
		s.store.ResetSession()
	}
	if old.Key != set.Key || old.Tag != set.Tag || old.Direct != set.Direct || old.Interval != set.Interval || strings.Join(old.Friends, ",") != strings.Join(set.Friends, ",") {
		s.fetcher.Wake()
	}
	writeJSON(w, map[string]bool{"ok": true})
}

func nonNil(a []string) []string {
	if a == nil {
		return []string{}
	}
	return a
}
