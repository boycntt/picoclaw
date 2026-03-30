# ⚡ SMC DAYTRADING METHOD — FULL GUIDE
# Phương pháp giao dịch trong ngày với SMC
# Include: Images, Entry Rules, Session Timing

---

## ═══════════════════════════════════════════
## 🕐 THỜI GIAN GIAO DỊCH (QUAN TRỌNG NHẤT)
## ═══════════════════════════════════════════

```
┌──────────────────────────────────────────────────────┐
│              3 PHIÊN GIAO DỊCH CHÍNH                 │
├──────────────┬──────────────┬────────────────────────┤
│ ASIAN        │ 00:00-09:00  │ Range, ít momentum     │
│ (Tokyo)      │ UTC          │ → CHỈ range trade      │
├──────────────┼──────────────┼────────────────────────┤
│ LONDON       │ 07:00-16:00  │ Volume cao, volatile   │
│              │ UTC          │ → ✅ TỐT NHẤT          │
├──────────────┼──────────────┼────────────────────────┤
│ NEW YORK     │ 13:00-22:00  │ Peak activity          │
│              │ UTC          │ → ✅ TỐT NHẤT          │
├──────────────┼──────────────┼────────────────────────┤
│ LONDON+NY    │ 13:00-16:00  │ Overlap = VOLATILE MAX │
│ OVERLAP      │ UTC          │ → 🔥 CƠ HỘI CAO NHẤT  │
└──────────────┴──────────────┴────────────────────────┘

DAYTRADING = CHỈ TRADE TRONG LONDON + NY
→ Bắt đầu: 08:00 UTC
→ Kết thúc: 16:00 UTC
→ Golden hour: 13:00-15:00 UTC (London+NY overlap)
```

### 📌 Session Notes:

```
⚠️ ASIAN SESSION (00:00-09:00 UTC):
   → Thị trường đi ngang (range)
   → Đánh dấu HIGH/LOW của Asian session
   → Breakout khỏi Asian range = London/NY entry
   → KHÔNG scalp trong Asian (spread cao, liquidity thấp)

⚠️ LONDON OPEN (07:00-09:00 UTC):
   → "London Kill Zone" — 2 giờ đầu quan trọng nhất
   → Thường tạo DIRECTION cho cả ngày
   → Nếu giá phá Asian range → trend London/NY
   → Nếu giá reject Asian range → reversal

⚠️ NY OPEN (13:00-15:00 UTC):
   → "NY Kill Zone" — overlap với London
   → Volume MAXIMUM, spread thấp nhất
   → Setup tốt nhất xuất hiện ở đây
   → Nếu London đã trend → NY tiếp tục
   → Nếu London range → NY breakout

⚠️ KHÔNG TRADE:
   ❌ Friday sau 16:00 UTC (thanh khoản giảm)
   ❌ Monday trước 08:00 UTC (chưa có direction)
   ❌ Trước tin High Impact 30 phút
   ❌ Sau tin High Impact 15 phút (volatility spike)
```

---

## ═══════════════════════════════════════════
## 📊 TIMEFRAME CHO DAYTRADING
## ═══════════════════════════════════════════

```
┌────────────────────────────────────────────────────┐
│              TIMEFRAME MAP DAYTRADING               │
├────────────┬───────────────────────────────────────┤
│ H4         │ TREND direction (chỉ xem, không entry)│
│ H1         │ POI: OB, FVG, Liquidity zones         │
│ M15        │ Confirmation: Sweep, BOS, Reject      │
│ M5         │ Entry: Precision entry                 │
│ M1         │ Fine-tune: Chỉ khi cần thiết           │
└────────────┴───────────────────────────────────────┘

QUY TẮC:
→ Xác định trend: H4 (KHÔNG dùng D1 cho daytrading)
→ Tìm OB/POI: H1
→ Chờ confirm: M15
→ Entry: M5
→ KHÔNG dùng D1 cho daytrading (quá lớn)
→ KHÔNG dùng M1 cho confirm (quá nhỏ, nhiều noise)
```

