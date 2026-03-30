# 🎯 SMC STRATEGY — CHIẾN LƯỢC HOÀN CHỈNH
# Minh họa từng bước + Notes quan trọng

---

## ═══════════════════════════════════════════
## TỔNG QUAN QUY TRÌNH
## ═══════════════════════════════════════════

```
┌─────────────────────────────────────────────────┐
│              6 BƯỚC GIAO DỊCH SMC               │
│                                                  │
│  B1: Trend    → D1/H4 đang đi đâu?              │
│  B2: POI      → Đánh dấu vùng quan tâm           │
│  B3: Chờ      → Giá về POI chưa?                 │
│  B4: Confirm  → Quét SL + FVG + BOS nhỏ         │
│  B5: Entry    → Vào lệnh M5/M1                   │
│  B6: SL/TP    → Đặt stoploss và take profit      │
│                                                  │
│  ⚠️ BẤT KỲ BƯỚC NÀO KHÔNG ĐẠT → KHÔNG TRADE   │
└─────────────────────────────────────────────────┘
```

---

## ═══════════════════════════════════════════
## BƯỚC 1: XÁC ĐỊNH TREND (D1 → H4)
## ═══════════════════════════════════════════

### Cách làm:

```
Mở chart D1 → Nhìn 10-20 nến gần nhất:

UPTREND (BUY bias):
├── Đỉnh sau CAO HƠN đỉnh trước (HH)
├── Đáy sau CAO HƠN đáy trước (HL)
├── Mỗi lần pullback = tạo đáy mới cao hơn
└── MACD hoặc RSI cũng hỗ trợ (không bắt buộc)

DOWNTREND (SELL bias):
├── Đỉnh sau THẤP HƠN đỉnh trước (LH)
├── Đáy sau THẤP HƠN đáy trước (LL)
├── Mỗi lần pullback = tạo đỉnh mới thấp hơn
└── MACD hoặc RSI cũng hỗ trợ (không bắt buộc)

SIDEWAY:
├── Không có HH/HL rõ ràng
├── Giá đi ngang trong range
└── ❌ KHÔNG GIAO DỊCH — chờ breakout
```

### 📌 NOTES QUAN TRỌNG — BƯỚC 1:

```
⚠️ NOTE 1.1: Xác định trend trên D1, nhưng XÁC NHẬN trên H4
   → Nếu D1 UP nhưng H4 đang DOWN → chờ H4 đảo chiều theo D1
   → KHÔNG trade ngược trend D1

⚠️ NOTE 1.2: Trend mới bắt đầu = RISK CAO
   → Sau CHoCH, trend mới chưa vững
   → Chờ ít nhất 1-2 BOS confirm trước khi trade
   → CHoCH = "có thể đảo chiều", KHÔNG PHẢI "chắc chắn đảo chiều"

⚠️ NOTE 1.3: Trend yếu (choppy) = không trade
   → Nếu HH và HL cách nhau quá gần (< 20 pips trên H4)
   → Nếu nến có nhiều wick dài cả 2 đầu
   → Nếu BOS bị phá lại ngay sau đó (false BOS)
   → DỪNG — chờ trend rõ hơn

⚠️ NOTE 1.4: Ghi nhớ bias vào giấy/note
   → Viết: "D1: UP, H4: UP → BUY ONLY"
   → Dán trước mặt khi trade
   → Ngăn bản thân "lỡ" trade ngược trend
```

### 📊 Minh họa Bước 1:

```
D1 CHART:
                         HH₂
                        ╱╲
                       ╱  ╲
              HH₁     ╱    ╲
             ╱╲      ╱      ╲
            ╱  ╲    ╱        ╲
   HL₁     ╱    ╲  ╱          ╲
  ╱╲      ╱      ╲╱            ╲
 ╱  ╲    ╱       HL₂            
╱    ╲  ╱                        
     ╲╱                          
      HL₀                        

→ HH₁ < HH₂ (Higher High) ✅
→ HL₁ < HL₂ (Higher Low) ✅
→ HL₀ < HL₁ (Higher Low) ✅
= UPTREND confirmed trên D1
= CHỈ TÌM LỆNH BUY
```

