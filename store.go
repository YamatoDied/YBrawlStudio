package main

// Settings and overlays, saved as JSON in the user's AppData folder.

import (
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
	"regexp"
	"sync"
	"time"
)

type Settings struct {
	Key      string `json:"key"`
	Tag      string `json:"tag"`
	Lang     string `json:"lang"`
	Port     int    `json:"port"`
	Interval int    `json:"interval"`
	Direct   bool   `json:"direct"`   // true: api.brawlstars.com with the user's own IP; false: RoyaleAPI proxy
	Seeded   bool   `json:"seeded"`   // ready-made overlays were created once
	Tidied   bool   `json:"tidied"`   // 1.2: untouched old ready-made overlays were moved to the archive once
	Restored bool   `json:"restored"` // 1.2.6: those archived old overlays were brought back once
	Fixed140 bool   `json:"fixed140"` // 1.4.0: ranked overlays got the cleaner battle log, no bobbing, "this session" wording
	Year     int    `json:"year"`     // year the account was made, typed by the user (the game doesn't tell it); 0 = not set
	// 1.5.0 Profile tab
	Friends  []string `json:"friends,omitempty"`  // friends' tags for the race chart, up to 8
	GoalElo  int      `json:"goalElo,omitempty"`  // Elo the player aims for; 0 = no goal
	GoalDate string   `json:"goalDate,omitempty"` // by when, YYYY-MM-DD; "" = no date
	NoScout  bool     `json:"noScout,omitempty"`  // true: don't look up the other players after a ranked match
}

// Session = one stream: counts wins/losses and Elo change from Start on.
type Session struct {
	Start         time.Time `json:"start"`
	StartElo      *int      `json:"startElo"`
	StartTrophies *int      `json:"startTrophies"`
	Seen          time.Time `json:"seen"` // last time the app got data during this session
}

type Store struct {
	mu       sync.Mutex
	dir      string
	Settings Settings
	Session  Session
	overlays []json.RawMessage
}

var idRe = regexp.MustCompile(`^[a-zA-Z0-9_-]{1,40}$`)

func defaultSettings() Settings {
	return Settings{Lang: "uk", Port: 7373, Interval: 30}
}

func openStore(dir string) (*Store, error) {
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return nil, err
	}
	s := &Store{dir: dir, Settings: defaultSettings()}
	readJSON(filepath.Join(dir, "settings.json"), &s.Settings)
	readJSON(filepath.Join(dir, "session.json"), &s.Session)
	readJSON(filepath.Join(dir, "overlays.json"), &s.overlays)
	s.normalize()
	// If the app hasn't worked for 8 hours, the last stream is over: start a new one.
	last := s.Session.Seen
	if last.Before(s.Session.Start) {
		last = s.Session.Start
	}
	if time.Since(last) > 8*time.Hour {
		s.Session = Session{Start: time.Now().UTC()}
		s.saveLocked("session.json", s.Session)
	}
	return s, nil
}

func (s *Store) normalize() {
	if s.Settings.Lang != "en" {
		s.Settings.Lang = "uk"
	}
	if s.Settings.Port < 1024 || s.Settings.Port > 65535 {
		s.Settings.Port = 7373
	}
	if s.Settings.Interval < 15 || s.Settings.Interval > 600 {
		s.Settings.Interval = 30
	}
}

func readJSON(path string, v any) {
	b, err := os.ReadFile(path)
	if err == nil {
		_ = json.Unmarshal(b, v)
	}
}

// saveLocked writes a file safely (temp file, then rename). Caller holds mu.
func (s *Store) saveLocked(name string, v any) error {
	b, err := json.MarshalIndent(v, "", "  ")
	if err != nil {
		return err
	}
	tmp := filepath.Join(s.dir, name+".tmp")
	if err := os.WriteFile(tmp, b, 0o600); err != nil {
		return err
	}
	return os.Rename(tmp, filepath.Join(s.dir, name))
}

func (s *Store) GetSettings() Settings {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.Settings
}

func (s *Store) UpdateSettings(f func(*Settings)) (Settings, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	f(&s.Settings)
	s.normalize()
	return s.Settings, s.saveLocked("settings.json", s.Settings)
}

// ResetProfile forgets the player: tag, key, account year and the stream counter.
// Language, port, interval, connection and the seeded/tidied marks stay,
// so ready-made overlays are not created again. Overlays are not touched.
func (s *Store) ResetProfile() error {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.Settings.Key, s.Settings.Tag, s.Settings.Year = "", "", 0
	s.Settings.Friends, s.Settings.GoalElo, s.Settings.GoalDate = nil, 0, ""
	s.Session = Session{Start: time.Now().UTC()}
	if err := s.saveLocked("settings.json", s.Settings); err != nil {
		return err
	}
	return s.saveLocked("session.json", s.Session)
}

func (s *Store) GetSession() Session {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.Session
}

func (s *Store) ResetSession() Session {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.Session = Session{Start: time.Now().UTC()}
	s.saveLocked("session.json", s.Session)
	return s.Session
}

// NoteStart remembers Elo and trophies at the first update of a session.
func (s *Store) NoteStart(elo, trophies *int) {
	s.mu.Lock()
	defer s.mu.Unlock()
	changed := false
	if s.Session.StartElo == nil && elo != nil {
		s.Session.StartElo, changed = elo, true
	}
	if s.Session.StartTrophies == nil && trophies != nil {
		s.Session.StartTrophies, changed = trophies, true
	}
	if time.Since(s.Session.Seen) > 5*time.Minute {
		s.Session.Seen, changed = time.Now().UTC(), true
	}
	if changed {
		s.saveLocked("session.json", s.Session)
	}
}

type overlayHead struct {
	ID string `json:"id"`
}

func (s *Store) Overlays() []json.RawMessage {
	s.mu.Lock()
	defer s.mu.Unlock()
	return append([]json.RawMessage(nil), s.overlays...)
}

func (s *Store) Overlay(id string) json.RawMessage {
	s.mu.Lock()
	defer s.mu.Unlock()
	for _, o := range s.overlays {
		var h overlayHead
		if json.Unmarshal(o, &h) == nil && h.ID == id {
			return o
		}
	}
	return nil
}

// PutOverlay adds or replaces an overlay (matched by id).
func (s *Store) PutOverlay(raw json.RawMessage) error {
	var h overlayHead
	if err := json.Unmarshal(raw, &h); err != nil || !idRe.MatchString(h.ID) {
		return errors.New("bad overlay")
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	for i, o := range s.overlays {
		var x overlayHead
		if json.Unmarshal(o, &x) == nil && x.ID == h.ID {
			s.overlays[i] = raw
			return s.saveLocked("overlays.json", s.overlays)
		}
	}
	s.overlays = append(s.overlays, raw)
	return s.saveLocked("overlays.json", s.overlays)
}

func (s *Store) DeleteOverlay(id string) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	out := s.overlays[:0]
	for _, o := range s.overlays {
		var x overlayHead
		if json.Unmarshal(o, &x) == nil && x.ID == id {
			continue
		}
		out = append(out, o)
	}
	s.overlays = out
	return s.saveLocked("overlays.json", s.overlays)
}
