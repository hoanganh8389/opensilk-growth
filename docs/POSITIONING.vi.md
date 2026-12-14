# Định vị OpenSilk: tầm nhìn, sứ mệnh, giá trị và con số

[English](POSITIONING.md)

Đây là **định hướng marketing và truyền thông** chuẩn của OpenSilk và mọi sản phẩm Bizcity Open. Bài viết, landing page, phần mở đầu README, release note và bài nói đều trích từ trang này. Bản máy đọc là [`brand/messaging.json`](../brand/messaging.json) (`positioning`, `timeTargets`, `showcase`, `claimsPolicy`); đổi ở đó và ở đây trong cùng một pull request.

## Repo nào giữ định hướng nào

| Định hướng | Repo | Giữ gì |
| --- | --- | --- |
| **Marketing, truyền thông, nội dung** | [opensilk-growth](https://github.com/hoanganh8389/opensilk-growth) (repo này) | Tầm nhìn, sứ mệnh, giá trị, tuyên bố giá trị, từ khoá, chính sách tuyên bố, con số được công bố, dự án nổi bật |
| **Kỹ thuật** | [bizcity-platform](https://github.com/hoanganh8389/bizcity-platform) | Chuẩn, schema hợp đồng, bộ kiểm tương thích, canon Lean Dual Trust |
| **Bằng chứng** | [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) | Lượt chạy tái lập được đứng sau mọi con số đã đo |

Repo sản phẩm không tự đặt tầm nhìn hay con số riêng: trỏ về đây cho thông điệp, về bizcity-platform cho luật kỹ thuật.

<!-- [2026-12-08 08:19 PM Johnny Chu - Chu Hoàng Anh] RED-THREAD --> **Vì sao người ta quan tâm (sợi chỉ đỏ):** [RED-THREAD](RED-THREAD.vi.md) — "Sổ đúng. Dữ liệu của mình.", bản đồ nỗi đau phần mềm kế toán có nguồn, và hai vai: OpenSilk là nền móng, open-ketoan là nơi Dual Trust thành sự thật.

## Định vị thị trường: phần mềm doanh nghiệp liên quan kế toán <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — chủ chốt 2026-12-14: trọng tâm là phần mềm doanh nghiệp liên quan kế toán -->

> **Nền tảng mặc định để cùng AI xây dựng phần mềm doanh nghiệp có liên quan đến kế toán.**

Câu trên là vị trí ta hướng tới, không phải lời khẳng định thị trường đã chọn. Khi giới thiệu công khai, nói cái đang có: **Nền tảng mã nguồn mở để cùng AI xây dựng phần mềm doanh nghiệp liên thông kế toán.** OpenSilk không phải framework cho mọi loại phần mềm.

**Thứ bậc thông điệp**, luôn đúng thứ tự: định vị thị trường → Agent Less → ba Less → Dual Trust → Business Silks → bằng chứng công khai → Zero Friction.

**Liên quan kế toán** là phần mềm có dữ liệu hoặc quy trình ảnh hưởng doanh thu, chi phí, tài sản, tồn kho, công nợ, dòng tiền, thuế, lương hoặc chứng từ phục vụ sổ sách, trực tiếp qua hợp đồng hoặc gián tiếp qua nguồn dữ liệu được kiểm soát và một bước ghi nhận. Không có nghĩa ứng dụng nào cũng là phần mềm kế toán hay cũng phải ghi sổ.

| Tầng | Phạm vi | Ví dụ | Quy tắc |
| --- | --- | --- | --- |
| **A. Lõi kế toán** | hạch toán, đối soát, sổ sách | sổ cái, công nợ, giá vốn, khoá kỳ | trong kiến trúc này chỉ Open-Kế Toán ghi sổ; người có thẩm quyền quyết chính sách |
| **B. Vận hành tài chính** | phát sinh tiền, hàng, nghĩa vụ | POS, bán, mua, kho, sản xuất, tài sản, lương | chứng từ và sự kiện chuẩn, idempotency, kiểm soát phạm vi, đối soát |
| **C. Đầu nguồn kế toán** | dữ liệu trước khi vào sổ | CRM, hợp đồng, phê duyệt, mua sắm, nhân sự | không ép ghi sổ; nêu rõ lúc nào phát sinh sự kiện tài chính |
| **D. Công cụ chung** | không liên quan tài chính | landing page, ghi chú, bản mẫu | AgentLess và các skill Anything có thể giúp; không ép dùng OpenSilk, không hứa lợi ích kế toán |

Không ưu tiên: game, mạng xã hội, trình sửa media, backend-as-a-service chung, mọi dạng website. Dev vẫn dùng được framework ở đó; lộ trình và marketing không đuổi theo.

**Phục vụ ai**

| Ai | Việc cần làm | Nỗi đau | Lối vào |
| --- | --- | --- | --- |
| Dev, người vibe code | ra app nghiệp vụ qua được test | AI dựng lại đăng nhập, dữ liệu gốc, chứng từ, quy tắc; số ra sai | prompt AgentLess, rồi một kit |
| Chủ doanh nghiệp, chủ chuỗi | sở hữu dữ liệu và app, rồi lớn lên | phí bản quyền, bị khoá nhà cung cấp, nhập hai lần, lệch sổ | luồng order-to-ledger |
| Kế toán, CFO, chuyên gia setup | số đúng, đối soát được, giải thích được | giá vốn, tồn kho, công nợ, khoá sổ | một case mẫu và bộ test nghiệp vụ |
| Người đóng góp, tích hợp | tạo tài sản để người sau dùng lại | thiếu hợp đồng, mất tri thức, không ghi công | một Business Silk, chia sẻ khi đồng ý |

Thị trường đầu tiên: bán lẻ, thương mại và e-commerce tại Việt Nam, rồi các ngành liên quan kế toán khác. Framework vẫn dùng được ở mọi nơi.

Bản cho máy: `brand/messaging.json › marketPosition`. Hình ảnh, giọng văn, mẫu: [BRAND](BRAND.vi.md).

## Điểm mạnh duy nhất: Agent Less <!-- [2026-12-14 12:20 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — chủ chốt 2026-12-13: Agent Less và ba Less dẫn đầu mọi truyền thông -->

**Agent Less. Build More.** — *Tại sao phải trả tiền cho AI để giải quyết lại một vấn đề đã được giải quyết?*

Ba lợi thế, luôn đủ cả ba và đúng thứ tự:

| | Dùng lại cái gì | Tầng | Nơi giữ nguồn |
| --- | --- | --- | --- |
| **Less Rebuilding** | Nền tảng | OpenSilk Framework | open-silk |
| **Less Rewriting** | Mã và năng lực | Open Library | repo chủ, lập chỉ mục ở bizcity-platform |
| **Less Rediscovery** | Tri thức nghiệp vụ | Silk Thread | repo nghiệp vụ |

- **Thứ tự một trang công khai:** điểm mạnh → ba Less → Business Silks → quick start → bằng chứng → ứng dụng nghiệp vụ → Dual Trust và kiểm chứng nhanh → năng lực → kiến trúc → đóng góp → tầm nhìn.
- Dual Trust, test runner, UAR, UIF, chứng từ, màn hình… là phần **hỗ trợ**: không đứng ngang hàng với ba Less ở tiêu đề.
- **Không dùng "Less Discovery":** khám phá điều mới là tốt; Rediscovery là khám phá lại.
- **Business Silks:** số đếm lấy từ [`registry/silk-inventory.json`](../registry/silk-inventory.json) (`node automation/silk-inventory/run.mjs`). "Hàng nghìn" là **mục tiêu** và phải ghi ngay trên cùng dòng; function, test, file không phải Silk.
- **Tri thức cộng dồn:** chi phí nghiên cứu lại giảm dần qua mỗi vòng là giả thuyết cho tới khi opensilk-benchmarks đo được.
- AgentLess là cửa vào, không phải cổng chặn: kết quả đầu tiên không đòi framework, tài khoản, star hay chia sẻ.

Bản cho máy: `brand/messaging.json › agentLess`.

## Tầm nhìn, sứ mệnh, luận điểm, North Star (chủ xác nhận 2026-12-05; tầm nhìn đổi 2026-12-06)

Bản máy đọc: các trường gốc `vision`, `mission`, `thesis`, `northStar`, `maxim` trong `brand/messaging.json` (bản `vi`). Chiến lược đầy đủ lấy agent làm trung tâm ở [bizcity-platform](https://github.com/hoanganh8389/bizcity-platform/blob/main/docs/strategy/BIZCITY-AGENT-CENTRIC-STRATEGY.md).

- **Tầm nhìn:** Bất kỳ ai cũng có thể dùng AI để tự xây dựng và sở hữu phần mềm tin cậy.
- **Sứ mệnh:** Dân chủ hoá quyền làm chủ công nghệ, dữ liệu và nghiệp vụ, để con người và AI xây, dùng, thay thế và nâng cấp ứng dụng độc lập như một hệ thống xuyên suốt, tin cậy, tự chủ.
- **Luận điểm:** Agent là trung tâm điều phối. Ngữ cảnh là tài sản. Phần mềm là công cụ. Con người xác lập mục tiêu, chính sách và các bất biến quan trọng.
- **North Star:** Thời gian và chi phí để biến một ý định nghiệp vụ thành kết quả đúng, an toàn, kiểm chứng được và duy trì được, không phải số dòng code sinh ra. Chỉ số và mục tiêu: [bảng chỉ số](../reports/scoreboard.vi.md).
- **Châm ngôn:** Đừng xây lại nền móng. Hãy xây nghiệp vụ. Đặt niềm tin vào từng bước. Biến mỗi kết quả đã kiểm chứng thành tài sản dùng lại.

## Retail Leadership North Star (chủ quyết định 2026-12-09) <!-- [2026-12-09 10:24 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP -->

Tầng thứ hai dưới Platform North Star ở trên, vốn giữ nguyên. Bản máy đọc: `brand/messaging.json › retailLeadership`; sổ tay, bậc bằng chứng và câu được phép: [RETAIL-LEADERSHIP](RETAIL-LEADERSHIP.vi.md).

- **Định vị:** Bizcity Open — lựa chọn mã nguồn mở số 1 tại Việt Nam cho setup, tự động hóa, tối ưu hóa, chuẩn hóa và hệ thống hóa chuỗi bán lẻ, hướng tới 100.000 đơn/ngày; 0 đồng bản quyền phần mềm mở.
- **Ba trụ cột:** (1) top đầu Việt Nam: hạng 2/7 trong tập khảo sát theo tổng GitHub stars của repo mã nguồn mở bán lẻ/kế toán, 2026-12-09 ([reports/retail-star-ranking](https://github.com/hoanganh8389/opensilk-growth/tree/main/reports/retail-star-ranking)); (2) định vị lựa chọn số 1, 0 đồng bản quyền áp dụng, 100.000 đơn/ngày (mục tiêu, chưa đo); (3) kinh nghiệm triển khai tại các chuỗi TOP 3 ngành (chủ cung cấp, chờ hồ sơ case được duyệt).
- **Luật:** hạng star, định vị lựa chọn số 1, phí bản quyền, case khách hàng và mục tiêu 100k là năm tuyên bố riêng; cái này không chứng minh cái kia. OpenSilk vẫn đa ngành; repo ngoài bán lẻ không mang câu 100k.

## Phân loại và điểm cốt lõi <!-- [2026-12-07 11:34 AM Johnny Chu - Chu Hoàng Anh] TRUST-FIRST --> <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — chủ chốt 2026-12-14: trọng tâm là phần mềm doanh nghiệp liên quan kế toán -->

- Phân loại: **Nền tảng mã nguồn mở, AI-native cho phần mềm nghiệp vụ liên thông kế toán.** (Thay "The Trust-First AI-Native Business Application Framework" ngày 2026-12-07.)
- Lý do: **Sổ đúng. Dữ liệu của mình.** ([RED-THREAD](RED-THREAD.vi.md))
- Mục tiêu hỗ trợ: **Bắt đầu với 90% đã hoàn tất** là mục tiêu thiết kế cho phần nền móng dùng lại, không phải tiêu đề chính và không phải mức tiết kiệm.
- **Điểm cốt lõi:** AI không cần xây lại nền móng. Con người không cần trở thành chuyên gia kỹ thuật. Cả hai tập trung vào nghiệp vụ, bằng các skill làm sẵn: **Clone Everything**, **Excel to Anything**, **Screenshot to Anything**.
- **Thấy giá trị trong vài giây:** README open-silk bày năng lực kèm trạng thái thật và hai vế Dual Trust (khối `capabilities` sinh tự động). Không ghi năng lực đang kế hoạch là đã có.

## Tuyên bố giá trị

- Câu chính: **Tại sao phải trả tiền cho AI để giải quyết lại một vấn đề đã được giải quyết?**
- Điểm mạnh: **Agent Less. Build More.** — Less Rebuilding. Less Rewriting. Less Rediscovery.
- Câu định vị: **Nền tảng mã nguồn mở để cùng AI xây dựng phần mềm doanh nghiệp liên thông kế toán.** · sợi chỉ đỏ: **Sổ đúng. Dữ liệu của mình.**
- Câu chiến dịch cho dev (hỗ trợ, là mục tiêu): **Bắt đầu với 90% đã hoàn tất, chỉ cần bổ sung thêm tài liệu nghiệp vụ.**
- Câu sản phẩm: **Một tài liệu nghiệp vụ. Một ứng dụng doanh nghiệp.**
- Chiến dịch: **Vibe Anything. Build with Trust.**
- Câu kết: **Càng xây nhiều, càng ít phải xây lại.**

## Giá trị

1. **Lõi nhỏ. Nghiệp vụ không giới hạn.** Lõi dùng chung giữ nhỏ; nghiệp vụ lớn lên thành phần mở rộng.
2. **Độc lập mặc định. Kết nối từ thiết kế.** Ứng dụng trao đổi định danh, chứng từ, API và sự kiện, không đọc CSDL của nhau.
3. **Dual Trust.** Tin cậy kỹ thuật cho mọi app; tin cậy nghiệp vụ & kế toán khi áp dụng.
4. **Tin cậy đến từ bằng chứng, không phải dấu xanh hay lời hứa.** Phép kiểm bỏ qua, hết hạn hay thiếu nguồn được hiện đúng như vậy.
5. **Quyền sở hữu.** Khách hàng sở hữu repo, dữ liệu và bản triển khai.

Nguyên tắc (Lean Dual Trust): Zero Core Duplication · Minimal Kernel · Business as Extension · API/MCP First · Pay for What You Use · Stable Contracts · Trust Without Bloat.

## Con số được nói và cách nói

Mọi con số dưới đây là **mục tiêu thiết kế hoặc ước tính tham chiếu, chưa phải kết quả đo**. Luật:

- Luôn ghi câu "mục tiêu, chưa đo" cạnh con số.
- Trích cả bảng, không trích một ô riêng lẻ.
- Không đổi thành "tiết kiệm X%", "nhanh gấp N lần" hay bất kỳ cụm nào trong `claimsPolicy.forbidden`.
- Con số chỉ thành "đã đo" khi opensilk-benchmarks có ít nhất 5 lượt qua nghiệm thu mỗi nhánh; khi đó trích số trung vị kèm liên kết.

**90% nền móng sẵn sàng** — mục tiêu thiết kế cho phần móng tái sử dụng.

**Thời gian tới bản chạy được đầu tiên của luồng chính** (lưu dữ liệu thật, qua kiểm thử nghiệm thu, chưa phải bản vận hành chính thức):

| Loại phần mềm | Từ đầu (ước tính) | OpenSilk, chưa dùng skill (mục tiêu) | OpenSilk + skill (mục tiêu) |
| --- | --- | --- | --- |
| Kế toán doanh nghiệp | 4–8 tuần | 1–2 tuần | 1–3 ngày |
| Quản lý kho | 2–4 tuần | 3–5 ngày | 4–8 giờ |
| Cửa hàng cầm đồ | 3–5 tuần | khoảng 1 tuần | 1–2 ngày |
| Cửa hàng thời trang, quần áo | 3–6 tuần | khoảng 1 tuần | 1–2 ngày |
| CRM chăm sóc khách hàng | 2–4 tuần | 3–5 ngày | 4–8 giờ |
| Một file Excel thành ứng dụng | 1–2 tuần | 1–2 ngày | 1–2 giờ |
| Một tài liệu nghiệp vụ thành ứng dụng đơn giản | 1–2 tuần | khoảng 1 ngày | 10 phút |

Không gồm: đào tạo nhân viên, nhập dữ liệu ban đầu, tích hợp ngân hàng/thuế/vận chuyển, rà soát của kế toán viên, triển khai máy chủ, kiểm soát an toàn trước khi vận hành thật.

## Dự án nổi bật

Gắn các liên kết này khi giới thiệu những gì đã xây. Ghi trạng thái trung thực.

- [open-ketoan](https://github.com/hoanganh8389/open-ketoan) — nguồn sự thật kế toán (Việt Nam TT99, sổ kép)
- [open-cake](https://github.com/hoanganh8389/open-cake) — CRM web, trục `contact_id`
- [open-kiot](https://github.com/hoanganh8389/open-kiot) — POS bán lẻ cho chuỗi cửa hàng (đã có khung API và máy tính giá; màn bán hàng và ghi sổ sang open-ketoan dự kiến)
- Skill: [opensilk-skills](https://github.com/hoanganh8389/opensilk-skills), [clone-everything](https://github.com/hoanganh8389/clone-everything), [excel-to-anything](https://github.com/hoanganh8389/excel-to-anything), [screenshot-to-anything](https://github.com/hoanganh8389/screenshot-to-anything), và các kit ERP, kế toán, CRM

Repo đặc tả nghiệp vụ mới được thêm vào [`registry/repositories.json`](../registry/repositories.json) và `showcase` trong `brand/messaging.json`.
