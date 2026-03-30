import yfinance as yf
import pandas as pd
import json
import requests
from datetime import datetime, timedelta
import xml.etree.ElementTree as ET

def get_prices():
    # Tickers
    tickers = {
        "XAUUSD": "GLD",
        "XAGUSD": "SLV",
        "EURUSD": "EURUSD=X",
        "GBPUSD": "GBPUSD=X"
    }
    
    data = {}
    for name, ticker in tickers.items():
        try:
            ticker_obj = yf.Ticker(ticker)
            # Use 1d data for quick test, 2d in production
            hist = ticker_obj.history(period="1d", interval="1h")
            if not hist.empty:
                last_price = float(hist['Close'].iloc[-1])
                data[name] = {
                    "current": round(last_price, 4),
                    "history": hist
                }
            else:
                print(f"No data for {name}")
                data[name] = {"current": 0.0, "history": pd.DataFrame()}
        except Exception as e:
            print(f"Error for {name}: {e}")
            data[name] = {"current": 0.0, "history": pd.DataFrame()}
    return data

def detect_smt(gold_hist, silver_hist):
    """
    Detects SMT divergence between Gold and Silver.
    Bearish SMT: Gold HH vs Silver LH (or vice versa)
    Bullish SMT: Gold LL vs Silver HL (or vice versa)
    """
    if gold_hist.empty or silver_hist.empty:
        return None

    # Get last two significant peaks/troughs (simplified)
    # Comparison of the last two hourly candles' highs/lows
    g_h1, g_h2 = gold_hist['High'].iloc[-2], gold_hist['High'].iloc[-1]
    s_h1, s_h2 = silver_hist['High'].iloc[-2], silver_hist['High'].iloc[-1]
    
    g_l1, g_l2 = gold_hist['Low'].iloc[-2], gold_hist['Low'].iloc[-1]
    s_l1, s_l2 = silver_hist['Low'].iloc[-2], silver_hist['Low'].iloc[-1]

    smt_status = "None"
    
    # Bearish SMT
    if (g_h2 > g_h1 and s_h2 < s_h1):
        smt_status = "Bearish SMT (Gold HH, Silver LH)"
    elif (g_h2 < g_h1 and s_h2 > s_h1):
        smt_status = "Bearish SMT (Gold LH, Silver HH)"
    
    # Bullish SMT
    if (g_l2 < g_l1 and s_l2 > s_l1):
        smt_status = "Bullish SMT (Gold LL, Silver HL)"
    elif (g_l2 > g_l1 and s_l2 < s_l1):
        smt_status = "Bullish SMT (Gold HL, Silver LL)"
        
    return smt_status

def get_macro_news():
    url = "https://www.forexfactory.com/ffcal_week_this.xml"
    headers = {'User-Agent': 'Mozilla/5.0'}
    try:
        response = requests.get(url, headers=headers)
        if response.status_code == 200:
            root = ET.fromstring(response.content)
            events = []
            now = datetime.utcnow()
            for event in root.findall('event'):
                impact = event.find('impact').text
                if impact in ['High', 'Medium']:
                    # Filter for relevance
                    currency = event.find('currency').text
                    if currency in ['USD', 'EUR', 'GBP']:
                        events.append({
                            "title": event.find('title').text,
                            "country": currency,
                            "date": event.find('date').text,
                            "time": event.find('time').text,
                            "impact": impact
                        })
            return events[:5] # Return top 5
    except Exception as e:
        print(f"Error fetching macro news: {e}")
    return []

def main():
    prices = get_prices()
    
    report = {
        "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "prices": {k: v['current'] for k, v in prices.items()},
        "smt": detect_smt(prices['XAUUSD']['history'], prices['XAGUSD']['history']),
        "macro": get_macro_news()
    }
    
    print(json.dumps(report, indent=4))

if __name__ == "__main__":
    main()
