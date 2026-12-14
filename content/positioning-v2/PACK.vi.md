# Gói nội dung: ra mắt định vị liên thông kế toán (bản nháp)

[English](PACK.md)

<!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — bản nháp; trạng thái ở content/registry.json -->

Mọi bài ở đây là **bản nháp**: chỉ đăng khi có người kiểm sự kiện và chủ duyệt. Mỗi bài một lời mời. Không đòi star, đăng ký hay chia sẻ.

## Blog: phần mềm liên thông kế toán là gì?

**Màn bán hàng chạy được chưa chắc sổ đã đúng**

Một đơn bán hàng có thể tạo doanh thu, giảm tồn kho, phát sinh công nợ và thay đổi dòng tiền. Nếu AI chỉ dựng được màn hình bán hàng, phần khó vẫn còn: dữ liệu đi đâu, ai được quyền sửa, cuối kỳ số có đối soát được không?

"Liên thông kế toán" là vậy: phần mềm có dữ liệu hay quy trình ảnh hưởng doanh thu, chi phí, tài sản, tồn kho, công nợ, dòng tiền, thuế hoặc lương. Không cần phải là phần mềm kế toán, nhưng phải có đường rõ ràng vào sổ.

OpenSilk là nền tảng mã nguồn mở để cùng AI xây loại phần mềm đó. Việc đầu tiên agent không còn phải làm là dựng lại đăng nhập, tách dữ liệu theo công ty, dữ liệu gốc và chứng từ (Less Rebuilding). Khi có nghiệp vụ tài chính, app gửi một chứng từ; Open-Kế Toán quyết bút toán. CRM chỉ ghi hội thoại thì không cần sổ.

Bắt đầu: đọc [OpenSilk](https://github.com/hoanganh8389/open-silk).

## Blog: Less Rewriting, từ một thay đổi thật

**Tra cái đang có trước khi dựng thêm một cái bảng**

Ở open-ketoan, một đợt kiểm toán lớp giao diện thấy lõi chung đã có sẵn lưới dữ liệu, form, bộ lọc, ô chọn mà đa số màn chưa dùng. Sau đó các màn đơn đặt hàng thay bảng viết tay bằng `DataGrid` chung ([#1685](https://github.com/hoanganh8389/open-ketoan/pull/1685), [#1697](https://github.com/hoanganh8389/open-ketoan/pull/1697), merge 2026-12-14). Đây là một thay đổi ở một app, không phải số đo token hay thời gian tiết kiệm.

Bắt đầu: bảo agent tra lõi trước khi viết danh sách, form hay hộp thoại.

## Blog: Less Rediscovery, một quy tắc ghi một lần

**Hết hạn trước xuất trước: agent sau không nên phải hỏi lại điều gì?**

Quy tắc kho nằm trong đầu người và rải trong mã: lô nào xuất trước, thiếu hạn dùng thì sao, ai được làm khác. Business Silk ghi một lần, kèm liên kết tới mã và test chống lưng: [`inventory.fefo-picking`](https://github.com/hoanganh8389/open-ketoan/blob/main/docs/silk/inventory.fefo-picking.silk.md). Việc này có giảm chi phí nghiên cứu lại qua thời gian hay không là điều opensilk-benchmarks còn phải đo.

Bắt đầu: đọc sợi đó.

## Facebook

> AI có thể giúp anh em tự xây phần mềm bán hàng, kho, mua hàng. Nhưng app chạy được chưa chắc số liệu kế toán đúng.
> OpenSilk là nền tảng mã nguồn mở để dùng lại nền móng, chức năng và tri thức nghiệp vụ, nối với lõi kế toán khi cần.
> Sổ đúng. Dữ liệu của mình.
> Agent Less. Build More.
> https://github.com/hoanganh8389/open-silk

## X

> Sao phải trả tiền cho AI để giải lại cùng một bài toán?
> OpenSilk: nền tảng mã nguồn mở để cùng AI xây phần mềm doanh nghiệp liên thông kế toán.
> Less Rebuilding. Less Rewriting. Less Rediscovery.
> https://github.com/hoanganh8389/open-silk

## LinkedIn

> Một ứng dụng chạy được chưa phải một hệ thống doanh nghiệp đáng tin. Bán, mua, xuất nhập kho cần một đường rõ ràng vào kế toán. OpenSilk tập trung đúng ranh giới đó, còn mã dùng lại và Business Silk giúp AI khỏi làm lại cùng một việc. Cách đo và từng lượt chạy được công khai dần.
> https://github.com/hoanganh8389/open-silk

## Viblo (tóm tắt)

> **Tiêu đề:** Agent dựng được màn thu ngân. Ai giữ sổ?
> Đi từ một đơn bán tới tồn kho, công nợ, dòng tiền, và những gì agent nên dùng lại thay vì tự bịa. Bài đầy đủ: blog đầu tiên ở trên.

## Mẫu công bố bản phát hành

> **{sản phẩm} {phiên bản}**
> Cho ai: {ai chạy gì}. Mới: {một năng lực đã có}. Nối kế toán: {chứng từ hay sự kiện nào vào sổ, hoặc "không"}. Bằng chứng: {test hay lượt chạy, ngày, commit}. Chưa có: {phần còn dự kiến}. Thử: {một lệnh hay link}.

## Mẫu công bố benchmark

> **{đề bài}: {các nhánh} trên {model}, {ngày}**
> Mỗi nhánh {số lượt} lượt, {tỉ lệ} qua nghiệm thu. Chi phí trung vị {x}, độ lệch {y}. Tính cả lượt trượt. Cách đo và biên nhận: {link}. Phạm vi: chỉ đề bài này.

Chỉ dùng khi đề bài đã đủ 5 lượt đạt mỗi nhánh.

## Mẫu case study

> **Doanh nghiệp:** {ngành, quy mô, khi đồng ý} · **Việc:** {một luồng} · **Trước:** {đã đo hoặc "chưa đo"} · **Dùng lại:** {năng lực, Silk} · **Vào sổ:** {sự kiện} · **Kết quả và bằng chứng:** {…} · **Điều chưa được:** {…}

## Mẫu chuyện người đóng góp

> {tên} đã ghi lại {một quy tắc nghiệp vụ}. Đang dùng ở {repo}. Nguồn: {link}. Dùng lại tự khai: {n}; đã kiểm: {n}.

## Mẫu giới thiệu Business Silk

> **{silk id}** — {vấn đề một dòng}. Quy tắc: {một}. Ngoại lệ: {một}. Nguồn và test: {link}. Trạng thái: {đúng như đã ghi}.

## FAQ và landing page

FAQ sinh vào README từ `brand/messaging.json › faq`; sửa ở đó. Bản đồ landing page ở [PACK.md](PACK.md#landing-pages).
