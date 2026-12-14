package main

// Fetches the player's profile and battle log from the Brawl Stars API every few seconds.

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strings"
	"sync"
	"time"
)

const (
	proxyBase  = "https://bsproxy.royaleapi.dev/v1" // RoyaleAPI proxy: the key's allowed IP is 45.79.218.79
	directBase = "https://api.brawlstars.com/v1"    // official: the key's allowed IP must be the user's own
)

// Status codes the studio translates into words: nokey, notag, loading, ok, badkey, notfound, maintenance, ratelimit, network, error.
type Status struct {
	State string    `json:"state"`
	HTTP  int       `json:"http,omitempty"`
	At    time.Time `json:"at"`
	Last  time.Time `json:"last"` // last successful update
}

type Fetcher struct {
	store   *Store
	history *History
	scout   *Scout
	client  *http.Client
	base    func(direct bool) string // replaced in tests
	wake    chan struct{}

	save sync.Mutex // held while an update writes its results, and during a profile reset
	gen  int        // grows with each profile reset; an update started before one throws its results away

	mu     sync.Mutex
	player json.RawMessage
	log    json.RawMessage
	status Status
}

func newFetcher(st *Store) *Fetcher {
	return &Fetcher{
		store:   st,
		history: &History{dir: st.dir},
		scout:   &Scout{dir: st.dir},
		client:  &http.Client{Timeout: 20 * time.Second},
		base: func(direct bool) string {
			if direct {
				return directBase
			}
			return proxyBase
		},
		wake:   make(chan struct{}, 1),
		status: Status{State: "loading"},
	}
}

func cleanTag(t string) string {
	t = strings.ToUpper(strings.NewReplacer("#", "", " ", "", "O", "0").Replace(t))
	return t
}

func validKey(k string) bool { return len(k) >= 40 && strings.HasPrefix(k, "eyJ") }

// Wake asks for an update now (after settings change or "check" button).
func (f *Fetcher) Wake() {
	select {
	case f.wake <- struct{}{}:
	default:
	}
}

func (f *Fetcher) Run() {
	for {
		f.Update()
		iv := time.Duration(f.store.GetSettings().Interval) * time.Second
		select {
		case <-f.wake:
		case <-time.After(iv):
		}
	}
}

func (f *Fetcher) setStatus(state string, code int) {
	f.mu.Lock()
	defer f.mu.Unlock()
	f.status.State, f.status.HTTP, f.status.At = state, code, time.Now().UTC()
	if state == "ok" {
		f.status.Last = f.status.At
	}
}

// Update fetches once and returns the resulting status.
func (f *Fetcher) Update() Status {
	f.save.Lock()
	gen := f.gen
	f.save.Unlock()
	set := f.store.GetSettings()
	tag := cleanTag(set.Tag)
	switch {
	case !validKey(set.Key):
		f.setStatus("nokey", 0)
	case tag == "":
		f.setStatus("notag", 0)
	default:
		base := f.base(set.Direct) + "/players/" + url.PathEscape("#"+tag)
		player, code, err := f.get(base, set.Key)
		var log json.RawMessage
		if err == nil {
			log, code, err = f.get(base+"/battlelog", set.Key)
			if code == 404 { // a player with no battles since the last game update gets 404 here: not an error
				log, code, err = json.RawMessage(`{"items":[]}`), 200, nil
			}
		}
		if err != nil {
			f.setStatus(errState(code), code)
			break
		}
		var p struct {
			Elo      *int `json:"rankedElo"`
			Trophies *int `json:"trophies"`
		}
		json.Unmarshal(player, &p)
		f.save.Lock()
		if gen != f.gen { // the profile was reset while this update was running
			f.save.Unlock()
			break
		}
		f.store.NoteStart(p.Elo, p.Trophies)
		f.history.Add(tag, log, p.Elo)
		f.mu.Lock()
		f.player, f.log = player, log
		f.mu.Unlock()
		f.save.Unlock()
		f.setStatus("ok", 200)
		// 1.5.0: the other players of fresh ranked matches, today's maps and friends
		ms, _, _, _, _ := f.history.AllMatches(tag, time.Now())
		base0 := f.base(set.Direct)
		f.scout.Run(tag, ms, set.Friends, !set.NoScout, time.Now(), func(path string) (json.RawMessage, int, error) {
			f.save.Lock()
			stale := gen != f.gen
			f.save.Unlock()
			if stale {
				return nil, 0, fmt.Errorf("profile reset")
			}
			return f.get(base0+path, set.Key)
		})
	}
	return f.Status()
}

func errState(code int) string {
	switch code {
	case 0:
		return "network"
	case 400, 403:
		return "badkey"
	case 404:
		return "notfound"
	case 429:
		return "ratelimit"
	case 503:
		return "maintenance"
	}
	return "error"
}

func (f *Fetcher) get(u, key string) (json.RawMessage, int, error) {
	req, _ := http.NewRequest("GET", u, nil)
	req.Header.Set("Authorization", "Bearer "+key)
	req.Header.Set("Accept", "application/json")
	res, err := f.client.Do(req)
	if err != nil {
		return nil, 0, err
	}
	defer res.Body.Close()
	b, err := io.ReadAll(io.LimitReader(res.Body, 4<<20))
	if err != nil {
		return nil, 0, err
	}
	if res.StatusCode != 200 {
		return nil, res.StatusCode, fmt.Errorf("http %d", res.StatusCode)
	}
	if !json.Valid(b) {
		return nil, 500, fmt.Errorf("bad json")
	}
	return b, 200, nil
}

func (f *Fetcher) Status() Status {
	f.mu.Lock()
	defer f.mu.Unlock()
	return f.status
}

// Snapshot is what overlays read: latest data, the stream session and the status.
func (f *Fetcher) Snapshot() map[string]any {
	f.mu.Lock()
	defer f.mu.Unlock()
	st := f.store.GetSettings()
	tag := cleanTag(st.Tag)
	sess := f.store.GetSession()
	out := map[string]any{"status": f.status, "session": sess, "tag": tag, "year": st.Year, "now": time.Now().UnixMilli()}
	if tag != "" {
		out["stats"] = f.history.Stats(tag, sess.Start, time.Now())
		out["elo"] = f.history.EloChanges(tag, time.Now(), 60)
		out["last"], out["eloAvg"] = f.lastReport(tag, time.Now())
		out["goal"] = map[string]any{"elo": st.GoalElo, "date": st.GoalDate}
	}
	if f.player != nil {
		out["player"] = f.player
		out["log"] = f.log
	}
	return out
}

// ResetProfile forgets the player completely: tag, key, account year, stream counter,
// match and Elo history, and the last data from the game. Overlays and other settings stay.
func (f *Fetcher) ResetProfile() error {
	f.save.Lock()
	defer f.save.Unlock()
	f.gen++
	err := f.store.ResetProfile()
	if e := f.history.Wipe(); err == nil {
		err = e
	}
	if e := f.scout.Wipe(); err == nil {
		err = e
	}
	f.Forget()
	return err
}

// Forget drops old data, e.g. when the player tag changes.
func (f *Fetcher) Forget() {
	f.mu.Lock()
	f.player, f.log = nil, nil
	f.status = Status{State: "loading"}
	f.mu.Unlock()
}
