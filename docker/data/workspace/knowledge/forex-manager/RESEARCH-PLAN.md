# 🔬 KẾ HOẠCH RESEARCH — IT + TÀI CHÍNH
# Cập nhật kiến thức hàng ngày

---

## ═══════════════════════════════════════════
## PHẦN 1: CÔNG NGHỆ THÔNG TIN
## ═══════════════════════════════════════════

### 1.1 — Design Patterns (Mẫu thiết kế)

```
CREATIONAL PATTERNS (Tạo đối tượng):
├── Singleton        → 1 instance duy nhất (DB connection)
├── Factory Method   → Tạo object không cần chỉ rõ class
├── Abstract Factory → Tạo family of objects
├── Builder          → Tạo object phức tạp từng bước
└── Prototype        → Clone object có sẵn

STRUCTURAL PATTERNS (Cấu trúc):
├── Adapter          → Chuyển interface không tương thích
├── Bridge           → Tách abstraction khỏi implementation
├── Composite        → Tree structure (file system)
├── Decorator        → Thêm behavior động
├── Facade           → Interface đơn giản cho subsystem phức tạp
├── Flyweight        → Chia sẻ object để tiết kiệm memory
└── Proxy            → Thay thế/kiểm soát object khác

BEHAVIORAL PATTERNS (Hành vi):
├── Observer         → Thông báo khi state thay đổi
├── Strategy         → Hoán đổi thuật toán động
├── Command          → Đóng gói request thành object
├── State            → Thay đổi behavior theo state
├── Template Method  → Định nghĩa skeleton, subclass implement
├── Iterator         → Truy cập tuần tự collection
├── Mediator         → Điều phối interaction giữa objects
├── Chain of Resp.   → Truyền request dọc chain
├── Memento          → Lưu/restore state
├── Visitor          → Thêm operation không sửa class
└── Interpreter      → Đánh giá expression language
```

### 1.2 — AI Agents Architecture

```
AI AGENT COMPONENTS:
├── LLM Core         → GPT-4, Claude, Gemini, Llama
├── Memory           → Short-term (context) + Long-term (vector DB)
├── Tool Use         → API calls, code execution, web search
├── Planning         → Task decomposition, chain-of-thought
├── Reflection       → Self-evaluation, error correction
├── Multi-Agent      → Collaboration between specialized agents
└── RAG              → Retrieval-Augmented Generation

FRAMEWORKS 2026:
├── LangChain / LangGraph   → Agent orchestration
├── CrewAI                  → Multi-agent collaboration
├── AutoGen (Microsoft)     → Conversational agents
├── OpenAI Agents SDK       → OpenAI ecosystem
├── Anthropic MCP           → Model Context Protocol
└── Semantic Kernel (MS)    → Enterprise AI integration

TRENDS:
├── Agentic AI       → Agents tự chủ thực hiện task
├── RAG 2.0          → GraphRAG, AgenticRAG
├── Multi-modal      → Text + Image + Audio + Video
├── Edge AI          → AI chạy trên device
├── AI Safety        → Alignment, guardrails, red teaming
└── AI Coding        → Cursor, Copilot, Kilo, Devin
```

### 1.3 — Tech Stack Trends 2026

```
FRONTEND:
├── React 19+        → Server Components, Actions
├── Next.js 15+      → App Router, Server Actions
├── Vue 3.5+         → Composition API, Vapor Mode
├── Svelte 5         → Runes, signals-based
├── Astro 5          → Content-first, island architecture
└── HTMX             → HTML-first, minimal JS

BACKEND:
├── Node.js 22+      → Native TypeScript support
├── Bun 1.2+         → Fast JS runtime
├── Deno 2.0+        → npm compatibility
├── Go 1.23+         → Range-over-func, iterators
├── Rust 1.80+       → Async improvements
└── Python 3.13+     → Free-threaded mode

DATABASE:
├── PostgreSQL 17    → Incremental backup, JSON improvements
├── SQLite           → WASM, edge computing
├── Turso (libSQL)   → Distributed SQLite
├── Neon             → Serverless Postgres
├── PlanetScale      → MySQL-compatible serverless
└── Supabase         → Postgres + Auth + Storage

AI/ML:
├── PyTorch 2.x      → torch.compile, distributed
├── vLLM             → Fast LLM inference
├── Ollama           → Local LLM runner
├── Hugging Face     → Model hub, transformers
├── LangChain        → LLM application framework
└── LlamaIndex       → RAG framework
```

---

## ═══════════════════════════════════════════
## PHẦN 2: TÀI CHÍNH — CHỨNG KHOÁN VIỆT NAM
## ═══════════════════════════════════════════

### 2.1 — Chỉ số chính

