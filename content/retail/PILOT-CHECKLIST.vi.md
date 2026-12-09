# Pilot setup bán lẻ: checklist

[English](PILOT-CHECKLIST.md) · Bằng chứng tạo ra: [bảng chỉ số bán lẻ](../../reports/retail-scoreboard.vi.md) RL02–RL05 · Phương pháp: [RETAIL-LEADERSHIP](../../docs/RETAIL-LEADERSHIP.vi.md)

<!-- [2026-12-10 12:30 AM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-D — pilot được setup sao cho đồng thời tạo ra bằng chứng mà bảng chỉ số và hồ sơ case cần. -->

Một pilot setup một lát cắt có giới hạn của chuỗi (ví dụ hai cửa hàng và một sàn trong một tháng) và đo nó. Mỗi bước liệt kê điều cần kiểm; không hứa sản phẩm nào đã làm sẵn điều đó. Thống nhất phạm vi và quyền dữ liệu trước khi chạm vào dữ liệu thật.

## 0. Phạm vi và quyền
- [ ] Cửa hàng, kênh, kỳ và luồng trong phạm vi được ghi và ký.
- [ ] Chủ dữ liệu, dữ liệu nằm ở đâu, ai được xem, phần nào được công bố (đi vào hồ sơ case).
- [ ] Tiêu chí nghiệm thu thống nhất với kế toán trưởng.

## 1. Dữ liệu gốc
- [ ] Hàng hoá, đơn vị tính, mã vạch, bảng giá, khuyến mãi, combo mỗi thứ có một nguồn.
- [ ] Cửa hàng, kho, thu ngân, khách hàng, nhà cung cấp có mã ổn định.
- [ ] Mã trùng, mã thiếu được liệt kê và sửa trước bút toán đầu tiên.

## 2. Hệ thống tài khoản và quy tắc hạch toán
- [ ] Hệ thống tài khoản theo chế độ kế toán Việt Nam áp dụng.
- [ ] Mỗi nghiệp vụ một quy tắc hạch toán viết ra: bán, trả hàng, huỷ, khuyến mãi, combo, quà tặng, điều chuyển, kiểm kê.
- [ ] Kế toán trưởng duyệt; có ví dụ tính tay.

## 3. Từ đơn hàng đến sổ cái
- [ ] Mỗi đơn từ POS, sàn TMĐT hay OMS đến với một mã đơn nghiệp vụ duy nhất.
- [ ] Retry và đơn trùng không ghi hai lần; sự kiện mất có thể phát hiện.
- [ ] Đơn không ghi được đi vào hàng chờ nhìn thấy được (quarantine), không biến mất.

## 4. Tồn kho và giá vốn
- [ ] Phương pháp tính giá vốn thống nhất và áp dụng theo kho.
- [ ] Trả hàng, điều chuyển chuyển giá vốn đúng.
- [ ] Chênh lệch kiểm kê ghi sổ kèm lý do đã duyệt.

## 5. Thanh toán, COD và sàn
- [ ] Tiền mặt, thẻ, chuyển khoản, ví, COD, quyết toán sàn mỗi loại có một điểm đối soát.
- [ ] Công nợ COD và sàn chưa thu hiện theo tuổi nợ.
- [ ] Phí và hoa hồng ghi từ báo cáo quyết toán, không nhập tay.

## 6. Khoá sổ
- [ ] Checklist khoá sổ: bán hàng vs sổ, kho vs sổ, tiền mặt và ngân hàng vs sổ, công nợ.
- [ ] Sai thì đảo, không xoá.
- [ ] Kỳ được khoá; sửa sau đó cần mở kỳ có duyệt.

## 7. Bằng chứng (đo trên cả cửa sổ pilot, tính cả lỗi)
- [ ] RL02 tỷ lệ hạch toán tự động trên đơn đủ điều kiện, kèm số đơn quarantine.
- [ ] RL03 truy vết: mọi dòng sổ cái về được đơn gốc.
- [ ] RL04 chênh lệch đối soát không giải thích được.
- [ ] RL05 giao dịch trùng hoặc mất, từ nguồn đến sổ.
- [ ] Điền các trường bản ghi bằng chứng (sổ tay §4); không có dữ liệu cá nhân trong phần mang ra khỏi khách hàng.

## 8. Bàn giao
- [ ] Khách giữ mã nguồn, dữ liệu, bản triển khai và sổ vận hành.
- [ ] Đội của khách tự chạy một kỳ khoá sổ.
- [ ] Bài học được ghi lại vào checklist này và hồ sơ case.
