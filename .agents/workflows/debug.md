---
description: Debug picoclaw — common debugging techniques, Docker networking, log analysis
---

## Enable Debug Logging

1. Set log level in docker-compose or config:
```bash
docker compose -f docker/docker-compose.yml --profile gateway up
```
Environment variable `PICOCLAW_LOG_LEVEL=debug` is already set in docker-compose.yml.

## Docker Network Debugging

2. Test host connectivity from inside container:
```bash
docker compose -f docker/docker-compose.yml run --rm picoclaw-agent sh -c "wget -qO- http://host.docker.internal:12434/engines/v1/models || echo 'FAILED'"
```

3. Test Ollama connectivity:
```bash
docker compose -f docker/docker-compose.yml run --rm picoclaw-agent sh -c "wget -qO- http://172.16.100.135:31104/v1/models || echo 'FAILED'"
```

4. Debug DNS resolution:
```bash
docker compose -f docker/docker-compose.yml run --rm picoclaw-agent sh -c "nslookup host.docker.internal || echo 'DNS resolution failed'"
```

## Local Go Debugging

5. Run with verbose output:
```bash
set CGO_ENABLED=0 && go run -v ./cmd/picoclaw agent -m "test"
```

6. Run specific package tests with verbose:
```bash
go test -v -count=1 ./pkg/agent/...
```

## Common Issues

- **"connection refused"** → Check if Ollama/Docker Model Runner is running
- **"host.docker.internal not found"** → Ensure `extra_hosts` is in docker-compose.yml
- **Model not found** → Verify model name in `config.json` matches `model_list`
- **Permission denied** → Container runs as root; check volume mount paths

## Useful Debug Script
The script `scripts/debug_docker_net.sh` tests Docker networking.
