import sys
import requests
import json

def trigger_n8n_webhook(url, payload_json):
    try:
        payload = json.loads(payload_json)
        response = requests.post(url, json=payload)
        response.raise_for_status()
        print(f"Success! Status Code: {response.status_code}")
        print(f"Response: {response.text}")
    except Exception as e:
        print(f"Error triggering n8n webhook: {e}")
        sys.exit(1)

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python n8n_trigger.py <webhook_url> <payload_json>")
        sys.exit(1)
    
    webhook_url = sys.argv[1]
    payload_str = sys.argv[2]
    trigger_n8n_webhook(webhook_url, payload_str)
