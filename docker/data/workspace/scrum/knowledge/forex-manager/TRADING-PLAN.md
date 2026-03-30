# 📋 KẾ HOẠCH GIAO DỊCH - SMC HIGH PROBABILITY

## ═══════════════════════════════════════════
## 🎯 MỤC TIÊU
## ═══════════════════════════════════════════

- Win Rate mục tiêu: 60-70%
- Risk:Reward tối thiểu: 1:2 (tốt nhất 1:3)
- Risk mỗi lệnh: 1-2% vốn
- Max drawdown: 10% (dừng giao dịch khi chạm)
- Số lệnh tối đa/ngày: 3
- Số lệnh tối đa/tuần: 10

---

## ═══════════════════════════════════════════
## 📊 CHỌN THỜI ĐIỂM GIAO DỊCH (QUAN TRỌNG)
## ═══════════════════════════════════════════

### Phiên giao dịch tốt nhất:

| Phiên | Giờ UTC | Đặc điểm | Khuyến nghị |
|-------|---------|-----------|-------------|
| London | 08:00 - 12:00 | Volume cao, volatile | ✅ TỐT NHẤT |
| NY Open | 13:00 - 16:00 | London + NY overlap | ✅ TỐT NHẤT |
| Asian | 00:00 - 07:00 | Range, ít momentum | ⚠️ Chỉ range trade |
| NY Close | 20:00 - 22:00 | Thanh khoản thấp | ❌ TRÁNH |

### QUY TẮC: CHỈ GIAO DỊCH KHI:
- ✅ Đang trong phiên London hoặc NY Open
- ✅ Có tin tức kinh tế lớn sắp ra (hoặc đã ra xong 30 phút)
- ✅ Spread bình thường (không giãn bất thường)

### TRÁNH GIAO DỊCH KHI:
- ❌ Sắp có tin High Impact (NFP, FOMC, CPI) trong 30 phút
- ❌ Cuối tuần (Friday sau 16:00 UTC)
- ❌ Đầu tuần (Monday trước 08:00 UTC)
- ❌ Spread > 2x spread bình thường
- ❌ Đang thua liên tiếp 2 lệnh (nghỉ)

---

## ═══════════════════════════════════════════
## 🔍 QUY TRÌNH TÌM SETUP (5 BƯỚC)
## ═══════════════════════════════════════════

### BƯỚC 1: Xác định Trend (D1 → H4)
```
Check D1:
├── Đang tạo Higher Highs + Higher Lows? → UP TREND
├── Đang tạo Lower Highs + Lower Lows? → DOWN TREND  
└── Sideway / choppy? → KHÔNG GIAO DỊCH

Check H4:
├── Cùng chiều D1? → XÁC NHẬN ✅
├── Ngược chiều D1? → Chờ H4 về lại trend D1
└── Sideway? → Chờ breakout
```

### BƯỚC 2: Tìm vùng Entry (H1)
```
Nếu UP TREND (D1+H4):
├── Tìm Bullish Order Block trong vùng Discount (< 50% Fib)
├── Tìm FVG lấp đầy trong vùng đó
├── Chờ giá pullback về vùng OB
└── Đánh dấu vùng BSL (target)

Nếu DOWN TREND (D1+H4):
├── Tìm Bearish Order Block trong vùng Premium (> 50% Fib)
├── Tìm FVG lấp đầy trong vùng đó
├── Chờ giá pullback về vùng OB
└── Đánh dấu vùng SSL (target)
```

### BƯỚC 3: Chờ Confirmation (M15)
```
Confirmation cần có TẤT CẢ:
□ 1. Giá đã vào vùng OB
□ 2. Có FVG trong vùng OB  
□ 3. Giá quét thanh khoản (stop hunt)
□ 4. Xuất hiện BOS nhỏ cùng chiều setup
□ 5. Có rejection candle (pin bar, engulfing)

KHÔNG CÓ ĐỦ 5 ĐIỀU KIỆN → KHÔNG VÀO LỆNH
```

### BƯỚC 4: Entry (M5)
```
Entry tại một trong hai cách:

Cách A - Aggressive (lợi nhuận cao hơn):
└── Vào lệnh ngay khi giá chạm OB + có FVG

Cách B - Conservative (an toàn hơn):  
└── Chờ BOS nhỏ trên M5 → Entry khi retest BOS

LUÔN DÙNG CÁCH B (Conservative) NẾU MỚI BẮT ĐẦU
```