```
VN-INDEX:
├── Sàn: HOSE (Sở GDCK TP.HCM)
├── Bao gồm: tất cả CP niêm yết trên HOSE
├── Website: https://www.hsx.vn
├── Theo dõi: VnDirect, CafeF, Fireant
└── Giờ GD: 09:00-11:30, 13:00-15:00 (giờ VN)

HNX-INDEX:
├── Sàn: HNX (Sở GDCK Hà Nội)
├── Bao gồm: CP niêm yết trên HNX
└── Website: https://www.hnx.vn

UPCOM-INDEX:
├── Sàn: UPCOM
├── Bao gồm: CP đăng ký giao dịch
└── Rủi ro cao hơn HNX/HOSE
```

### 2.2 — Nhóm ngành HOT

```
NGÀNH NGÂN HÀNG:
├── VCB (Vietcombank)    → Blue chip, leader
├── BID (BIDV)           → Tăng trưởng tốt
├── CTG (VietinBank)     → Giá trị
├── TCB (Techcombank)    → Retail mạnh
├── MBB (MB Bank)        → Growth
└── VPB (VPBank)         → Consumer lending

NGÀNH BẤT ĐỘNG SẢN:
├── VIC (Vingroup)       → Conglomerate
├── VHM (Vinhomes)       → Premium BĐS
├── NVL (Novaland)       → Recovery play
├── PDR (Phát Đạt)       → Miền Nam
└── KDH (Khang Điền)     → Miền Nam

NGÀNH CHỨNG KHOÁN:
├── SSI                  → Market leader
├── VND (VNDirect)       → Retail mạnh
├── HCM (HSC)            → Institutional
├── VCI (VCSC)           → Premium
└── MBS                  → MB ecosystem

NGÀNH CÔNG NGHỆ:
├── FPT                  → IT services leader
├── CMG (CMC)            → IT infrastructure
└── FOXCONN (trên UPCOM) → Manufacturing tech

NGÀNH THỰC PHẨM/BÁN LẺ:
├── MWG (Thế Giới Di Động) → Retail king
├── PNJ (Phú Nhuận)         → Jewelry
├── VNM (Vinamilk)          → Dairy leader
├── MSN (Masan)             → Consumer
└── DGW (Digiworld)         → Distribution
```

### 2.3 — Chiến lược đầu tư CKVN

```
VALUE INVESTING (Giá trị):
├── P/E thấp hơn trung bình ngành
├── P/B < 1.5
├── ROE > 15%
├── Tăng trưởng EPS > 10%
├── Debt/Equity < 1
└── VD: ngân hàng blue chip

GROWTH INVESTING (Tăng trưởng):
├── Doanh thu tăng > 20%/năm
├── EPS tăng > 25%/năm
├── PEG < 1
├── Thị phần mở rộng
└── VD: FPT, MWG

DIVIDEND INVESTING (Cổ tức):
├── Tỷ suất cổ tức > 5%
├── Lịch sử trả cổ tức đều
├── Payout ratio < 70%
└── VD: VCB, REE, GMD

TECHNICAL TRADING:
├── CANSLIM (William O'Neil)
├── Breakout từ base
├── Volume confirm
├── Moving average 20/50/200
└── RSI, MACD, Bollinger Bands
```

### 2.4 — Checklist đánh giá CP

```
CƠ BẢN:
□ Ngành có tiềm năng tăng trưởng?
□ Doanh thu tăng trưởng YoY?
□ Lợi nhuận ròng tăng trưởng?
□ ROE > 15%?
□ Debt/Equity hợp lý?
□ Lãnh đạo có uy tín?
□ Cổ đông lớn là ai?

KỸ THUẬT:
□ Giá trên MA200? (trend UP)
□ Volume tăng khi giá breakout?
□ RSI không quá mua (>70)?
□ MACD bullish crossover?
□ Giá tại support/resistance nào?

TÂM LÝ:
□ Tin tức gần đây tích cực/tiêu cực?
□ Insider trading có gì bất thường?
□ Foreign investor mua/bán?
□ Market sentiment (fear/greed)?
```

---

## ═══════════════════════════════════════════
## PHẦN 3: NGOẠI HỐI (FOREX)
## ═══════════════════════════════════════════

### 3.1 — Cặp tiền chính