### 🖼️ Market Structure — Ảnh tham khảo:

```
Ảnh: 07-bos-break-of-structure.png
→ Giải thích BOS (Break of Structure)
→ Cách xác nhận trend tiếp tục trên H4

Ảnh: 08-choch-change-of-character.png
→ Giải thích CHoCH (Change of Character)
→ Cách phát hiện đảo chiều trend

Ảnh: 12-trend-structure.png
→ Uptrend / Downtrend / Sideway
→ Xác định HH, HL, LH, LL
```

Tham khảo các ảnh đã tải tại: `smc-images/`

![BOS](smc-images/07-bos-break-of-structure.png)

---

## ═══════════════════════════════════════════
## 🔄 2 PHƯƠNG PHÁP DAYTRADING
## ═══════════════════════════════════════════

### METHOD 1: "KILL ZONE REVERSAL" (London/NY Open)

```
Ý tưởng: Giá quét thanh khoản tại session open → đảo chiều

TIMELINE:
─────────────────────────────────────────────────────
Asian range │  London Kill Zone  │   NY Kill Zone
00:00-09:00 │    07:00-09:00     │   13:00-15:00
─────────────────────────────────────────────────────
  [HIGH]────┤                    │
            │    ╱╲ ← quét HIGH  │
            │   ╱  ╲             │
            │  ╱    ╲            │
            │ ╱      ╲───╮       │
            │╱            │      │
            │             │ SELL │
            │      [LOW]──┤      │
            │             ╲  ╱   │
            │              ╲╱    │ ← quét LOW
            │              ╱     │
            │             ╱      │
            │            ╱ BUY   │
─────────────────────────────────────────────────────

SETUP:
1. Asian session tạo range (HIGH và LOW)
2. London open: giá phá HIGH hoặc LOW
3. Wick dài + close trong range = SWEEP
4. Entry theo chiều đảo ngược
5. Target: chiều đối diện của range
```

### METHOD 2: "TREND CONTINUATION" (Trong session)

```
Ý tưởng: Theo trend H4, entry tại OB pullback

TIMELINE:
─────────────────────────────────────────────────────
H4 trend UP confirmed
─────────────────────────────────────────────────────
                              HH
                             ╱╲
                            ╱  ╲
                   ╱╲      ╱    ╲
                  ╱  ╲    ╱      ╲
           ╱╲    ╱    ╲  ╱        ╲
          ╱  ╲  ╱      ╲╱          ╲
         ╱    ╲╱       OB ← ENTRY   ╲
        ╱     HL                      ╲
       ╱
─────────────────────────────────────────────────────

SETUP:
1. H4 xác định trend UP
2. H1 tìm OB trong pullback
3. M15 chờ sweep + BOS
4. M5 entry tại OB
5. Target: HH tiếp theo
```

![Order Block](smc-images/10-order-block.png)

---

## ═══════════════════════════════════════════
## 📋 METHOD 1: KILL ZONE REVERSAL — CHI TIẾT
## ═══════════════════════════════════════════

### BƯỚC 1: Đánh dấu Asian Range (Trước 08:00 UTC)

```
Mở chart H1 → Xác định HIGH và LOW của Asian session:

Asian session (00:00-09:00 UTC):
┌──────────────────────────────────────┐
│              HIGH = 1.0890            │
│         ┌────────────────┐            │
│         │ Asian range    │            │
│         │ (sideway)      │            │
│         └────────────────┘            │
│              LOW = 1.0860             │
└──────────────────────────────────────┘

Vẽ 2 đường ngang: Asian HIGH và Asian LOW
→ Đây là vùng SELLERS và BUYERS tập trung SL
```

### BƯỚC 2: Chờ London Open quét Asian Range

