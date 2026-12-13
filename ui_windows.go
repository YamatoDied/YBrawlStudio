//go:build windows

package main

import (
	"os"
	"os/exec"
	"path/filepath"
	"syscall"
	"unsafe"

	webview2 "github.com/jchv/go-webview2"
)

func runUI(url string, st *Store) {
	cache := filepath.Join(os.Getenv("LOCALAPPDATA"), "YBrawlStudio", "WebView2")
	w := webview2.NewWithOptions(webview2.WebViewOptions{
		AutoFocus: true,
		DataPath:  cache,
		WindowOptions: webview2.WindowOptions{
			Title: "YBrawl Studio", Width: 1380, Height: 880, IconId: 1, Center: true,
		},
	})
	if w == nil { // no WebView2 runtime: use the default browser instead
		openURL(url)
		messageBox("YBrawl Studio", T(st, "nowebview"))
		return
	}
	defer w.Destroy()
	darkTitleBar(uintptr(w.Window()))
	w.SetSize(1040, 680, webview2.HintMin)
	w.Navigate(url)
	w.Run()
}

func openURL(u string) {
	cmd := exec.Command("rundll32", "url.dll,FileProtocolHandler", u)
	cmd.SysProcAttr = &syscall.SysProcAttr{HideWindow: true}
	cmd.Start()
}

func messageBox(title, text string) {
	t, _ := syscall.UTF16PtrFromString(title)
	m, _ := syscall.UTF16PtrFromString(text)
	syscall.NewLazyDLL("user32.dll").NewProc("MessageBoxW").Call(0, uintptr(unsafe.Pointer(m)), uintptr(unsafe.Pointer(t)), 0x40)
}

func fatal(msg string) { messageBox("YBrawl Studio", msg) }

// darkTitleBar gives the window a dark title bar that matches the app (Windows 10 1809+ and 11).
// On older Windows the calls simply fail and the normal title bar stays.
func darkTitleBar(hwnd uintptr) {
	if hwnd == 0 {
		return
	}
	dwm := syscall.NewLazyDLL("dwmapi.dll")
	set := dwm.NewProc("DwmSetWindowAttribute")
	if set.Find() != nil {
		return
	}
	on := int32(1)
	if r, _, _ := set.Call(hwnd, 20, uintptr(unsafe.Pointer(&on)), 4); r != 0 { // DWMWA_USE_IMMERSIVE_DARK_MODE
		set.Call(hwnd, 19, uintptr(unsafe.Pointer(&on)), 4) // the same switch before Windows 10 20H1
	}
	caption := uint32(0x00231815) // #151823, the sidebar colour (Windows 11 only)
	set.Call(hwnd, 35, uintptr(unsafe.Pointer(&caption)), 4)
	border := uint32(0x00514036) // #363c51
	set.Call(hwnd, 34, uintptr(unsafe.Pointer(&border)), 4)
	// redraw the frame so the change shows at once
	syscall.NewLazyDLL("user32.dll").NewProc("SetWindowPos").Call(hwnd, 0, 0, 0, 0, 0, 0x0001|0x0002|0x0004|0x0010|0x0020)
}
