---
description: Manage picoclaw configuration (config.json, .env, model setup)
---

## Configuration Files

- **Docker config**: `docker/data/config.json` (mounted into container)
- **Local config**: `~/.picoclaw/config.json`
- **Env example**: `.env.example`

## Key Configuration Sections

### Agent Defaults
Location: `config.json` → `agents.defaults`
- `provider`: LLM provider (e.g., `ollama`)
- `model`: Default model name
- `max_tokens`: Max token output
- `max_tool_iterations`: Tool call limit
- `workspace`: Agent workspace path

### Multi-Agent Setup
Location: `config.json` → `agents.list`
- Each agent has: `id`, `name`, `model`, `workspace`, `skills`
- Current agents: `scrum_master`, `developer`, `reviewer`, `tester`

### Model List
Location: `config.json` → `model_list`
- Format: `{"model_name": "alias", "model": "provider/model-id", "api_base": "...", "api_key": "..."}`
- Ollama models use: `api_base: "http://172.16.100.135:31104/v1"` or `host.docker.internal:12434`
- Docker Model Runner: `api_base: "http://host.docker.internal:12434/engines/v1"`

### Channels
Location: `config.json` → `channels`
- Telegram: `token`, `allow_from` (user IDs)
- Discord, WhatsApp, QQ, DingTalk, Matrix, LINE, WeCom, etc.

### Tools
Location: `config.json` → `tools`
- Web search: DuckDuckGo (default), Brave, Tavily, SearXNG
- Exec: Command execution with deny/allow patterns
- Skills: ClawHub registry integration
- MCP: Model Context Protocol support

## Environment Variables
- `PICOCLAW_CONFIG`: Override config file path
- `PICOCLAW_HOME`: Override data directory
- `TZ`: Timezone setting
