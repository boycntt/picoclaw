# 📋 KẾ HOẠCH GIAO DỊCH ĐƠN GIẢN — 3 KHUNG THỜI GIAN

## CƠ CHẾ HOẠT ĐỘNG

```
D1 (Ngày):    Xác định "vùng giá" (cao nhất/thấp nhất)
H1 (Giờ):     Xác định "xu hướng" trong vùng + tìm "vùng vào lệnh"
M5 (5 phút):  Xác nhận + Vào lệnh

D1 cho H1 "quyền" → H1 cho M5 "quyền" vào lệnh
```

---

## BƯỚC 1: D1 — XÁC ĐỊNH VÙNG GIÁ

Mở chart D1, xem 10-20 nến gần nhất:

```
1. Tìm GIÁ CAO NHẤT gần đây (đỉnh D1)
2. Tìm GIÁ THẤP NHẤT gần đây (đáy D1)
3. Vùng giữa = CÂN BẰNG (KHÔNG giao dịch)
4. Vùng trên 50% = VÙNG ĐẮT (chỉ BÁN)
5. Vùng dưới 50% = VÙNG RẺ (chỉ MUA)
```

VÍ DỤ:
```
Giá cao nhất: 1.0950
Giá thấp nhất: 1.0750
Khoảng cách: 200 pips
Điểm giữa:   1.0850

VÙNG RẺ:   1.0750 - 1.0850 (chỉ tìm MUA)
VÙNG ĐẮT:  1.0850 - 1.0950 (chỉ tìm BÁN)
```

QUY TẮC:
- D1 cho biết "giá đang ở vùng nào"
- Nếu giá ở VÙNG RẺ → chỉ tìm MUA
- Nếu giá ở VÙNG ĐẮT → chỉ tìm BÁN
- Nếu giá ở CÂN BẰNG → KHÔNG giao dịch

---

## BƯỚC 2: H1 — XU HƯỚNG + VÙNG VÀO LỆNH

H1 xác định xu hướng ngắn hạn TRONG vùng D1:

```
XU HƯỚNG TĂNG (trong vùng):
- Đỉnh sau CAO HƠN đỉnh trước
- Đáy sau CAO HƠN đáy trước
- Pullback về vùng vào lệnh trong VÙNG RẺ
→ Tìm setup MUA

XU HƯỚNG GIẢM (trong vùng):
- Đỉnh sau THẤP HƠN đỉnh trước
- Đáy sau THẤP HƠN đáy trước
- Pullback về vùng vào lệnh trong VÙNG ĐẮT
→ Tìm setup BÁN

ĐI NGANG (trong vùng):
- Không có đỉnh/đáy rõ ràng
→ KHÔNG giao dịch (chờ xu hướng)
```

VÙNG VÀO LỆNH (POI) trên H1:
- Vùng đặt lệnh (OB): Vùng giá smart money đặt lệnh
- Khoảng trống (FVG): Vùng giá chưa được giao dịch
- Vùng SL (BSL/SSL): Vùng stop loss tập trung

---

## BƯỚC 3: M5 — XÁC NHẬN + VÀO LỆNH

Khi giá về vùng vào lệnh (OB/FVG):
Chuyển xuống M5, tìm:

```
□ Nến từ chối (pin bar, engulfing)
□ Phá cấu trúc nhỏ (BOS)
□ Quét stop loss (sweep)

3/3 = ĐÃ XÁC NHẬN → VÀO LỆNH
2/3 = Cân nhắc
<2/3 = KHÔNG VÀO
```

Vào lệnh: Nến từ chối đóng cửa hoặc retest BOS
Stop Loss: Cách điểm quét 5-10 pips
Take Profit: Đối diện vùng (1-2 lần risk)

---

## CHECKLIST 10 ĐIỀU

```
D1:
□ 1. Vùng giá rõ ràng? (Cao/Thấp xác định)
□ 2. Giá đang ở VÙNG RẺ hay VÙNG ĐẮT?

H1:
□ 3. Xu hướng H1 rõ ràng?
□ 4. H1 cùng chiều với VÙNG RẺ/ĐẮT?
□ 5. Vùng vào lệnh nằm trong vùng tối ưu (62-79%)?
□ 6. Có khoảng trống (FVG) gần vùng vào lệnh?
□ 7. Có quét stop loss (BSL/SSL)?

M5:
□ 8. Nến từ chối tại vùng vào lệnh?
□ 9. Có phá cấu trúc nhỏ?

Quản lý:
□ 10. Lợi nhuận:rủi ro ≥ 1:2?

10/10 = VÀO LỆNH ★★★★★
8-9 = Cân nhắc ★★★☆☆
<8 = KHÔNG VÀO ❌
```