```
MAJOR PAIRS (Spread thấp nhất):
├── EUR/USD → "Fiber" — Spread ~0.1 pips
├── GBP/USD → "Cable" — Spread ~0.3 pips
├── USD/JPY → "Gopher" — Spread ~0.2 pips
├── USD/CHF → "Swissy" — Spread ~0.3 pips
├── AUD/USD → "Aussie" — Spread ~0.3 pips
├── USD/CAD → "Loonie" — Spread ~0.3 pips
└── NZD/USD → "Kiwi" — Spread ~0.4 pips

CROSS PAIRS:
├── EUR/GBP  EUR/JPY  GBP/JPY
├── AUD/JPY  CAD/JPY  NZD/JPY
└── EUR/AUD  GBP/AUD  EUR/CAD

EXOTIC (Spread cao, KHÔNG khuyến nghị):
├── USD/TRY  USD/ZAR  USD/MXN
└── EUR/TRY  GBP/ZAR
```

### 3.2 — Yếu tố ảnh hưởng

```
FUNDAMENTAL FACTORS:
├── Interest Rate (Lãi suất)    → Fed, ECB, BOJ, BOE
├── CPI (Lạm phát)             → Ảnh hưởng lãi suất
├── NFP (Non-Farm Payrolls)    → Việc làm Mỹ
├── GDP                         → Tăng trưởng kinh tế
├── PMI                         → Hoạt động sản xuất
├── Central Bank Speeches       → Guidance chính sách
└── Geopolitical Events         → Chiến tranh, bầu cử

TECHNICAL FACTORS:
├── Support/Resistance
├── Trend lines
├── Fibonacci levels
├── Moving averages
├── Price patterns (SMC/ICT)
└── Volume analysis

SESSION TIMING (Giờ VN):
├── Asian:    06:00-15:00 → JPY, AUD, NZD
├── London:   14:00-23:00 → EUR, GBP
├── NY:       19:00-04:00 → USD, CAD
└── Overlap:  19:00-23:00 → Volatile MAX
```

### 3.3 — Trading Plan Forex

```
STRATEGY: SMC + Trading Hub 3.0 (đã tạo)
RISK: 1-2% per trade
R:R: Minimum 1:2
MAX TRADES: 3/day
SESSIONS: London KZ (14:00-17:00) + NY KZ (19:00-22:00)
PAIRS: EUR/USD, GBP/USD, USD/JPY, XAU/USD

→ Chi tiết: xem SMC-STRATEGY.md
→ Chi tiết: xem TRADING-HUB-3-UPDATE.md
→ Chi tiết: xem DAYTRADING-METHOD.md
```

---

## ═══════════════════════════════════════════
## PHẦN 4: CRYPTO
## ═══════════════════════════════════════════

### 4.1 — Top Coins

```
TIER 1 (Blue chips):
├── BTC (Bitcoin)       → Store of value, digital gold
├── ETH (Ethereum)      → Smart contract leader
└── BNB (Binance)       → Exchange ecosystem

TIER 2 (Large caps):
├── SOL (Solana)        → Fast L1, DeFi/NFT
├── XRP (Ripple)        → Cross-border payments
├── ADA (Cardano)       → Academic blockchain
├── AVAX (Avalanche)    → Subnets, DeFi
├── DOT (Polkadot)      → Interoperability
├── LINK (Chainlink)    → Oracle leader
└── MATIC (Polygon)     → Ethereum L2

TIER 3 (Mid caps — Higher risk):
├── UNI (Uniswap)       → DEX leader
├── AAVE                → Lending protocol
├── ATOM (Cosmos)       → Internet of Blockchains
├── NEAR                → Sharded L1
├── ARB (Arbitrum)      → Ethereum L2
└── OP (Optimism)       → Ethereum L2

NARRATIVES 2026:
├── AI + Crypto         → AI agents on-chain
├── RWA                 → Real World Assets tokenization
├── DePIN               → Decentralized Physical Infrastructure
├── L2 Scaling          → Rollups, danksharding
├── BTC ETF             → Institutional adoption
└── GameFi 2.0          → Sustainable gaming economics
```

### 4.2 — Phân tích Crypto

```
ON-CHAIN METRICS:
├── Active addresses    → Network usage
├── TVL (Total Value Locked) → DeFi health
├── Exchange flows      → Inflow = sell pressure
├── Whale movements     → Large holder behavior
├── Hash rate           → Network security (BTC)
└── Staking ratio       → Commitment to network

TECHNICAL:
├── SMC/ICT concepts (tương tự Forex)
├── Funding rate        → Sentiment perpetual futures
├── Open Interest       → Market positioning
├── Liquidation levels  → Where SL clusters are
└── Market cap dominance → BTC.D, ETH.D

FUNDAMENTAL:
├── Tokenomics          → Supply, inflation, burn
├── Team & Backers      → Uy tín dự án
├── Use case            → Giải quyết vấn đề gì?
├── TVL & Users         → Adoption thực tế
├── Partnerships        → Hợp tác với ai?
└── Roadmap             → Kế hoạch phát triển
```

### 4.3 — Chiến lược Crypto

