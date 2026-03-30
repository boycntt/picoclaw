# PicoClaw — Project Context for Antigravity

## What is PicoClaw?
Ultra-lightweight AI Agent written in Go. Runs on $10 hardware with <10MB RAM.
Developed by Sipeed, inspired by nanobot, substantially AI-bootstrapped.

## Tech Stack
- **Language**: Go 1.25+ (`CGO_ENABLED=0` for static binaries)
- **Build**: `Makefile` (with `go generate`)
- **Docker**: Alpine-based, `docker-compose.yml`
- **LLM**: Ollama (local), OpenAI/Anthropic/Gemini/DeepSeek (cloud), Docker Model Runner
- **Channels**: Telegram, Discord, WhatsApp, QQ, DingTalk, Matrix, LINE, WeCom, IRC

## Project Structure
```
cmd/picoclaw/          — Main binary entry point
cmd/picoclaw-launcher-tui/ — TUI launcher
pkg/                   — Core packages
  agent/               — Agent loop, tool execution
  channels/            — Channel adapters (Telegram, Discord, etc.)
  providers/           — LLM provider implementations
  tools/               — Built-in tools
  mcp/                 — Model Context Protocol
  skills/              — Skill system
  memory/              — Persistent memory
  config/              — Configuration loading
  session/             — Session management
config/                — Config schemas
docker/                — Docker deployment
  data/config.json     — Runtime config (mounted volume)
web/                   — Web frontend + backend
workspace/             — Default workspace templates
scripts/               — Helper scripts
```

## Key Config
- Docker config: `docker/data/config.json`
- Models: `model_list[]` with `model_name`, `model`, `api_base`, `api_key`
- Agents: `agents.list[]` with `id`, `name`, `model`, `workspace`, `skills`
- Ollama endpoint: `http://172.16.100.135:31104/v1`
- Docker Model Runner: `http://host.docker.internal:12434/engines/v1`

## Dev Commands (Windows)
```bash
go mod download                    # Install deps
go generate ./...                  # Code generation
go build -o build/picoclaw.exe ./cmd/picoclaw  # Build
go test ./...                      # Test
go vet ./...                       # Static analysis
docker compose -f docker/docker-compose.yml --profile gateway up  # Docker
```

## Conventions
- Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`)
- Branch naming: `feat/xxx`, `fix/xxx`, `docs/xxx`
- Squash merge, PR template required
- AI disclosure required on PRs