---

## ═══════════════════════════════════════════
## BƯỚC 2: ĐÁNH DẤU POI (H1)
## ═══════════════════════════════════════════

### POI = Point of Interest = Vùng quan tâm

```
Mở H1 → Tìm các vùng sau:

CHO BUY SETUP (D1 UP):
├── 1. Bullish Order Block (OB)
│      → Nến giảm cuối cùng trước impulse tăng
│      → Nằm trong DISCOUNT zone (< 50% Fib)
│
├── 2. FVG bullish chưa bị lấp
│      → Khoảng trống tăng chưa được lấp đầy
│      → Nằm trong hoặc gần OB
│
├── 3. Equal Lows (SSL)
│      → Nơi đặt stop loss của buyer
│      → Đây là vùng sẽ bị quét TRƯỚC khi giá tăng
│
└── 4. IDM (Inducement)
       → Swing nhỏ tạo ra để dụ trader
       → Thường nằm TRƯỚC vùng OB thật


CHO SELL SETUP (D1 DOWN):
├── 1. Bearish Order Block (OB)
│      → Nến tăng cuối cùng trước impulse giảm
│      → Nằm trong PREMIUM zone (> 50% Fib)
│
├── 2. FVG bearish chưa bị lấp
│      → Khoảng trống giảm chưa được lấp đầy
│      → Nằm trong hoặc gần OB
│
├── 3. Equal Highs (BSL)
│      → Nơi đặt stop loss của seller
│      → Đây là vùng sẽ bị quét TRƯỚC khi giá giảm
│
└── 4. IDM (Inducement)
       → Swing nhỏ tạo ra để dụ trader
       → Thường nằm TRƯỚC vùng OB thật
```

### 📌 NOTES QUAN TRỌNG — BƯỚC 2:

```
⚠️ NOTE 2.1: OB phải nằm trong đúng zone
   → BUY: OB phải nằm trong DISCOUNT (dưới 50% Fib)
   → SELL: OB phải nằm trong PREMIUM (trên 50% Fib)
   → OB ở giữa (equilibrium) = KHÔNG dùng
   → VẼ FIB từ swing low lên swing high (hoặc ngược lại)
   
   DISCOUNT/PREMIUM MAP:
   ┌─────────────────────┐
   │  100% ──── PREMIUM  │ ← SELL zone (trên 50%)
   │                    │
   │   50% ──── EQUIL.  │ ← KHÔNG TRADE ở đây
   │                    │
   │   0% ───── DISCOUNT │ ← BUY zone (dưới 50%)
   └─────────────────────┘

⚠️ NOTE 2.2: OB chất lượng phải có displacement
   → Nến impulse SAU OB phải LỚN HƠN nến OB
   → Nếu impulse yếu (nến nhỏ) → OB yếu
   → Lý tưởng: body impulse ≥ 2x body OB

⚠️ NOTE 2.3: OB chưa mitigated = mạnh nhất
   → "Mitigated" = giá đã quay lại test OB trước đó
   → OB mới (chưa bị test) > OB cũ (đã test 1 lần)
   → OB đã test 2+ lần = yếu, không dùng

⚠️ NOTE 2.4: OB + FVG overlapping = setup mạnh nhất
   → Nếu OB và FVG nằm cùng 1 vùng → confluence cao
   → Đây là setup ƯU TIÊN SỐ 1
   
   Ví dụ:
   ┌───────────────┐
   │   FVG zone    │
   │  ┌─────────┐  │
   │  │ OB zone │  │  ← overlap = setup mạnh
   │  └─────────┘  │
   └───────────────┘

⚠️ NOTE 2.5: Đánh dấu IDM (Inducement)
   → IDM = swing nhỏ TRƯỚC khi giá đi đúng hướng
   → Mục đích: dụ trader vào lệnh SAI
   → Nếu có IDM TRƯỚC OB → setup chất lượng cao hơn
   
   Ví dụ IDM trong BUY setup:
                    ╱╲
                   ╱  ╲ ← IDM (swing nhỏ dụ SELL)
                  ╱    ╲
           ╱╲    ╱      ╲
          ╱  ╲  ╱        ╲
         ╱    ╲╱          ╲
        ╱     OB            ╲──── tăng thật
        
   → Giá tạo swing nhỏ xuống (IDM) để dụ seller
   → Rồi mới tăng thật từ OB
   → Khi thấy IDM → biết OB thật sắp xuất hiện

⚠️ NOTE 2.6: Không đánh dấu quá nhiều POI
   → Tối đa 2-3 vùng OB trên mỗi chart H1
   → Chỉ đánh dấu OB chất lượng nhất
   → Quá nhiều vùng = confused khi giá đến
```