---

## 3 SETUP CHÍNH

### SETUP 1: TIẾP DIỄN XU HƯỚNG (★★★★★)

```
D1: Vùng giá rõ ràng
H1: Xu hướng TĂNG trong VÙNG RẺ
     ╱╲
    ╱  ╲
   ╱    ╲
  ╱      ╲──── Vùng vào lệnh (VÙNG RẺ)
 ╱        ╲
╱          ╲
M5: Nến từ chối + phá cấu trúc → MUA
```

### SETUP 2: ĐẢO CHIỀU (★★★★☆)

```
D1: Vùng giá rõ ràng
H1: Xu hướng GIẢM trong VÙNG ĐẮT (đang pullback lên)
    ╲
     ╲
      ╲──── Vùng vào lệnh (VÙNG ĐẮT)
     ╱
    ╱
M5: Nến từ chối + phá cấu trúc → BÁN

ĐIỀU KIỆN:
- Xu hướng H1 NGƯỢC chiều với vị trí trong vùng
- VD: Giá ở VÙNG ĐẮT + H1 xu hướng GIẢM
- VD: Giá ở VÙNG RẺ + H1 xu hướng TĂNG
- Vùng vào lệnh có nến của tổ chức
- Có quét stop loss trước khi vào lệnh
```

### SETUP 3: QUÉT STOP LOSS ĐẢO CHIỀU (★★★☆☆)

```
D1: Vùng giá
H1: Quét BSL/SSL rồi đảo chiều
      ╱╲
     ╱  ╲
────╱    ╲──── equal lows (đáy bằng nhau)
    ╲    ╱
     ╲  ╱ ← quét stop loss
      ╲╱
M5: Nến từ chối sau quét + phá cấu trúc → Vào lệnh
```

---

## QUẢN LÝ VỐN

```
Rủi ro: 1% mỗi lệnh
Tối đa 3 lệnh/ngày
2 lệnh thua → NGHỈ
+2% → DỪNG
-2% → DỪNG
```

---

## KILL ZONE (Giờ VN)

```
London: 14:00-17:00 (tối đa 2 lệnh)
NY: 19:00-22:00 (tối đa 1 lệnh)
Ngoài giờ → KHÔNG GIAO DỊCH
```

---

## LOGIC ĐẢO CHIỀU (H1 Pullback)

KHI H1 TẠO PULLBACK (ngược xu hướng H1):

```
TRƯỜNG HỢP 1: H1 TĂNG, pullback GIẢM
- H1 đang TĂNG (đỉnh/đáy cao dần)
- Giá pullback GIẢM tạo đỉnh thấp hơn
- Đây là CƠ HỘI MUA (pullback trong xu hướng tăng)
- Tìm vùng MUA tại pullback
- M5 xác nhận → MUA

TRƯỜNG HỢP 2: H1 GIẢM, pullback TĂNG
- H1 đang GIẢM (đỉnh/đáy thấp dần)
- Giá pullback TĂNG tạo đáy cao hơn
- Đây là CƠ HỘI BÁN (pullback trong xu hướng giảm)
- Tìm vùng BÁN tại pullback
- M5 xác nhận → BÁN
```

LƯU Ý:
- Pullback PHẢI nằm trong D1 VÙNG RẺ (cho MUA)
- hoặc D1 VÙNG ĐẮT (cho BÁN)
- Nếu pullback vào CÂN BẰNG → KHÔNG giao dịch

---

## TÓM TẮT

```
D1: VÙNG GIÁ (Cao/Thấp)
H1: XU HƯỚNG + VÙNG VÀO LỆNH (OB/FVG/Quét)
M5: XÁC NHẬN + VÀO LỆNH (từ chối + phá cấu trúc)

Setups:
1. ★★★★★ Tiếp diễn xu hướng
2. ★★★★☆ Đảo chiều (H1 pullback)
3. ★★★☆☆ Quét stop loss đảo chiều

Quy tắc:
- 10/10 checklist
- 1% rủi ro
- Kill Zone only
- Tối đa 3/ngày

"Nắm vùng (D1) → Ride xu hướng (H1) → Vào lệnh (M5)"
```