```
08:00 UTC — London open:
→ Giá sẽ PHÁ hoặc HIGH hoặc LOW của Asian

SCENARIO A: Quét HIGH (SELL setup)
                            
     ╱╲ ← Wick phá HIGH 1.0890
    ╱  ╲
   ╱    ╲──── Close lại TRONG range
  ╱      ╲    (1.0885)
 ╱        ╲
╱──────────╲──────────── Asian HIGH 1.0890
──────────────────────── Asian range
──────────────────────── Asian LOW 1.0860

→ Wick phá HIGH nhưng close TRONG range = SWEEP ✅
→ Đây là liquidity grab — lấy stop loss của seller
→ Setup: SELL


SCENARIO B: Quét LOW (BUY setup)

──────────────────────── Asian HIGH 1.0890
──────────────────────── Asian range
──────────────────────── Asian LOW 1.0860
╲        ╱────────────
 ╲      ╱    Close lại TRONG range
  ╲    ╱     (1.0865)
   ╲  ╱
    ╲╱ ← Wick phá LOW 1.0860

→ Wick phá LOW nhưng close TRONG range = SWEEP ✅
→ Đây là liquidity grab — lấy stop loss của buyer
→ Setup: BUY
```

### BƯỚC 3: Confirm trên M15

```
Sau sweep, drop xuống M15:

□ Confirm 1: Sweep quality
  → Wick dài (≥ 2x body nến)
  → Close TRONG range (không close phá)
  → Nến rejection (pin bar/hammer)

□ Confirm 2: BOS nhỏ
  → Sau rejection, giá tạo BOS
  → SELL: BOS phá đáy swing gần nhất
  → BUY: BOS phá đỉnh swing gần nhất

□ Confirm 3: FVG (bonus)
  → Nếu có FVG → setup mạnh hơn
  → Không có FVG → vẫn OK

3/3 = SETUP MẠNH ✅
2/3 = SETUP OK ⚠️ (giảm lot)
<2 = KHÔNG TRADE ❌
```

### BƯỚC 4: Entry trên M5

```
Sau BOS trên M15 → Drop xuống M5:

SELL ENTRY:
─────────────────────────────────────
     ╱╲
    ╱  ╲ ← BOS phá đáy (M15)
   ╱    ╲
  ╱      ╲
 ╱        ╲────────╮
╱                  │
                  ENTRY ← Retest BOS trên M5
                   │
                   SL ← trên đỉnh sweep


BUY ENTRY:
─────────────────────────────────────
                   │
                  ENTRY ← Retest BOS trên M5
╱                  │
 ╲                ╱╯
  ╲              ╱
   ╲            ╱
    ╲          ╱
     ╲────────╱ ← BOS phá đỉnh (M15)
              │
              SL ← dưới đáy sweep
```

### BƯỚC 5: SL & TP

```
SELL (Kill Zone):
├── SL: Trên đỉnh Asian HIGH + 5 pips
├── TP1: Asian LOW (50% chốt)
├── TP2: 1-2x Asian range size (50% còn lại)
└── R:R thường 1:2 → 1:4

BUY (Kill Zone):
├── SL: Dưới đáy Asian LOW - 5 pips
├── TP1: Asian HIGH (50% chốt)
├── TP2: 1-2x Asian range size (50% còn lại)
└── R:R thường 1:2 → 1:4

Ví dụ Asian range = 30 pips:
→ SL = 30 + 5 = 35 pips
→ TP1 = 30 pips (R:R ~1:1) → breakeven
→ TP2 = 60 pips (R:R ~1:2) → chốt 50%
→ Overall R:R ≈ 1:1.5 → 1:3
```

![Liquidity Sweep](smc-images/13-liquidity-sweep.png)

---

## ═══════════════════════════════════════════
## 📋 METHOD 2: TREND CONTINUATION — CHI TIẾT
## ═══════════════════════════════════════════

### BƯỚC 1: Xác định Trend H4 (Trước phiên)

