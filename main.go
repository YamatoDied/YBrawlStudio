package main

import (
	"encoding/json"
	"fmt"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"time"
)

func dataDir() string {
	if d, err := os.UserConfigDir(); err == nil {
		return filepath.Join(d, "YBrawlStudio")
	}
	return "YBrawlStudio"
}

// alreadyRunning tells whether this app already listens on the port.
func alreadyRunning(port int) bool {
	c := http.Client{Timeout: 2 * time.Second}
	res, err := c.Get(fmt.Sprintf("http://127.0.0.1:%d/api/ping", port))
	if err != nil {
		return false
	}
	defer res.Body.Close()
	var p struct{ App string }
	json.NewDecoder(res.Body).Decode(&p)
	return p.App == appID
}

func main() {
	st, err := openStore(dataDir())
	if err != nil {
		fatal(T(st, "cantdata") + "\n" + err.Error())
		return
	}
	port := st.GetSettings().Port
	url := fmt.Sprintf("http://127.0.0.1:%d/studio/", port)
	ln, err := net.Listen("tcp", fmt.Sprintf("127.0.0.1:%d", port))
	if len(os.Args) > 1 && os.Args[1] == "-updated" { // the old copy is still closing for a moment
		for i := 0; err != nil && i < 40; i++ {
			time.Sleep(250 * time.Millisecond)
			ln, err = net.Listen("tcp", fmt.Sprintf("127.0.0.1:%d", port))
		}
	}
	go cleanOld()
	if err != nil {
		if alreadyRunning(port) {
			runUI(url, st) // a second window for the copy that already runs
			return
		}
		fatal(fmt.Sprintf(T(st, "portbusy"), port))
		return
	}
	f := newFetcher(st)
	go http.Serve(ln, newServer(st, f, port))
	go f.Run()
	runUI(url, st)
}

// T: the few messages the app shows outside its window.
func T(st *Store, key string) string {
	en := st != nil && st.GetSettings().Lang == "en"
	m := map[string][2]string{
		"cantdata": {"Не вдалося створити папку з налаштуваннями.", "Could not create the settings folder."},
		"portbusy": {"Порт %d зайнятий іншою програмою. Закрий її або зміни порт у файлі settings.json у папці %%AppData%%\\YBrawlStudio.",
			"Port %d is used by another program. Close it, or change the port in settings.json in %%AppData%%\\YBrawlStudio."},
		"nowebview": {"На цьому комп'ютері немає Microsoft Edge WebView2, тому студія відкрилась у браузері.\n\nОверлеї працюють, поки відкрите це повідомлення. Натисни OK, щоб закрити програму.\n\nЩоб студія мала своє вікно, встанови WebView2 Runtime з сайту Microsoft.",
			"Microsoft Edge WebView2 is not installed on this computer, so the studio opened in your browser.\n\nOverlays work while this message is open. Press OK to close the app.\n\nTo get the studio's own window, install the WebView2 Runtime from Microsoft's website."},
	}
	if en {
		return m[key][1]
	}
	return m[key][0]
}
