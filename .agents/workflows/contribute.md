---
description: How to contribute code to picoclaw (PR workflow, branching, commit conventions)
---

## Branch & PR Workflow

1. Sync with upstream:
```bash
git fetch origin && git pull origin main
```

2. Create feature branch:
```bash
git checkout -b feat/your-feature-name
```

3. Make changes, then run pre-commit checks:
```bash
go mod download && go mod verify && go vet ./... && go test ./...
```

4. Commit with conventional commits:
```bash
git add . && git commit -m "feat: description of feature (#issue)"
```

5. Push and create PR:
```bash
git push origin feat/your-feature-name
```

## Commit Message Convention
- `feat:` — New feature
- `fix:` — Bug fix
- `docs:` — Documentation changes
- `refactor:` — Code refactoring
- `test:` — Adding/updating tests
- `chore:` — Maintenance tasks

## PR Requirements
- [ ] CI passes (`go vet`, `go test`)
- [ ] PR template filled (including AI disclosure)
- [ ] Related issue linked
- [ ] Small, focused changes (prefer < 200 lines)
- [ ] Squash merge strategy

## AI Disclosure Levels
| Level | Description |
|-------|-------------|
| 🤖 Fully AI-generated | AI wrote code; contributor reviewed |
| 🛠️ Mostly AI-generated | AI draft; contributor modified |
| 👨‍💻 Mostly Human-written | Contributor led development |

## Code Reviewers
| Area | Reviewer |
|------|----------|
| Provider | @yinwm |
| Channel | @yinwm / @alexhoshina |
| Agent | @lxowalle / @Zhaoyikaiii |
| Tools | @lxowalle |
| Optimization | @lxowalle |
| AI CI | @imguoguo |