```
Mở chart H4 → Xác định trend:

UPTREND (H4):
→ HH + HL rõ ràng
→ MỖI pullback tạo HL mới
→ CHỈ TÌM BUY

DOWNTREND (H4):
→ LH + LL rõ ràng
→ MỖI pullback tạo LH mới
→ CHỈ TÌM SELL

KHÔNG CÓ TREND RÕ RÀNG:
→ KHÔNG TRADE method này
→ Chuyển sang Method 1 (Kill Zone) hoặc nghỉ
```

### BƯỚC 2: Tìm OB trên H1 (Khi giá pullback)

```
Khi giá pullback trong trend H4:

BUY setup (H4 UP):
→ Vẽ Fib từ swing low lên swing high
→ Tìm BULLISH OB trong DISCOUNT (< 50%)
→ OB phải có displacement (impulse mạnh)
→ OB + FVG overlap = tốt nhất

SELL setup (H4 DOWN):
→ Vẽ Fib từ swing high xuống swing low
→ Tìm BEARISH OB trong PREMIUM (> 50%)
→ OB phải có displacement (impulse mạnh)
→ OB + FVG overlap = tốt nhất


MINH HỌA BUY SETUP:
                                        
                    HH₂                 
                   ╱╲                   
                  ╱  ╲                  
         HH₁    ╱    ╲                 
        ╱╲     ╱      ╲                
       ╱  ╲   ╱        ╲──── Pullback  
      ╱    ╲ ╱          ╲              
     ╱      ╲╱            ╲            
    ╱      HL₂             ╲────╮      
   ╱                        OB   │     
  ╱                       +FVG   │     
 ╱                        ───────╯     
╱                                     
Fib 0% ← Discount                     
Fib 50%                               
Fib 100%                              
```

### BƯỚC 3: Chờ giá về OB + Confirm (M15)

```
Khi giá về OB → Drop M15:

□ 1. Liquidity sweep đã xảy ra?
   → BUY: quét SSL (equal lows)
   → SELL: quét BSL (equal highs)

□ 2. FVG trong/near OB?
   → Có = bonus point
   → Không = cần confirm khác mạnh hơn

□ 3. BOS nhỏ?
   → BUY: BOS lên sau sweep
   → SELL: BOS xuống sau sweep

□ 4. Rejection candle?
   → Pin bar / hammer / engulfing
   → Close mạnh, body lớn


MINH HỌA M15 — BUY:

    ╱╲ ← Equal Highs (BSL)
   ╱  ╲
  ╱    ╲────╮
 ╱      ╲   │ ← Equal Lows (SSL)
╱        ╲──╯
          ╲  ╱ ← SWEEP (quét SSL)
           ╲╱
           OB ← Vùng chờ BOS
            │
            │ ← BOS lên từ OB
           ╱│
          ╱ │
```

![FVG](smc-images/09-fair-value-gap.png)

### BƯỚC 4: Entry M5

```
Cùng cách như Method 1:
→ Conservative: Retest BOS trên M5
→ Aggressive: Ngay khi BOS close


MINH HỌA M5 — BUY ENTRY:

              BOS
    ─────────╱│
             ╱ │
            ╱  │ ← ENTRY tại retest
           ╱   │
          ╱    │
   ──────╱     │
        ╱
       ╱
      SL ← dưới đáy sweep
```

### BƯỚC 5: SL & TP

```
BUY (Trend continuation):
├── SL: Dưới đáy sweep - 5 pips
├── TP1: Swing high gần nhất (50% chốt)
├── TP2: HH tiếp theo trên H4 (50% còn lại)
└── R:R thường 1:2 → 1:5

SELL (Trend continuation):
├── SL: Trên đỉnh sweep + 5 pips
├── TP1: Swing low gần nhất (50% chốt)
├── TP2: LL tiếp theo trên H4 (50% còn lại)
└── R:R thường 1:2 → 1:5
```

![Premium Discount](smc-images/11-premium-discount.png)

---

## ═══════════════════════════════════════════
## ⚡ ASIAN RANGE BREAKOUT — BONUS METHOD
## ═══════════════════════════════════════════

