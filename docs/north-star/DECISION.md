# Hồ sơ quyết định BIZCITY-NORTH-STAR-2026-12-31

<!-- [2026-12-31 11:12 PM Johnny Chu - Chu Hoàng Anh] NORTH-STAR — hồ sơ quyết định, định nghĩa VTOC và biên nhận (đề xuất) -->
<!-- [2026-12-31 11:32 PM Johnny Chu - Chu Hoàng Anh] NORTH-STAR — chủ duyệt nội dung canon 2026-12-31 -->

**Bản:** 1.0.0 · **Ngày chỉ đạo:** 31/12/2026 · **Chủ quyết:** Johnny Chu (Chu Hoàng Anh) · **Phạm vi:** hệ sinh thái BizCity · **Nguồn máy đọc:** [`brand/messaging.json › ecosystemStrategy`](../../brand/messaging.json)

## 1. Quyết định

> **Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ.**

| Phần | Trạng thái |
| --- | --- |
| Tầm nhìn (câu trên) | Chủ chốt, nguyên văn |
| Sứ mệnh, sáu giá trị, mục tiêu, ma trận audience, bản EN và ZH | Chủ duyệt 31/12/2026; bản ZH chưa được người bản ngữ soát |
| Định nghĩa VTOC (cổng O1–O6, cửa sổ 90 ngày, biên nhận) | Chủ duyệt 31/12/2026; **chưa đo (UNKNOWN)**, chưa có nơi ghi |

Không đổi: `vision`, `mission`, `northStar` của Open Backend; `retailLeadership`; `claimsPolicy`; chiến dịch KILL SAAS NOW.

## 2. VTOC — doanh nghiệp đã xác minh năng lực tự chủ

- **VTOC-Pilot:** đạt đủ cổng trong một pilot có nghiệm thu, phạm vi rõ; không gọi là production. Chỉ số dẫn dắt.
- **VTOC-Live:** đạt đủ cổng trên hệ thống vận hành thật. **North Star là VTOC-Live active trong 90 ngày.**
- Đếm theo `org_ref` duy nhất. Một doanh nghiệp nhiều app, cửa hàng, tenant hay Hub tính một lần; đã Live thì không tính lại ở Pilot.
- Báo kèm: cộng dồn đã xác minh, active, hạ bậc / hết hạn (`STALE`, không xoá lịch sử), nguồn và độ phủ.

| Cổng | Bằng chứng tối thiểu |
| --- | --- |
| O1 Control | Đại diện doanh nghiệp có quyền quản trị hợp lệ; biết dữ liệu và hệ thống nằm đâu, license, phương án bàn giao. Không thu mật khẩu. |
| O2 Run | Biên nhận chạy một quy trình đại diện đạt nghiệm thu; phần kế toán có đối soát. |
| O3 Data portability | Xuất / backup được, đọc và đối chiếu được; diễn tập restore ở môi trường an toàn; ghi giới hạn bên thứ ba. |
| O4 Skills | Nhân sự làm được việc thường ngày, biết xem lỗi và nhờ hỗ trợ. Xem video không tính. |
| O5 Change & exit | Có repo / version hoặc gói bàn giao đúng license; thử một thay đổi đại diện ở môi trường thử, có rollback. |
| O6 Trust & consent | Không còn blocker nghiêm trọng; quyền, bảo mật, backup, đồng ý, giới hạn ghi rõ. |

Kết quả mỗi cổng: `PASS` · `FAIL` · `NOT_RUN` · `UNKNOWN` · `STALE`. Doanh nghiệp đạt khi sáu cổng đều `PASS` và có người soát hợp lệ hoặc bằng chứng kiểm được.

## 3. Phễu và biên nhận

Phễu: Reach → Qualified → Setup Started → Setup Verified → Pilot Accepted → Owner Handover → Live Verified → Retained Ownership. Mỗi bước phải có tử số, mẫu số, kỳ đo. Lượt xem, clone, copy, bấm demo **không** phải outcome.

Một sự kiện (tận dụng CRM / analytics / biên nhận đang có, **chưa tạo bảng hay DB mới**):

```json
{
  "event_id": "idempotency key",
  "org_ref": "pseudonymous, permitted",
  "stage": "setup_verified",
  "app": "open-kiot",
  "version": "x.y.z",
  "source_hub_ref": null,
  "scope": "one store, sample data",
  "gate": "O2",
  "status": "PASS",
  "evidence_ref": "link or receipt id",
  "at": "2027-01-01T00:00:00Z",
  "reviewer": "who",
  "consent": "yes/no + retention",
  "test_flag": false
}
```

Không ghi secret, prompt thô, dữ liệu nghiệp vụ. Bộ kiểm khi dựng phần tổng hợp: một doanh nghiệp nhiều Hub / app / tenant; sự kiện lặp; pilot → live; bằng chứng hết hạn hoặc bị thu hồi; traffic thử; cổng unknown; opt-out; đúng cohort.

Mốc D90 / D180 / D365: **chưa đặt**; đề xuất sau 30 ngày đo baseline.

## 4. Câu hỏi khi chọn việc

Mỗi việc lớn trả lời: giúp nhóm doanh nghiệp nào, mở cổng O1–O6 nào; có giúp chọn / setup / hiểu / kiểm / xuất / đổi hỗ trợ không; đã tra Open BA và Silk chưa; có khóa dữ liệu, trùng lõi, sai quyền, sai sổ, thiếu bằng chứng không; có small win cho một pilot trước không.

Chấm thử: liên quan outcome 0–3, số doanh nghiệp tiềm năng có căn cứ 0–3, chuyển giao / học 0–3, bằng chứng 0–3; effort và rủi ro tính riêng. Đây là phân loại, không phải thành tích.