---

## ═══════════════════════════════════════════
## BƯỚC 3: CHỜ GIÁ VỀ POI (H1/M15)
## ═══════════════════════════════════════════

```
SET ALERT tại vùng OB đã đánh dấu

BUY setup: Alert khi giá VỀ vùng OB
SELL setup: Alert khi giá VỀ vùng OB

KHÔNG LÀM GÌ CẢ — chỉ chờ

Khi alert reo:
├── Mở chart H1
├── Check: giá đã vào vùng OB chưa?
├── Nếu CHƯA → tiếp tục chờ
└── Nếu RỒI → sang Bước 4
```

### 📌 NOTES QUAN TRỌNG — BƯỚC 3:

```
⚠️ NOTE 3.1: KIÊN NHỊ — đây là bước khó nhất
   → Giá có thể mất 1-5 ngày mới về OB
   → KHÔNG "lỡ" rồi FOMO vào giữa chừng
   → "Không có setup = không có lệnh"
   
⚠️ NOTE 3.2: Nếu giá KHÔNG về OB mà đi luôn?
   → BỎ LỠ — OK, cơ hội khác sẽ đến
   → KHÔNG đuổi theo giá
   → Đánh dấu: "missed" và chuyển sang setup tiếp theo
   → Mỗi ngày có NHIỀU setup, không phải chỉ 1

⚠️ NOTE 3.3: Giá chỉ "chạm nhẹ" OB rồi bật luôn?
   → Nếu giá chạm OB nhưng KHÔNG có confirmation
   → KHÔNG vội vào — chờ quay lại test lần 2
   → Lần test đầu có thể là "fake touch"

⚠️ NOTE 3.4: Giá phá qua OB?
   → Nếu giá phá QUA OB rồi quay lại → OB đã mitigated
   → Setup vẫn có thể valid nhưng YẾU hơn
   → Ưu tiên OB chưa bị mitigated
```

---

## ═══════════════════════════════════════════
## BƯỚC 4: CONFIRMATION (M15 → M5)
## ═══════════════════════════════════════════

### 4 bước confirm BẮT BUỘC:

```
Khi giá đã vào vùng OB, drop xuống M15/M5:

□ CONFIRM 1: LIQUIDITY SWEEP
  → Giá quét SSL (cho BUY) hoặc BSL (cho SELL)
  → Wick dài phá đỉnh/đáy rồi rút lại
  → Nến rejection (pin bar) sau sweep

□ CONFIRM 2: FVG
  → Có FVG trong hoặc ngay cạnh vùng OB
  → FVG chưa bị lấp hoàn toàn
  → FVG rõ ràng (khoảng trống ≥ body nến)

□ CONFIRM 3: BOS NHỎ
  → Sau sweep, giá tạo BOS nhỏ trên M5
  → BOS cùng chiều với setup (BUY → BOS lên)
  → BOS rõ ràng, không phải spike

□ CONFIRM 4: REJECTION CANDLE
  → Có nến rejection tại vùng OB sau khi sweep
  → Pin bar / engulfing / hammer
  → Nến close mạnh (body lớn, wick nhỏ ở chiều ngược)


TẤT CẢ 4 CONFIRM CẦN CÓ:
→ 4/4 = SETUP MẠNH ✅
→ 3/4 = SETUP TRUNG BÌNH ⚠️ (giảm lot)
→ < 3/4 = KHÔNG TRADE ❌
```