```
Ý tưởng: Asian session tạo range → London phá → tiếp tục

TIMELINE:
─────────────────────────────────────────────────────
Asian range │  London session
00:00-09:00 │    07:00+
─────────────────────────────────────────────────────
            │     ╱
            │    ╱
            │   ╱ ← BREAKOUT (close phá HIGH)
  HIGH ─────┤──╱─────────
  [range]   │ ╱
  LOW ──────┤╱
            ╲
             ╲──── Retest HIGH (nếu có)
                  → BUY ENTRY ở đây
─────────────────────────────────────────────────────

SETUP:
1. Asian session range rõ ràng (ít nhất 20 pips)
2. London open: nến body lớn phá HIGH hoặc LOW
3. Close PHÁ range (không phải wick)
4. Nếu có retest về HIGH/LOW → entry tại đó
5. Nếu không có retest → entry ngay khi close phá
6. SL: trong Asian range
7. TP: 1-2x Asian range size

⚠️ NOTE: Breakout phải có BODY lớn
   → Body ≥ 70% total range của nến
   → KHÔNG trade breakout chỉ có wick
```

![OTE](smc-images/14-optimal-trade-entry.png)

---

## ═══════════════════════════════════════════
## 📊 TỔNG HỢP ẢNH THAM KHẢO
## ═══════════════════════════════════════════

Tất cả ảnh SMC đã tải về — dùng để tham khảo khi học:

| # | Ảnh | Nội dung | Dùng cho bước nào |
|---|-----|----------|-------------------|
| 1 | `07-bos-break-of-structure.png` | BOS — Break of Structure | Bước 1 (trend), Bước 3 (confirm) |
| 2 | `08-choch-change-of-character.png` | CHoCH — Change of Character | Bước 1 (đảo chiều) |
| 3 | `09-fair-value-gap.png` | FVG — Fair Value Gap | Bước 2 (POI), Bước 3 (confirm) |
| 4 | `10-order-block.png` | Order Block bullish/bearish | Bước 2 (tìm OB) |
| 5 | `11-premium-discount.png` | Premium & Discount zones | Bước 2 (OB phải trong zone) |
| 6 | `12-trend-structure.png` | Uptrend / Downtrend | Bước 1 (xác định trend) |
| 7 | `13-liquidity-sweep.png` | Liquidity Sweep | Bước 3 (confirm sweep) |
| 8 | `14-optimal-trade-entry.png` | OTE — Optimal Trade Entry | Bước 4 (entry point) |
| 9 | `15-internal-external-levels.png` | Internal/External levels | Bước 2 (đánh dấu levels) |
| 10 | `17-mql5-bos.png` | BOS chart example | Tham khảo thực tế |
| 11 | `18-mql5-fvg.png` | FVG chart example | Tham khảo thực tế |
| 12 | `19-mql5-ob.png` | OB chart example | Tham khảo thực tế |

Ảnh nằm tại: `forex-manager/smc-images/`

---

## ═══════════════════════════════════════════
## ⏰ LỊCH TRÌNH DAYTRADING HÀNG NGÀY
## ═══════════════════════════════════════════

