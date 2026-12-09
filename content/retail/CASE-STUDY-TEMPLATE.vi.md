# Case study bán lẻ: mẫu

[English](CASE-STUDY-TEMPLATE.md) · Danh mục: [`registry/retail-cases.json`](../../registry/retail-cases.json) · Luật: [RETAIL-LEADERSHIP §6](../../docs/RETAIL-LEADERSHIP.vi.md)

<!-- [2026-12-10 12:30 AM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-D — một mẫu cho mọi case; danh mục công khai chỉ giữ những gì checkCases cho phép theo trạng thái của case. -->

Chép file này, điền ở nơi riêng tư, rồi thêm một mục vào danh mục. Khi case còn `owner_reported` hoặc `evidence_reviewed`, danh mục công khai chỉ có mã, ngành, thời kỳ, vai trò, sản phẩm và trạng thái. Tên khách, số liệu và hạng ngành chỉ xuất hiện sau `publication_approved`, có văn bản đồng ý của khách.

## 1. Mục trong danh mục

| Trường | Giá trị | Công khai trước khi duyệt? |
| --- | --- | --- |
| `id` | rc-NNN | có |
| `sector` | ví dụ thời trang, FMCG, nhà thuốc, điện máy | có |
| `period` | ví dụ 2021–2023 | có |
| `role` | Bizcity / Johnny Chu đã làm gì: thiết kế setup, chuẩn hóa dữ liệu, tích hợp, đào tạo, bàn giao | có |
| `product` | `predecessor` (giải pháp tiền thân của đội) hoặc repo và phiên bản đã dùng | có |
| `status` | `owner_reported` → `evidence_reviewed` → `publication_approved` | có |
| `top3Basis` | Trong hồ sơ case: chỉ tiêu, thị trường, kỳ và nguồn cho "TOP 3 ngành" | sau khi duyệt |
| `evidenceRef` | Tham chiếu riêng tới hợp đồng, biên bản nghiệm thu, báo cáo | sau khi duyệt |
| `client`, `figures`, `sectorRank` | Chỉ khi có văn bản đồng ý | **chỉ sau khi được phép công bố** |
| `publicationApproval` | Ai duyệt, ngày, phạm vi được phép | sau khi được phép công bố |

## 2. Câu chuyện (cho bản công bố)

1. **Vấn đề:** nỗi đau nghiệp vụ theo lời khách (giá vốn sai, cuối tháng chạy bảng tính, cửa hàng không khớp).
2. **Bối cảnh:** ngành, số cửa hàng và kênh lúc đó (chỉ phần được phép), hệ thống trước đó.
3. **Phạm vi:** những luồng đã setup: POS, TMĐT, kho, giá vốn, công nợ, sổ cái, khoá sổ.
4. **Thiết kế:** dữ liệu gốc, hệ thống tài khoản, quy tắc hạch toán, điểm đối soát, kiểm soát.
5. **Kết quả:** trước / sau, kèm cách đo và kỳ đo. Không có số nào thiếu nguồn.
6. **Bằng chứng:** cái gì đứng sau từng kết quả; phần nào đã kiểm, phần nào là báo cáo.
7. **Giới hạn:** điều chưa làm, phần còn phụ thuộc người hoặc hệ thống khác.
8. **Bài học:** điều gì đã thành checklist, skill hoặc sổ tay dùng lại.

## 3. Trước khi xin công bố

- [ ] Trường sản phẩm đúng: triển khai trước đây của đội không phải triển khai của repo hiện hành.
- [ ] Căn cứ TOP 3 nêu chỉ tiêu, thị trường, kỳ và nguồn.
- [ ] Mỗi số có nguồn và ngày; lỗi và giới hạn được nêu.
- [ ] Văn bản qua cổng tuyên bố (`checkClaims`) và phép thử sợi chỉ đỏ.
- [ ] Khách đồng ý bằng văn bản với nội dung, việc dùng logo và số liệu.
