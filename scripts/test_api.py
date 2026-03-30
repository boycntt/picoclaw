import requests
import json

url = "https://scanner.tradingview.com/cfd/scan"
payload = {
    "symbols": {
        "tickers": [
            "TVC:GOLD", "TVC:SILVER"
        ]
    },
    "columns": ["name", "close", "high", "low", "open", "description"]
}

try:
    response = requests.post(url, json=payload, timeout=10)
    print(f"Status: {response.status_code}")
    print(json.dumps(response.json(), indent=2))
except Exception as e:
    print(f"Error: {e}")
