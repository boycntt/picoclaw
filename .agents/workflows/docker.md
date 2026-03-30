---
description: Run picoclaw via Docker Compose for development and testing
---

## Start Gateway (Long-running Bot)

1. Build Docker images:
```bash
docker compose -f docker/docker-compose.yml build
```

2. Start gateway in foreground (see logs):
```bash
docker compose -f docker/docker-compose.yml --profile gateway up
```

3. Start gateway in background:
```bash
docker compose -f docker/docker-compose.yml --profile gateway up -d
```

## Agent Mode (One-shot Query)

4. Ask a question:
```bash
docker compose -f docker/docker-compose.yml run --rm picoclaw-agent -m "What is 2+2?"
```

5. Interactive agent mode:
```bash
docker compose -f docker/docker-compose.yml run --rm picoclaw-agent
```

## Logs and Debugging

6. View gateway logs:
```bash
docker compose -f docker/docker-compose.yml logs -f picoclaw-gateway
```

7. Stop all services:
```bash
docker compose -f docker/docker-compose.yml --profile gateway down
```

## Docker Model Runner (Local LLM)

8. Test Docker Model Runner connectivity from inside container:
```bash
docker compose -f docker/docker-compose.yml run --rm picoclaw-agent sh -c "wget -qO- http://host.docker.internal:12434/engines/v1/models"
```

## Notes
- Config file: `docker/data/config.json` (mounted to `/root/.picoclaw/`)
- Gateway port: `18790` (exposed to host)
- Use `host.docker.internal` to access host services from container
- Docker Model Runner endpoint: `http://host.docker.internal:12434/engines/v1`
