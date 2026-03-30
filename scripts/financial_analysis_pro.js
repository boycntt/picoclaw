// --- Configuration ---
const API_KEY = "13c86970a5e94a69bf28095b7da64022"; // Replace with your free Twelve Data API Key from https://twelvedata.com/
const TICKERS = "XAU/USD,XAG/USD,EUR/USD,GBP/USD";

async function getTwelveData() {
    try {
        const response = await this.helpers.httpRequest({
            url: `https://api.twelvedata.com/time_series?symbol=${TICKERS}&interval=1h&outputsize=2&apikey=${API_KEY}`,
            method: 'GET'
        });

        // Twelve Data returns an object with symbols as keys when multiple tickers are requested
        return response;
    } catch (e) {
        throw new Error("Failed to fetch price data. Please check your Twelve Data API Key.");
    }
}

async function getMacroNews() {
    try {
        const xmlText = await this.helpers.httpRequest({
            url: "https://www.forexfactory.com/ffcal_week_this.xml",
            method: 'GET'
        });
        const events = [];
        const eventRegex = /<event>([\s\S]*?)<\/event>/g;
        let match;
        while ((match = eventRegex.exec(xmlText)) !== null) {
            const eventContent = match[1];
            const impact = /<impact>(.*?)<\/impact>/.exec(eventContent)?.[1];
            const currency = /<currency>(.*?)<\/currency>/.exec(eventContent)?.[1];
            if (impact === "High" && ["USD", "EUR", "GBP"].includes(currency)) {
                events.push({
                    title: /<title>(.*?)<\/title>/.exec(eventContent)?.[1],
                    country: currency,
                    impact: impact
                });
            }
        }
        return events.slice(0, 5);
    } catch (e) {
        return [];
    }
}

const priceData = await getTwelveData();

// Extract individual pair data
const xau = priceData["XAU/USD"]?.values;
const xag = priceData["XAG/USD"]?.values;
const eurusd = priceData["EUR/USD"]?.values;
const gbpusd = priceData["GBP/USD"]?.values;

let smt = "None";
if (xau && xag && xau.length >= 2 && xag.length >= 2) {
    const gLastHigh = parseFloat(xau[0].high);
    const gPrevHigh = parseFloat(xau[1].high);
    const sLastHigh = parseFloat(xag[0].high);
    const sPrevHigh = parseFloat(xag[1].high);

    const gLastLow = parseFloat(xau[0].low);
    const gPrevLow = parseFloat(xau[1].low);
    const sLastLow = parseFloat(xag[0].low);
    const sPrevLow = parseFloat(xag[1].low);

    if (gLastHigh > gPrevHigh && sLastHigh < sPrevHigh) smt = "Bearish SMT (Gold HH, Silver LH)";
    else if (gLastHigh < gPrevHigh && sLastHigh > sPrevHigh) smt = "Bearish SMT (Gold LH, Silver HH)";
    else if (gLastLow < gPrevLow && sLastLow > sPrevLow) smt = "Bullish SMT (Gold LL, Silver HL)";
    else if (gLastLow > gPrevLow && sLastLow < sPrevLow) smt = "Bullish SMT (Gold HL, Silver LL)";
}

const report = {
    timestamp: new Date().toLocaleString(),
    prices: {
        XAUUSD: xau ? parseFloat(xau[0].close).toFixed(2) : "N/A",
        XAGUSD: xag ? parseFloat(xag[0].close).toFixed(2) : "N/A",
        EURUSD: eurusd ? parseFloat(eurusd[0].close).toFixed(4) : "N/A",
        GBPUSD: gbpusd ? parseFloat(gbpusd[0].close).toFixed(4) : "N/A"
    },
    smt,
    macro: await getMacroNews()
};

return [{ json: report }];
