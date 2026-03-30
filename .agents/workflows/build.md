---
description: Build picoclaw binary for development and testing
---
// turbo-all

## Build for Current Platform

1. Download Go dependencies:
```bash
go mod download && go mod verify
```

2. Run code generation:
```bash
go generate ./...
```

3. Build the binary (Windows):
```bash
set CGO_ENABLED=0 && go build -v -tags stdjson -ldflags "-s -w" -o build/picoclaw.exe ./cmd/picoclaw
```

## Build for Linux (cross-compile from Windows)

4. Build for Linux AMD64:
```bash
set CGO_ENABLED=0 && set GOOS=linux && set GOARCH=amd64 && go build -ldflags "-s -w" -o build/picoclaw-linux-amd64 ./cmd/picoclaw
```

5. Build for Linux ARM64 (Raspberry Pi, etc.):
```bash
set CGO_ENABLED=0 && set GOOS=linux && set GOARCH=arm64 && go build -ldflags "-s -w" -o build/picoclaw-linux-arm64 ./cmd/picoclaw
```

## Run Tests After Build

6. Run all tests:
```bash
go test ./...
```

## Notes
- The project uses `CGO_ENABLED=0` for static binaries
- Build tags: `-tags stdjson` for standard JSON encoder
- Main entry: `cmd/picoclaw/main.go`
- Output dir: `build/`
