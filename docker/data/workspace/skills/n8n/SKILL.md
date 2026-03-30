---
name: n8n
description: "Trigger and manage n8n workflows. Use when the user wants to start an automation, data processing task, or integration hosted on the local n8n instance at http://localhost:5679/."
---

# n8n Skill

This skill allows PicoClaw to interact with your local n8n instance.

## When to use

- "Trigger the n8n workflow for [task]"
- "Start the n8n automation"
- "Send this data to n8n"

## Setup

The n8n instance is expected to be running at `http://localhost:5679/`.

## Triggering a Workflow

By default, you can trigger a workflow using a webhook. Use the provided script `scripts/n8n_trigger.py` to send data to an n8n webhook.

### Example: Triggering a webhook

```bash
python scripts/n8n_trigger.py "http://localhost:5679/webhook/your-webhook-id" '{"data": "your data"}'
```

## Useful n8n Endpoints

- Webhooks: `http://localhost:5679/webhook/[id]`
- API: `http://localhost:5679/api/v1/` (requires API Key)

### Environment Variables

- `N8N_API_KEY`: Required if using the n8n REST API.
- `N8N_BASE_URL`: Defaults to `http://localhost:5679/` if not set.