```
06:30 UTC — CHUẨN BỊ
├── Mở chart H4 → xác định trend
├── Vẽ Asian HIGH/LOW (nếu Asian đã kết thúc)
├── Check calendar kinh tế (tin 08:00-16:00 UTC)
├── Đánh dấu OB trên H1 (nếu có pullback)
└── Ghi: "Hôm nay bias: BUY/SELL/NEUTRAL"

07:30 UTC — CHỜ LONDON KILL ZONE
├── Đặt alert tại Asian HIGH và LOW
├── KHÔNG vào lệnh trước 08:00 UTC
└── Quan sát: giá đang phá hay reject Asian range?

08:00-09:00 UTC — LONDON KILL ZONE
├── Nếu quét Asian range → setup Method 1
├── Nếu theo trend H4 → setup Method 2
├── Drop M15 → confirm 3/3
├── Drop M5 → entry
└── Set SL/TP ngay

09:00-12:00 UTC — LONDON SESSION
├── Theo dõi lệnh đã vào
├── Nếu chưa có lệnh → chờ pullback về OB
├── Move SL về BE khi đạt 1R
├── KHÔNG vào lệnh mới sau 11:00 UTC
│   (trừ khi setup cực đẹp)
└── Nếu đạt TP → done cho session London

12:00-13:00 UTC — NEUTRAL ZONE
├── London-NY gap
├── Thanh khoản thấp
├── KHÔNG vào lệnh
└── Review: London session P&L

13:00-15:00 UTC — NY KILL ZONE
├── Tương tự London Kill Zone
├── Nếu London đã trend → NY tiếp tục
├── Nếu London range → NY breakout
├── Setup Method 1 hoặc 2
└── Lệnh cuối: trước 15:00 UTC

15:00-16:00 UTC — MANAGEMENT
├── KHÔNG vào lệnh mới
├── Theo dõi lệnh đang chạy
├── Chốt TP nếu đã đạt
└── Nếu chưa đạt → để qua NY (risk cao hơn)

16:00 UTC — KẾT THÚC
├── Chốt tất cả lệnh (nếu daytrading thuần)
├── Hoặc move SL về BE (nếu swing trade)
├── Ghi nhật ký
└── Tính P&L ngày


⚠️ TỐI ĐA 3 LỆNH/NGÀY
⚠️ 2 LỆNH THUA LIÊN TIẾP → DỪNG NGÀY
⚠️ ĐẠT +2% → DỪNG NGÀY
```

---

## ═══════════════════════════════════════════
## 🎯 PAIRS KHUYẾN NGHỊ CHO DAYTRADING
## ═══════════════════════════════════════════

```
PRIORITY 1 (Liquidity cao, spread thấp):
├── EUR/USD — Spread ~0.1-0.3 pips
├── GBP/USD — Spread ~0.3-0.5 pips
├── USD/JPY — Spread ~0.2-0.4 pips
└── XAU/USD — Spread ~0.20-0.30 (gold)

PRIORITY 2 (OK nhưng spread cao hơn):
├── AUD/USD — Spread ~0.3-0.6 pips
├── USD/CAD — Spread ~0.3-0.5 pips
└── EUR/GBP — Spread ~0.5-1.0 pips

KHÔNG KHUYẾN NGHỊ (spread quá cao):
❌ Exotic pairs (USD/TRY, EUR/ZAR...)
❌ Crosses ít giao dịch
❌ Khi spread > 2x bình thường
```

---

## ═══════════════════════════════════════════
## ✅ CHECKLIST DAYTRADING HÀNG NGÀY
## ═══════════════════════════════════════════

```
TRƯỚC PHIÊN:
□ H4 trend? (UP/DOWN/NEUTRAL)
□ Asian range? (HIGH/LOW)
□ Tin tức quan trọng? (time + impact)
□ Có OB trên H1 không?
□ Bias hôm nay: BUY/SELL?

TRƯỚC MỖI LỆNH:
□ Method nào? (Kill Zone / Trend Cont. / Breakout)
□ OB trong Discount/Premium?
□ Sweep đã xảy ra?
□ BOS rõ ràng?
□ FVG (bonus)?
□ R:R ≥ 1:2?
□ Risk ≤ 2%?

SAU MỖI LỆNH:
□ Ghi nhật ký (screenshot + note)
□ P&L lệnh?
□ Đúng plan?
□ Học được gì?

CUỐI NGÀY:
□ Tổng P&L: $___
□ Số lệnh: ___W / ___L
□ Win rate: ___%
□ Có break rule không?
□ Ngày mai cần chú ý gì?
```

---

_Cập nhật: 27/03/2026_
_Daytrading SMC Method v1.0_