### 📌 NOTES QUAN TRỌNG — BƯỚC 4:

```
⚠️ NOTE 4.1: Liquidity sweep PHẢI xảy ra TRƯỚC BOS
   → Thứ tự: Sweep → Rejection → BOS → Entry
   → KHÔNG BAO GIỜ entry TRƯỚC khi sweep
   
   ĐÚNG:
   Quét SSL → Nến reject → BOS lên → ENTRY ✅
   
   SAI:
   Vào lệnh luôn khi giá chạm OB (chưa quét) ❌
   Vào lệnh khi giá đang sweep (chưa reject) ❌
   Vào lệnh khi BOS chưa rõ ràng ❌

⚠️ NOTE 4.2: Sweep quality quan trọng
   → GOOD sweep: wick dài, close trong range
   → BAD sweep: nến close phá luôn qua (breakout)
   
   GOOD sweep:        BAD sweep:
       ╱│              ╱│
      ╱ │             ╱ │
     ╱  │            ╱  │
    ╱   │ ← close   ╱   │
   ╱    │  trong   ╱    │ ← close PHÁ LUÔN
  ╱     │  range  ╱     │    qua vùng
 ╱──────┘──────  ╱──────┘
   SSL            SSL
   
   → GOOD sweep → giá đảo chiều (setup valid)
   → BAD sweep → có thể breakout (setup invalid)

⚠️ NOTE 4.3: FVG không phải lúc nào cũng có
   → FVG là BONUS, không phải bắt buộc
   → Nhưng có FVG = setup mạnh hơn nhiều
   → Nếu không có FVG → cần 3/3 confirm khác
   → Nếu có FVG → chỉ cần 2/3 confirm khác

⚠️ NOTE 4.4: IDM (Inducement) ở bước này
   → Nếu trước sweep có 1 swing nhỏ (IDM) dụ trader
   → → Setup MẠNH hơn
   → IDM = "cái bẫy" mà smart money đặt ra
   
   Ví dụ BUY setup có IDM:
   
   M15 chart:
              ╱╲ ← IDM: swing lên dụ BUYers
             ╱  ╲    (người ta tưởng giá lên)
            ╱    ╲
           ╱      ╲
          ╱        ╲──── ← Equal Lows (SSL)
         ╱          ╲  ╱ ← SWEEP (quét SSL)
        ╱            ╲╱
       ╱             OB ← ENTRY ở đây
      ╱
   
   → Giá tạo swing lên (IDM) dụ buyer vào
   → Rồi quét xuống lấy SSL
   → Cuối cùng mới tăng thật từ OB

⚠️ NOTE 4.5: BOS nhỏ phải rõ ràng
   → "Nhỏ" = trên M5, không phải H1
   → Nhưng vẫn phải là BREAK STRUCTURE thật
   → Spike 1-2 pips qua đỉnh ≠ BOS
   → BOS = close nến PHÁ đỉnh/đáy với body rõ
   
   BOS valid:        BOS invalid:
    ╱╲               ╱╲
   ╱  ╲             ╱  ╲
  ╱    ╲── BOS     ╱    ╲──── spike (wick)
 ╱      ╲  (close ╱      ╲
╱        ╲  phá) ╱        ╲
          ╲            ╲──── close vẫn dưới
           ╲
```

---

## ═══════════════════════════════════════════
## BƯỚC 5: ENTRY (M5 → M1)
## ═══════════════════════════════════════════

### 2 Cách Entry:

```
CÁCH A — CONSERVATIVE (Khuyến nghị):
─────────────────────────────────────
Sau BOS nhỏ → chờ giá RETEST lại vùng BOS
Entry khi giá chạm BOS zone

         BOS
    ╱───╱│
   ╱   ╱ │
  ╱   ╱  │ ← ENTRY khi giá retest BOS
 ╱   ╱   │
╱   ╱    │
   ╱     │
  ╱
 

CÁCH B — AGGRESSIVE:
────────────────────
Vào lệnh ngay khi BOS hình thành
Không chờ retest

         BOS
    ╱───╱│ ← ENTRY ngay tại close nến BOS
   ╱   ╱ │
  ╱   ╱  │
 ╱   ╱   │
╱   ╱    │
   ╱     │
  ╱


SO SÁNH:
┌──────────┬─────────────┬──────────────┐
│          │ Conservative │ Aggressive   │
├──────────┼─────────────┼──────────────┤
│ R:R      │ Cao hơn      │ Thấp hơn     │
│ Win rate │ Cao hơn      │ Thấp hơn     │
│ Entry    │ Chờ retest   │ Ngay khi BOS │
│ Miss     │ Có thể miss  │ Ít miss      │
│ Phù hợp  │ Người mới    │ Có kinh nghiệm│
└──────────┴─────────────┴──────────────┘
```

### 📌 NOTES QUAN TRỌNG — BƯỚC 5:

```
⚠️ NOTE 5.1: Entry trong OB zone, không phải ngoài OB
   → Entry phải nằm TRONG vùng OB body
   → KHÔNG entry trên OB (cho BUY) hoặc dưới OB (cho SELL)
   → Nếu giá đã ra khỏi OB → LỠ, chờ setup khác

⚠️ NOTE 5.2: Nếu dùng limit order
   → Đặt limit tại 50% OB body (midpoint)
   → Có thể miss nếu giá không chạm exactly
   → Nhưng R:R tốt hơn
   
   OB zone:
   ┌─────────────────┐
   │                 │ ← 100% OB (không entry ở đây)
   │    ┌───────┐    │
   │    │ ENTRY │    │ ← 50% OB (limit order)
   │    └───────┘    │
   │                 │ ← 0% OB (không entry ở đây)
   └─────────────────┘

⚠️ NOTE 5.3: Nếu dùng market order
   → Vào ngay khi có rejection candle close
   → Nhanh hơn, ít miss hơn
   → Nhưng spread có thể cao hơn

⚠️ NOTE 5.4: KHÔNG vào lệnh khi
   → Giá đang trong nến sweep (chưa close)
   → Giá đang tạo spike (chưa confirm BOS)
   → Spread > 2x spread bình thường
   → Sắp có tin tức lớn trong 15 phút
   → Đã thua 2 lệnh liên tiếp trong ngày
```

---

## ═══════════════════════════════════════════
## BƯỚC 6: SL & TP
## ═══════════════════════════════════════════

### BUY Setup:

```
SL (Stop Loss):
├── Vị trí: Dưới đáy của liquidity sweep - 5 pips buffer
├── Tại sao: Nếu giá phá qua đáy sweep → setup sai
└── KHÔNG BAO GIỜ: đặt trong OB (quá gần, dễ bị quét)

TP (Take Profit):
├── TP1: Equal Highs gần nhất (BSL) → chốt 50%
├── TP2: Equal Highs xa hơn (BSL) → chốt 50%
└── Bonus: Nếu BSL xa → R:R có thể 1:3, 1:4, 1:5


MINH HỌA BUY SL/TP:

                    BSL₂ ← TP2 (chốt 50% còn lại)
                   ╱╲  ╱╲
                  ╱  ╲╱  ╲
                 ╱        ╲
         BSL₁ ← ╱          ╲
           ╱╲  ╱            ╲
          ╱  ╲╱              ╲
         ╱                    ╲
        ╱                      ╲
       ╱    TP1 (chốt 50%)     ╲
      ╱          ↑               ╲
     ╱      ┌────┘                ╲
    ╱       │                      ╲
   ╱     ENTRY                      ╲
  ╱         │                         ╲
 ╱          │                          ╲
╱           │                           ╲
    SL ─────┘  (dưới đáy sweep - 5 pips)
```

### SELL Setup:

