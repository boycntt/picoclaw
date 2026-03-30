import requests
import time

# Investing.com Symbol IDs: 68: XAUUSD, 1: EURUSD, 2: GBPUSD, 10: XAGUSD
symbols = {"XAUUSD": 68, "XAGUSD": 10, "EURUSD": 1, "GBPUSD": 2}
resolution = "60" # 1 hour
end_time = int(time.time())
start_time = end_time - (7 * 24 * 3600) # 7 days ago

for name, symbol_id in symbols.items():
    # Investing.com UDF history endpoint
    # Note: the random hash in the URL can vary but we'll try a common one or a direct one
    url = f"https://tvc4.investing.com/ec7f1b632626e2f18370526e2f183705/{end_time}/1/1/8/history"
    params = {
        "symbol": symbol_id,
        "resolution": resolution,
        "from": start_time,
        "to": end_time
    }
    
    try:
        response = requests.get(url, params=params, timeout=10)
        print(f"--- {name} ({symbol_id}) ---")
        print(f"Status: {response.status_code}")
        data = response.json()
        if data.get("s") == "ok":
            print(f"Received {len(data['t'])} bars.")
            print(f"Last Close: {data['c'][-1]}")
        else:
            print(f"Error signal: {data.get('s')}")
    except Exception as e:
        print(f"Exception for {name}: {e}")
