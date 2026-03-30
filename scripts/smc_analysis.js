/**
 * Smart Money Concepts (SMC) Analysis script for n8n
 * Source: Binance Klines (PAXGUSDT, EURUSDT, GBPUSDT)
 */

async function getBinanceKlines(symbol, interval = '1h', limit = 100) {
    const data = await this.helpers.httpRequest({
        url: `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`,
        method: 'GET'
    });
    return data.map(d => ({
        time: d[0],
        open: parseFloat(d[1]),
        high: parseFloat(d[2]),
        low: parseFloat(d[3]),
        close: parseFloat(d[4]),
        volume: parseFloat(d[5])
    }));
}

function analyzeSMC(candles) {
    const swings = [];
    const window = 2; // Check 2 candles left and right
    
    // 1. Detect Swing Highs and Lows
    for (let i = window; i < candles.length - window; i++) {
        let isHigh = true;
        let isLow = true;
        for (let j = 1; j <= window; j++) {
            if (candles[i].high < candles[i-j].high || candles[i].high < candles[i+j].high) isHigh = false;
            if (candles[i].low > candles[i-j].low || candles[i].low > candles[i+j].low) isLow = false;
        }
        if (isHigh) swings.push({ type: 'High', index: i, price: candles[i].high });
        if (isLow) swings.push({ type: 'Low', index: i, price: candles[i].low });
    }

    // 2. Identify Structure (BOS/CHoCH) - simplified
    let trend = "Neutral";
    let lastBOS = null;
    let lastCHoCH = null;
    
    // For simplicity, we check the latest break
    const lastHigh = swings.filter(s => s.type === 'High').pop();
    const lastLow = swings.filter(s => s.type === 'Low').pop();
    const currentPrice = candles[candles.length - 1].close;

    if (lastHigh && currentPrice > lastHigh.price) {
        lastBOS = "Bullish BOS detected";
        trend = "Bullish";
    } else if (lastLow && currentPrice < lastLow.price) {
        lastBOS = "Bearish BOS detected";
        trend = "Bearish";
    }

    // 3. Detect FVG (Fair Value Gaps)
    const fvgs = [];
    for (let i = 2; i < candles.length; i++) {
        // Bullish FVG (Gap between C1 High and C3 Low)
        if (candles[i-2].high < candles[i].low) {
            fvgs.push({ type: 'Bullish FVG', top: candles[i].low, bottom: candles[i-2].high });
        }
        // Bearish FVG (Gap between C1 Low and C3 High)
        if (candles[i-2].low > candles[i].high) {
            fvgs.push({ type: 'Bearish FVG', top: candles[i-2].low, bottom: candles[i].high });
        }
    }

    // 4. Identify Order Blocks (OB) - Last opposite candle before BOS
    let ob = null;
    if (lastBOS && lastBOS.includes("Bullish")) {
        // Find last bearish candle before current run
        for (let i = candles.length - 2; i >= 0; i--) {
            if (candles[i].close < candles[i].open) {
                ob = { type: 'Bullish OB', top: candles[i].high, bottom: candles[i].low };
                break;
            }
        }
    } else if (lastBOS && lastBOS.includes("Bearish")) {
        for (let i = candles.length - 2; i >= 0; i--) {
            if (candles[i].close > candles[i].open) {
                ob = { type: 'Bearish OB', top: candles[i].high, bottom: candles[i].low };
                break;
            }
        }
    }

    return { trend, lastBOS, fvg: fvgs.pop(), ob };
}

const symbols = ["PAXGUSDT", "EURUSDT", "GBPUSDT"];
const reports = [];

for (const symbol of symbols) {
    const candles = await getBinanceKlines(symbol);
    const smc = analyzeSMC(candles);
    reports.push({
        symbol: symbol.replace("USDT", ""),
        price: candles[candles.length - 1].close,
        ...smc
    });
}

return [{ json: { timestamp: new Date().toLocaleString(), report: reports } }];