```
SL (Stop Loss):
├── Vị trí: Trên đỉnh của liquidity sweep + 5 pips buffer
├── Tại sao: Nếu giá phá qua đỉnh sweep → setup sai
└── KHÔNG BAO GIỜ: đặt trong OB (quá gần, dễ bị quét)

TP (Take Profit):
├── TP1: Equal Lows gần nhất (SSL) → chốt 50%
├── TP2: Equal Lows xa hơn (SSL) → chốt 50%
└── Bonus: Nếu SSL xa → R:R có thể 1:3, 1:4, 1:5


MINH HỌA SELL SL/TP:

    SL ─────┐  (trên đỉnh sweep + 5 pips)
            │
       ENTRY├────┐
            │    │
             ╲   │
              ╲  │
               ╲ │
                ╲│
     BSL ←─── sweep
                 
          ╲
           ╲
            ╲──── SSL₁ ← TP1 (chốt 50%)
             ╲  ╱
              ╲╱
               ╲
                ╲──── SSL₂ ← TP2 (chốt 50% còn lại)
```

### 📌 NOTES QUAN TRỌNG — BƯỚC 6:

```
⚠️ NOTE 6.1: R:R phải ≥ 1:2 MỚI được trade
   → Tính R:R TRƯỚC khi vào lệnh
   → R:R = (TP - Entry) / (Entry - SL)
   → Nếu R:R < 1:2 → KHÔNG TRADE
   
   Ví dụ:
   Entry: 1.0850
   SL: 1.0820 (30 pips)
   TP1: 1.0910 (60 pips)
   → R:R = 60/30 = 1:2 ✅
   
   Nếu TP chỉ 1.0870 (20 pips):
   → R:R = 20/30 = 0.67 ❌ KHÔNG TRADE

⚠️ NOTE 6.2: Buffer 5 pips cho SL
   → Thêm 5 pips dưới đáy sweep (BUY) hoặc trên đỉnh sweep (SELL)
   → Ngăn bị quét "nhẹ" bởi spread/spike
   → KHÔNG thêm quá nhiều (10+ pips) → SL quá xa

⚠️ NOTE 6.3: Chia TP theo R:R
   → TP1 tại 1R (1:1 R:R) → chốt 50%, move SL về breakeven
   → TP2 tại 2R+ (1:2+ R:R) → chốt 50% còn lại
   
   Hoặc chia theo liquidity:
   → TP1 tại BSL/SSL gần nhất
   → TP2 tại BSL/SSL xa hơn

⚠️ NOTE 6.4: Move SL về BE (breakeven)
   → Khi giá đạt 1R (1x risk):
   → Move SL về Entry + 1-2 pips
   → Lệnh trở thành "free trade"
   → Nếu giá quay lại → không lỗ
   
⚠️ NOTE 6.5: KHÔNG move SL xa hơn
   → SL đã đặt = SL cuối cùng
   → KHÔNG "nới" SL vì "giá sắp quay lại"
   → Nếu SL bị hit = setup sai → chấp nhận thua
   → Thua 1 lệnh nhỏ > thua 1 lệnh lớn vì move SL

⚠️ NOTE 6.6: Tính lot size TRƯỚC khi vào lệnh
   → Risk = 1-2% vốn
   → Lot = Risk / (SL pips × Pip value)
   → KHÔNG "cảm tính" chọn lot size
   
   Bảng nhanh cho $10,000:
   ┌─────────┬───────────┬──────────┐
   │ SL pips │ Risk 1%   │ Risk 2%  │
   ├─────────┼───────────┼──────────┤
   │ 10 pips │ 1.00 lot  │ 2.00 lot │
   │ 20 pips │ 0.50 lot  │ 1.00 lot │
   │ 30 pips │ 0.33 lot  │ 0.67 lot │
   │ 50 pips │ 0.20 lot  │ 0.40 lot │
   └─────────┴───────────┴──────────┘
```

---

## ═══════════════════════════════════════════
## SETUP VÍ DỤ HOÀN CHỈNH — BUY
## ═══════════════════════════════════════════

