//go:build !windows

package main

// For trying the app on Linux/macOS during development: no window, just the server.

import (
	"fmt"
	"os"
)

func runUI(url string, st *Store) {
	fmt.Println("Studio:", url)
	select {}
}

func openURL(u string) { fmt.Println("open:", u) }

func fatal(msg string) { fmt.Fprintln(os.Stderr, msg); os.Exit(1) }
