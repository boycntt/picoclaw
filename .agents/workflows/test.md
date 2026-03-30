---
description: Run tests, linting, and code quality checks for picoclaw
---
// turbo-all

## Run All Tests

1. Run full test suite:
```bash
go test ./...
```

2. Run a specific test:
```bash
go test -run TestName -v ./pkg/session/
```

3. Run tests with race detection:
```bash
go test -race ./...
```

## Run Benchmarks

4. Run all benchmarks:
```bash
go test -bench=. -benchmem -run='^$' ./...
```

## Code Quality

5. Run go vet (static analysis):
```bash
go vet ./...
```

6. Format code:
```bash
gofmt -w .
```

## Full Pre-commit Check

7. Run the full check sequence (deps → fmt → vet → test):
```bash
go mod download && go mod verify && go vet ./... && go test ./...
```

## Notes
- All CI checks must pass before a PR can be merged
- The project uses `golangci-lint` for comprehensive linting
- Run `go generate ./...` before testing if you changed generated code