```
SCENARIO: EUR/USD BUY

D1: UPTREND (HH + HL) ✅
H4: UPTREND (HH + HL) ✅
→ BUY ONLY


H1 CHART — ĐÁNH DẤU POI:
                                          
                  HH                      
                 ╱╲                       
                ╱  ╲                      
               ╱    ╲                     
              ╱      ╲──── Pullback       
             ╱        ╲    bắt đầu       
            ╱          ╲                  
           ╱            ╲                 
          ╱              ╲                
         ╱                ╲───────╮      
        ╱                  ╲      │      
       ╱                    ╲     │      
      ╱                      ╲────╯      
     ╱                      OB + FVG     
    ╱                       (Discount)   
   ╱                                      
  Fib 100%                                
                                          
  Fib 0% ← Discount zone (< 50%)         
                                          

→ OB nằm trong Discount ✅
→ Có FVG trong vùng OB ✅
→ Đánh dấu Equal Lows (SSL) gần OB
→ Đặt alert


M15 CHART — KHI GIÁ VỀ POI:
                                          
       ╱╲  ← Equal Highs (BSL)           
      ╱  ╲                               
     ╱    ╲──────╮                        
    ╱      ╲     │                        
   ╱        ╲    │ ← Equal Lows (SSL)     
  ╱          ╲───╯                        
 ╱           ╲  ╱ ← SWEEP (quét SSL)      
╱             ╲╱                          
              OB ← ENTRY zone            
                                          
→ Confirm 1: SSL bị quét ✅               
→ Confirm 2: FVG trong OB ✅              
→ Confirm 3: Chờ BOS M5                  
                                          

M5 CHART — BOS + ENTRY:
                                          
              BOS                         
    ─────────╱│                           
             ╱ │                          
            ╱  │ ← ENTRY tại retest BOS   
           ╱   │                          
          ╱    │                          
   ──────╱     │                          
        ╱      │                          
       ╱       │                          
      ╱                                    
                                          
→ Confirm 3: BOS rõ ràng ✅               
→ Confirm 4: Rejection candle ✅          
→ 4/4 confirm = SETUP MẠNH               
                                          

SET SL/TP:
                                          
     SL = dưới đáy sweep - 5 pips         
     TP1 = BSL gần nhất (50%)             
     TP2 = BSL xa hơn (50%)               
     R:R = 1:3 ✅                         
```

---

## ═══════════════════════════════════════════
## SETUP VÍ DỤ HOÀN CHỈNH — SELL
## ═══════════════════════════════════════════

```
SCENARIO: GBP/USD SELL

D1: DOWNTREND (LH + LL) ✅
H4: DOWNTREND (LH + LL) ✅
→ SELL ONLY


H1 CHART — ĐÁNH DẤU POI:
                                          
  Fib 100% ← Premium zone (> 50%)        
                                          
   ╲                                      
    ╲                      ╱              
     ╲────╮               ╱               
     ╲    │              ╱                
      ╲   │             ╱                 
       ╲──╯───╮        ╱                  
       OB+FVG │       ╱ ← Pullback       
       (Prem) │      ╱                    
              ╲     ╱                     
               ╲   ╱                      
                ╲ ╱                       
                 ╲                        
                 LL                       
                                          

→ OB nằm trong Premium ✅
→ Có FVG trong vùng OB ✅
→ Đánh dấu Equal Highs (BSL) gần OB


M15 CHART — KGI GIÁ VỀ POI:
                                          
              BSL ← Equal Highs           
             ╱╲  ╱╲                       
            ╱  ╲╱  ╲                      
           ╱        ╲───╮                 
          ╱          ╲  │ ← Equal Highs   
         ╱            ╲─╯                 
        ╱          ╱╲                      
       ╱          ╱  ╲ ← SWEEP (quét BSL) 
      ╱          ╱    ╲                    
     ──────────╱      ╲                    
               OB ← ENTRY zone            
                                          
→ Confirm 1: BSL bị quét ✅               
→ Confirm 2: FVG trong OB ✅              
→ Confirm 3: Chờ BOS M5                  


M5 CHART — BOS + ENTRY:
                                          
    SL = trên đỉnh sweep + 5 pips         
    TP1 = SSL gần nhất (50%)              
    TP2 = SSL xa hơn (50%)                
    R:R = 1:2.5 ✅                        
```

---

## ═══════════════════════════════════════════
## KHI NÀO CẦN IDM (INDUCEMENT)?
## ═══════════════════════════════════════════