### BƯỚC 5: Set SL & TP
```
BUY setup:
├── SL: Dưới đáy gần nhất (swing low) - 5-10 pips buffer
├── TP1: Vùng BSL gần nhất (chốt 50%)
├── TP2: Vùng BSL xa hơn (chốt 50% còn lại)
└── R:R phải ≥ 1:2

SELL setup:
├── SL: Trên đỉnh gần nhất (swing high) + 5-10 pips buffer
├── TP1: Vùng SSL gần nhất (chốt 50%)
├── TP2: Vùng SSL xa hơn (chốt 50% còn lại)
└── R:R phải ≥ 1:2
```

---

## ═══════════════════════════════════════════
## ✅ CHECKLIST TRƯỚC KHI VÀO LỆNH
## ═══════════════════════════════════════════

Mỗi lần đặt lệnh, PHẢI check TẤT CẢ:

```
□ 1. Xu hướng D1+H4 rõ ràng?
□ 2. Trade theo xu hướng? (không ngược trend)
□ 3. Entry tại vùng OB có FVG?
□ 4. Giá đã quét thanh khoản chưa?
□ 5. Có confirmation (BOS nhỏ)?
□ 6. R:R ≥ 1:2?
□ 7. Risk ≤ 2% vốn?
□ 8. Chưa quá 3 lệnh/ngày?
□ 9. Đang trong phiên London/NY?
□ 10. Không có tin tức lớn trong 30 phút?

→ 10/10 = VÀO LỆNH ✅
→ 9/10 = Cân nhắc ⚠️
→ < 9/10 = KHÔNG VÀO ❌
```

---

## ═══════════════════════════════════════════
## 💰 QUẢN LÝ VỐN (QUAN TRỌNG NHẤT)
## ═══════════════════════════════════════════

### Ví dụ: Vốn $10,000

| Risk | Lot size (EURUSD) | Max loss |
|------|-------------------|----------|
| 1% | 0.20 lot (20 pips SL) | $100 |
| 1.5% | 0.30 lot (20 pips SL) | $150 |
| 2% | 0.40 lot (20 pips SL) | $200 |

### Công thức tính lot:
```
Lot = (Vốn × Risk%) / (SL pips × Pip value)

Ví dụ:
Vốn = $10,000
Risk = 1% = $100
SL = 20 pips
Pip value (0.01 lot EURUSD) = $0.10

Lot = $100 / (20 × $10) = 0.50 lot
```

### Quy tắc quản lý vốn:
```
1. KHÔNG BAO GIỜ risk > 2% / lệnh
2. KHÔNG BAO GIỜ risk > 5% / ngày (tổng các lệnh)
3. Sau 2 lệnh thua liên tiếp → NGHỈ trong ngày
4. Sau 3 ngày thua liên tiếp → Nghỉ 1-2 ngày
5. Đạt +5% trong tuần → Giảm risk xuống 0.5%
6. Thua -5% trong tuần → DỪNG giao dịch tuần đó
```

### Trailing Stop (Lock profit):
```
Khi giá chạy được 1R (1x risk):
├── Move SL về breakeven
└── Chờ TP1

Khi đạt TP1:
├── Chốt 50% lệnh
├── Move SL lên dưới swing low gần nhất
└── Chờ TP2

Khi đạt 2R:
├── Nếu chưa đến TP2 → Cân nhắc chốt
└── An toàn hơn tham lam
```

---

## ═══════════════════════════════════════════
## 🏆 3 SETUP XÁC SUẤT CAO NHẤT
## ═══════════════════════════════════════════

### SETUP 1: "OB Retest + FVG" (Win rate ~65%)
```
Điều kiện:
- Trend rõ ràng (D1+H4)
- OB nằm trong Discount/Premium zone
- Có FVG trong vùng OB
- Giá quét SSL/BSL trước khi vào OB
- BOS nhỏ xác nhận

→ Đây là setup CHÍNH, ưu tiên số 1
```

### SETUP 2: "CHoCH + OB" (Win rate ~60%)
```
Điều kiện:
- Xu hướng cũ vừa đảo chiều (CHoCH)
- Giá pullback về OB cũ của trend mới
- Có FVG trong vùng OB
- Volume confirm (trend bar lớn khi CHoCH)

→ Setup đảo chiều, cần cẩn thận hơn
```

### SETUP 3: "Breakout + Retest" (Win rate ~70%)
```
Điều kiện:
- Giá phá vùng range (accumulation/distribution)
- Có BOS rõ ràng sau breakout
- Giá retest về vùng breakout
- Có rejection candle tại vùng retest

→ Xác suất cao nhất nhưng ít xuất hiện nhất
```

---

## ═══════════════════════════════════════════
## 📓 NHẬT KÝ GIAO DỊCH
## ═══════════════════════════════════════════

MỖI LỆNH PHẢI GHI LẠI:

```
Ngày: ___/___/___
Giờ vào: __:__ UTC
Cặp: __________
Loại: BUY / SELL
Setup: OB Retest / CHoCH / Breakout
Timeframe: __________
Entry: __________
SL: __________ (___ pips)
TP1: __________
TP2: __________
R:R: __________
Risk: ___% = $___
Result: WIN / LOSS / BE
P&L: $___
Screenshot: ☐
Ghi chú: _________________________________

Sau khi đóng lệnh:
- Có làm đúng plan không? ☐ Có ☐ Không
- Nếu không: sai ở đâu? __________
- Bài học: _________________________________
```

---

## ═══════════════════════════════════════════
## 📊 ĐÁNH GIÁ HIỆU SUẤT HÀNG TUẦN
## ═══════════════════════════════════════════

Mỗi cuối tuần, trả lời:

```
1. Tổng P&L: $______
2. Số lệnh: ___W / ___L / ___BE
3. Win rate: ___%
4. Avg R:R: ___
5. Expectancy: ___R  (= Win% × AvgWin - Loss% × AvgLoss)
6. Có vi phạm rule nào không? ☐ Có ☐ Không
   - Nếu có: rule nào? ________________
7. Setup nào hiệu quả nhất? ________________
8. Setup nào kém nhất? ________________
9. Cần cải thiện gì? ________________
10. Tuần sau focus vào: ________________

EXPECTANCY MỤC TIÊU: > 0.3R
(0.3R nghĩa là trung bình mỗi lệnh lãi 0.3 lần risk)
```

---

## ═══════════════════════════════════════════
## 🧠 TÂM LÝ GIAO DỊCH
## ═══════════════════════════════════════════

### KHÔNG ĐƯỢC LÀM:
```
❌ Revenge trade (giao dịch trả thù sau thua lỗ)
❌ FOMO (vào lệnh vì sợ mất cơ hội)
❌ Oversize (tăng lot sau khi thắng)
❌ Move SL xa hơn (hy vọng giá quay lại)
❌ Close sớm (sợ mất profit, không chờ TP)
❌ Break rule "chỉ这一次 thôi"
❌ Trade khi đang buồn/giận/mệt
```

### NÊN LÀM:
```
✅ Chấp nhận loss là một phần của trading
✅ Mỗi lệnh là độc lập (thua lệnh trước không ảnh hưởng lệnh sau)
✅ Follow plan, không improvise
✅ Nghỉ khi thấy mình đang "muốn gỡ"
✅ Trade như robot: vào đúng rule, ra đúng plan
✅ Tin vào edge (lợi thế) của mình qua thời gian
```

### "Trading Journal" cho tâm lý:
```
Trước khi trade: Tôi đang cảm thấy __________
Sau mỗi lệnh:   Tôi đang cảm thấy __________
Nếu thấy "muốn gỡ" hoặc "sợ mất" → DỪNG LẠI NGAY
```

---

## ═══════════════════════════════════════════
## 🗓️ LỊCH TRÌNH HÀNG NGÀY
## ═══════════════════════════════════════════

### Trước phiên London (07:00 UTC):
```
□ 1. Xem calendar kinh tế (tin tức hôm nay)
□ 2. Check D1 → xác định trend chính
□ 3. Vẽ các vùng OB, FVG, Liquidity trên H4/H1
□ 4. Xác định các setup tiềm năng
□ 5. Ghi vào watchlist
```

### Trong phiên London (08:00 - 12:00 UTC):
```
□ 6. Chờ giá về vùng OB đã đánh dấu
□ 7. Check checklist 10 điều kiện
□ 8. Nếu đủ → Vào lệnh
□ 9. Nếu không đủ → Không làm gì cả
□ 10. Theo dõi lệnh (trail stop nếu cần)
```

### Sau phiên NY (20:00 UTC):
```
□ 11. Ghi nhật ký giao dịch
□ 12. Screenshot các chart
□ 13. Review: hôm nay làm đúng plan chưa?
□ 14. Chuẩn bị cho ngày mai
```

---

## ═══════════════════════════════════════════
## ⚡ CỤM TỪ NHỚ MÃI
## ═══════════════════════════════════════════

> "Không có setup = Không có lệnh"
> "Một lệnh tốt là lệnh đúng plan, không phải lệnh thắng"
> "Thua lỗ có kiểm soát là chi phí kinh doanh"
> "Tham lam giết trader nhanh hơn thua lỗ"
> "Chờ đợi là kỹ năng quan trọng nhất"
> "1% mỗi ngày = 1200% mỗi năm (compound)"

---
## KẾ HOẠCH NÀY CÓ HIỆU LỰC TỪ: ___/___/___
## REVIEW LẠI MỖI: 2 TUẦN
## NGƯỜI TẠO: SMC Trading Plan v1.0
## ═══════════════════════════════════════════
