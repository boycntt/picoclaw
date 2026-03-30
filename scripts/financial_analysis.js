async function getYahooData(ticker) {
    const data = await this.helpers.httpRequest({
        url: `https://query1.finance.yahoo.com/v8/finance/chart/${ticker}?interval=1h&range=2d`,
        method: 'GET'
    });
    const result = data.chart.result[0];
    const indicators = result.indicators.quote[0];
    
    // Filter out entries where any required data is null
    const prices = result.timestamp
        .map((t, i) => ({
            time: t,
            low: indicators.low[i],
            high: indicators.high[i],
            close: indicators.close[i]
        }))
        .filter(p => p.low !== null && p.high !== null && p.close !== null);
        
    return prices;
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

const goldPrices = await getYahooData("GLD");
const silverPrices = await getYahooData("SLV");
const eurusdPrices = await getYahooData("EURUSD=X");
const gbpusdPrices = await getYahooData("GBPUSD=X");

const gLast = goldPrices[goldPrices.length - 1];
const gPrev = goldPrices[goldPrices.length - 2];
const sLast = silverPrices[silverPrices.length - 1];
const sPrev = silverPrices[silverPrices.length - 2];

let smt = "None";
if (gLast.high > gPrev.high && sLast.high < sPrev.high) smt = "Bearish SMT (Gold HH, Silver LH)";
else if (gLast.high < gPrev.high && sLast.high > sPrev.high) smt = "Bearish SMT (Gold LH, Silver HH)";
else if (gLast.low < gPrev.low && sLast.low > sPrev.low) smt = "Bullish SMT (Gold LL, Silver HL)";
else if (gLast.low > gPrev.low && sLast.low < sPrev.low) smt = "Bullish SMT (Gold HL, Silver LL)";

const report = {
    timestamp: new Date().toLocaleString(),
    prices: {
        XAUUSD: gLast?.close?.toFixed(2) || "N/A",
        XAGUSD: sLast?.close?.toFixed(2) || "N/A",
        EURUSD: eurusdPrices[eurusdPrices.length - 1]?.close?.toFixed(4) || "N/A",
        GBPUSD: gbpusdPrices[gbpusdPrices.length - 1]?.close?.toFixed(4) || "N/A"
    },
    smt,
    macro: await getMacroNews()
};

return [{ json: report }];