```
IDM = Swing nhỏ được tạo ra để DỤ trader vào lệnh SAI

KHI NÀO XUẤT HIỆN IDM:
→ Thường xảy ra TRƯỚC liquidity sweep
→ Tạo 1 swing nhỏ giả để dụ trader

VÍ DỤ IDM TRONG BUY SETUP:
                                          
     ╱╲ ← IDM: swing lên dụ BUYers        
    ╱  ╲   (tưởng giá tiếp tục tăng)      
   ╱    ╲                                 
  ╱      ╲                                
 ╱        ╲──── SSL (Equal Lows)          
╱          ╲  ╱ ← SWEEP thật              
            ╲╱                            
            OB ← GIÁ TĂNG THẬT TỪ ĐÂY    
                                          

→ Giá tạo swing lên (IDM) dụ buyer vào
→ Buyer đặt SL dưới swing
→ Giá quét xuống lấy SL của buyer
→ Rồi mới tăng thật từ OB

KHI THẤY IDM:
✅ Setup MẠNH hơn (smart money đã dụ trader)
✅ Entry chính xác hơn (biết sweep sắp xảy ra)
✅ Confidence cao hơn

KHÔNG CÓ IDM:
⚠️ Setup vẫn có thể valid
⚠️ Nhưng less "smart money footprint"
⚠️ Vẫn trade nếu 4/4 confirm
```

---

## ═══════════════════════════════════════════
## CHECKLIST CUỐI CÙNG — TRƯỚC KHI CLICK BUY/SELL
## ═══════════════════════════════════════════

```
TICK TẤT CẢ MỚI ĐƯỢC VÀO LỆNH:

BƯỚC 1 — TREND:
□ D1 trend rõ ràng?
□ H4 cùng chiều D1?
□ Không sideway / choppy?

BƯỚC 2 — POI:
□ OB nằm trong Discount/Premium?
□ OB chưa mitigated?
□ Có FVG trong vùng OB?
□ OB có displacement (impulse mạnh)?

BƯỚC 3 — CHỜ:
□ Giá đã về vùng OB?
□ Đã chờ đủ (không FOMO)?

BƯỚC 4 — CONFIRM:
□ Liquidity sweep đã xảy ra?
□ Sweep quality tốt (wick, không breakout)?
□ Có BOS nhỏ sau sweep?
□ Có rejection candle?

BƯỚC 5 — ENTRY:
□ Entry trong OB zone?
□ Chờ retest BOS (conservative)?
□ Spread bình thường?

BƯỚC 6 — SL/TP:
□ R:R ≥ 1:2?
□ SL dưới/ trên sweep + buffer?
□ Đã tính lot size?
□ Risk ≤ 2% vốn?

TÂM LÝ:
□ Không revenge trade?
□ Không quá 3 lệnh/ngày?
□ Không có tin tức lớn 15 phút tới?
□ Cảm thấy bình tĩnh?


→ TẤT CẢ TICK ✅ = VÀO LỆNH
→ 1 CÁI KHÔNG TICK ❌ = KHÔNG VÀO
```

---

## ═══════════════════════════════════════════
## TÓM TẮT NHANH — 1 TRANG
## ═══════════════════════════════════════════

```
┌───────────────────────────────────────────────────────┐
│  B1: D1+H4 trend?        HH+HL=BUY  LH+LL=SELL      │
│  B2: OB trong Dis/Pre?   Có FVG?    Có IDM?          │
│  B3: Giá về OB chưa?     Chờ — KHÔNG FOMO           │
│  B4: Quét SL?  BOS nhỏ?  Reject?    → 4/4 confirm   │
│  B5: Entry trong OB      Retest BOS (conservative)   │
│  B6: R:R ≥ 1:2           SL cách sweep 5 pips        │
│                            Risk ≤ 2% / lệnh           │
│                                                       │
│  KHÔNG CÓ SETUP = KHÔNG CÓ LỆNH                      │
│  CHẤT LƯỢNG > SỐ LƯỢNG                               │
└───────────────────────────────────────────────────────┘
```

---

_Cập nhật: 27/03/2026_
_Nguồn: tổng hợp SMC + kinh nghiệm thực chiến_
