package main

import (
	"archive/zip"
	"bytes"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestNewer(t *testing.T) {
	cases := []struct {
		a, b string
		want bool
	}{{"1.2.6", "1.2.5", true}, {"1.2.10", "1.2.9", true}, {"1.2.5", "1.2.5", false}, {"1.2", "1.2.1", false}, {"1.3", "1.2.9", true}, {"x", "1.0", false}}
	for _, c := range cases {
		if newer(c.a, c.b) != c.want {
			t.Errorf("newer(%s,%s)", c.a, c.b)
		}
	}
}

func TestCheckRelease(t *testing.T) {
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Write([]byte(`{"tag_name":"v9.9.9","body":"notes","html_url":"https://github.com/x","assets":[
			{"name":"YBrawlStudio-9.9.9-win64.zip","browser_download_url":"https://github.com/YamatoDied/YBrawlStudio/releases/download/v9.9.9/a.zip","digest":"sha256:ab"},
			{"name":"evil-win64.zip","browser_download_url":"https://evil.example/a.zip"}]}`))
	}))
	defer srv.Close()
	u := newUpdater()
	u.api = srv.URL
	out, _ := u.Check(true)
	if out["latest"] != "9.9.9" || out["newer"] != true {
		t.Fatalf("check: %v", out)
	}
	if u.last.zipURL != "https://github.com/YamatoDied/YBrawlStudio/releases/download/v9.9.9/a.zip" || u.last.digest != "ab" {
		t.Fatalf("asset: %+v", u.last)
	}
}

func TestExeFromZip(t *testing.T) {
	var buf bytes.Buffer
	zw := zip.NewWriter(&buf)
	f, _ := zw.Create("YBrawlStudio/YBrawlStudio.exe")
	f.Write([]byte("MZfake"))
	zw.Close()
	b, err := exeFromZip(buf.Bytes())
	if err != nil || string(b) != "MZfake" {
		t.Fatal(err, string(b))
	}
	if allowedDownload("http://github.com/a") || allowedDownload("https://github.com.evil.io/a") || !allowedDownload("https://objects.githubusercontent.com/a") {
		t.Fatal("allowedDownload")
	}
}
