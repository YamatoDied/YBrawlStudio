package main

// One-button update from the app's public GitHub repository: the newest release's win64 zip is
// downloaded, checked against the SHA-256 GitHub lists for it, and its exe replaces this one.

import (
	"archive/zip"
	"bytes"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strconv"
	"strings"
	"sync"
	"time"
)

const updateRepo = "YamatoDied/YBrawlStudio"

type Release struct {
	Version string `json:"version"` // without the leading v
	Notes   string `json:"notes"`
	Page    string `json:"page"`
	zipURL  string
	digest  string // sha256 hex from GitHub, may be empty for old releases
	size    int64
}

type updater struct {
	mu      sync.Mutex
	checked time.Time
	last    *Release
	err     string
	busy    bool
	client  *http.Client
	api     string // GitHub API base, changed only by tests
}

func newUpdater() *updater {
	return &updater{client: &http.Client{Timeout: 60 * time.Second}, api: "https://api.github.com"}
}

// newer: "1.2.10" > "1.2.9"; anything that isn't numbers is never newer.
func newer(a, b string) bool {
	pa, pb := strings.Split(a, "."), strings.Split(b, ".")
	for i := 0; i < len(pa) || i < len(pb); i++ {
		x, y := 0, 0
		var err error
		if i < len(pa) {
			if x, err = strconv.Atoi(pa[i]); err != nil {
				return false
			}
		}
		if i < len(pb) {
			if y, err = strconv.Atoi(pb[i]); err != nil {
				return false
			}
		}
		if x != y {
			return x > y
		}
	}
	return false
}

// Check asks GitHub for the newest release (at most once every 10 minutes unless forced).
func (u *updater) Check(force bool) (map[string]any, error) {
	u.mu.Lock()
	defer u.mu.Unlock()
	if force || u.last == nil || time.Since(u.checked) > 10*time.Minute {
		rel, err := u.fetch()
		u.checked = time.Now()
		if err != nil {
			u.err = err.Error()
		} else {
			u.err, u.last = "", rel
		}
	}
	out := map[string]any{"current": version, "canInstall": runtime.GOOS == "windows", "error": u.err}
	if u.last != nil {
		out["latest"], out["notes"], out["page"] = u.last.Version, u.last.Notes, u.last.Page
		out["newer"] = newer(u.last.Version, version) && u.last.zipURL != ""
	}
	return out, nil
}

func (u *updater) fetch() (*Release, error) {
	req, _ := http.NewRequest("GET", u.api+"/repos/"+updateRepo+"/releases/latest", nil)
	req.Header.Set("Accept", "application/vnd.github+json")
	req.Header.Set("User-Agent", "YBrawlStudio/"+version)
	res, err := u.client.Do(req)
	if err != nil {
		return nil, err
	}
	defer res.Body.Close()
	if res.StatusCode != 200 {
		return nil, fmt.Errorf("GitHub: %s", res.Status)
	}
	var r struct {
		Tag    string `json:"tag_name"`
		Body   string `json:"body"`
		Page   string `json:"html_url"`
		Assets []struct {
			Name   string `json:"name"`
			URL    string `json:"browser_download_url"`
			Digest string `json:"digest"`
			Size   int64  `json:"size"`
		} `json:"assets"`
	}
	if err := json.NewDecoder(io.LimitReader(res.Body, 1<<20)).Decode(&r); err != nil {
		return nil, err
	}
	rel := &Release{Version: strings.TrimPrefix(r.Tag, "v"), Notes: r.Body, Page: r.Page}
	for _, a := range r.Assets {
		if strings.HasSuffix(a.Name, "-win64.zip") && allowedDownload(a.URL) {
			rel.zipURL, rel.size = a.URL, a.Size
			rel.digest = strings.TrimPrefix(a.Digest, "sha256:")
		}
	}
	return rel, nil
}

// Downloads come only from GitHub over https.
func allowedDownload(s string) bool {
	p, err := url.Parse(s)
	if err != nil || p.Scheme != "https" {
		return false
	}
	return p.Host == "github.com" || strings.HasSuffix(p.Host, ".githubusercontent.com")
}

// Install downloads the newest release and swaps the exe. It returns the path of the new exe;
// the caller starts it and quits.
func (u *updater) Install() (string, error) {
	u.mu.Lock()
	rel := u.last
	if u.busy {
		u.mu.Unlock()
		return "", errors.New("busy")
	}
	u.busy = true
	u.mu.Unlock()
	defer func() { u.mu.Lock(); u.busy = false; u.mu.Unlock() }()
	if runtime.GOOS != "windows" {
		return "", errors.New("only on Windows")
	}
	if rel == nil || !newer(rel.Version, version) || rel.zipURL == "" {
		return "", errors.New("no newer version")
	}
	res, err := u.client.Get(rel.zipURL)
	if err != nil {
		return "", err
	}
	defer res.Body.Close()
	if res.StatusCode != 200 || (res.Request != nil && !allowedDownload(res.Request.URL.String())) {
		return "", fmt.Errorf("download: %s", res.Status)
	}
	data, err := io.ReadAll(io.LimitReader(res.Body, 100<<20))
	if err != nil {
		return "", err
	}
	sum := sha256.Sum256(data)
	if rel.digest != "" && !strings.EqualFold(hex.EncodeToString(sum[:]), rel.digest) {
		return "", errors.New("the download does not match GitHub's checksum")
	}
	exe, err := exeFromZip(data)
	if err != nil {
		return "", err
	}
	self, err := os.Executable()
	if err != nil {
		return "", err
	}
	if self, err = filepath.EvalSymlinks(self); err != nil {
		return "", err
	}
	tmp, old := self+".new", self+".old"
	if err := os.WriteFile(tmp, exe, 0o755); err != nil {
		return "", err
	}
	os.Remove(old)
	if err := os.Rename(self, old); err != nil { // Windows lets a running exe be renamed
		os.Remove(tmp)
		return "", err
	}
	if err := os.Rename(tmp, self); err != nil {
		os.Rename(old, self)
		return "", err
	}
	return self, nil
}

func exeFromZip(data []byte) ([]byte, error) {
	zr, err := zip.NewReader(bytes.NewReader(data), int64(len(data)))
	if err != nil {
		return nil, err
	}
	for _, f := range zr.File {
		if strings.EqualFold(filepath.Base(f.Name), "YBrawlStudio.exe") {
			rc, err := f.Open()
			if err != nil {
				return nil, err
			}
			defer rc.Close()
			b, err := io.ReadAll(io.LimitReader(rc, 100<<20))
			if err != nil {
				return nil, err
			}
			if len(b) < 2 || b[0] != 'M' || b[1] != 'Z' {
				return nil, errors.New("not a Windows program")
			}
			return b, nil
		}
	}
	return nil, errors.New("YBrawlStudio.exe is not in the zip")
}

// restart starts the new exe and ends this one, so the new one can take the port.
func restart(exe string) {
	cmd := exec.Command(exe, "-updated")
	cmd.Dir = filepath.Dir(exe)
	if cmd.Start() == nil {
		time.Sleep(300 * time.Millisecond)
		os.Exit(0)
	}
}

// cleanOld removes the previous exe left by an update (it may still be closing for a moment).
func cleanOld() {
	self, err := os.Executable()
	if err != nil {
		return
	}
	for i := 0; i < 10; i++ {
		if err := os.Remove(self + ".old"); err == nil || os.IsNotExist(err) {
			return
		}
		time.Sleep(time.Second)
	}
}