```
HOLDING (Dài hạn):
├── 50% BTC + ETH (blue chips)
├── 30% Large caps (SOL, LINK, AVAX)
├── 20% Mid/small caps (higher risk)
├── DCA (Dollar Cost Average) hàng tuần
└── Rebalance quarterly

TRADING (Ngắn hạn):
├── SMC/ICT concepts (tương tự Forex)
├── Focus: BTC, ETH, SOL
├── R:R ≥ 1:3 (volatility cao hơn)
├── Risk 1% per trade
└── Giờ trade: London + NY session

⚠️ CRYPTO RISKS:
├── Volatility cực cao (±20% trong ngày)
├── Regulatory risk (chính sách cấm)
├── Smart contract risk (hack, bug)
├── Liquidity risk (small caps)
└── KHÔNG đầu tư hơn bạn có thể mất
```

---

## ═══════════════════════════════════════════
## PHẦN 5: PHÂN TÍCH & TỔNG HỢP
## ═══════════════════════════════════════════

### 5.1 — Framework phân tích

```
TOP-DOWN APPROACH:
1. MACRO       → Kinh tế vĩ mô (GDP, CPI, lãi suất)
2. SECTOR      → Ngành nào đang tăng trưởng?
3. COMPANY     → Công ty nào mạnh nhất ngành?
4. TECHNICAL   → Vào lệnh ở điểm nào?
5. EXECUTION   → Risk management

BOTTOM-UP APPROACH:
1. SCREENING   → Lọc CP theo tiêu chí
2. FUNDAMENTAL → Phân tích BCTC
3. VALUATION   → Định giá (P/E, P/B, DCF)
4. TECHNICAL   → Timing entry
5. EXECUTION   → Position sizing
```

### 5.2 — Nguồn tin uy tín

```
CHỨNG KHOÁN VN:
├── CafeF             → cafef.vn
├── VnDirect          → vndirect.com.vn
├── Fireant           → fireant.vn
├── SSI Research      → ssi.com.vn
├── VCBS Research     → vcbs.com.vn
└── TCBS Research     → tcbs.com.vn

FOREX:
├── ForexFactory      → forexfactory.com
├── Investing.com     → investing.com
├── TradingView       → tradingview.com
├── DailyFX           → dailyfx.com
└── BabyPips          → babypips.com

CRYPTO:
├── CoinGecko         → coingecko.com
├── CoinMarketCap     → coinmarketcap.com
├── DefiLlama         → defillama.com
├── Messari           → messari.io
├── Glassnode         → glassnode.com (on-chain)
└── The Block         → theblock.co

TECH/AI:
├── Hacker News       → news.ycombinator.com
├── TechCrunch        → techcrunch.com
├── The Verge         → theverge.com
├── Arxiv             → arxiv.org (AI papers)
├── Hugging Face      → huggingface.co
└── GitHub Trending   → github.com/trending
```

### 5.3 — Knowledge Base (Kiến thức tái sử dụng)

```
📁 KNOWLEDGE BASE STRUCTURE:

knowledge-base/
├── tech/
│   ├── design-patterns/
│   ├── ai-agents/
│   ├── frameworks-comparison/
│   └── architecture-patterns/
├── finance/
│   ├── stock-vn/
│   │   ├── sector-analysis/
│   │   ├── stock-screener/
│   │   └── valuation-models/
│   ├── forex/
│   │   ├── smc-strategy/
│   │   ├── trading-hub-3/
│   │   └── market-analysis/
│   └── crypto/
│       ├── tokenomics/
│       ├── defi-protocols/
│       └── narratives/
├── daily-reports/
│   ├── tech-daily/
│   ├── finance-daily/
│   └── market-overview/
└── templates/
    ├── stock-analysis-template.md
    ├── crypto-analysis-template.md
    └── tech-review-template.md
```

---

## ═══════════════════════════════════════════
## 📅 LỊCH RESEARCH HÀNG NGÀY
## ═══════════════════════════════════════════

```
THỨ 2-6 (Hàng ngày):
├── 08:00 → Tech news roundup
├── 08:30 → CKVN market preview
├── 09:00 → Forex pre-market analysis
├── 11:30 → CKVN mid-day update
├── 14:00 → Crypto market update
├── 17:00 → CKVN market close review
├── 20:00 → Forex analysis (London/NY)
└── 22:00 → Daily summary + knowledge update

THỨ 7 (Weekly review):
├── CKVN weekly review
├── Forex weekly review
├── Crypto weekly review
├── Tech weekly roundup
└── Update knowledge base

CHỦ NHẬH:
├── Deep dive research topic
├── Update strategy if needed
└── Plan tuần tới
```

---

_Cập nhật: 27/03/2026_
_Research Plan v1.0_
