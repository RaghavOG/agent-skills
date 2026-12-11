# Go
- `gofmt`/`goimports`, `go vet`, `staticcheck` clean.
- Return errors, wrap with `fmt.Errorf("doing x: %w", err)`; no panics in library code.
- Pass `context.Context` first; respect cancellation; set timeouts on clients.
- Small interfaces defined where they are used.
- Table-driven tests; `-race` in CI.
