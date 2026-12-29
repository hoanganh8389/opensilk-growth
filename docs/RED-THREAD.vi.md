# Sợi chỉ đỏ: sổ đúng, dữ liệu của mình

[English](RED-THREAD.md)

<!-- [2026-12-08 08:16 PM Johnny Chu - Chu Hoàng Anh] RED-THREAD — chủ 2026-12-08: open-silk là framework nền cho các repo của chủ; open-ketoan là repo hội tụ đủ Dual Trust, triển khai được vào thực tế, đúng vấn đề xã hội quan tâm về một phần mềm kế toán mở, tự chủ. Tài liệu init: nỗi đau phần mềm kế toán (có nguồn) → giá trị cốt lõi xuyên suốt cho marketing, SEO, GEO. -->

Trang này là **giá trị cốt lõi xuyên suốt** của mọi nội dung Open Backend và Bizcity Open: bài viết, landing page, README, video, bài nói, câu trả lời FAQ. Định vị và con số vẫn nằm ở [POSITIONING](POSITIONING.vi.md). Trang này trả lời câu hỏi đứng trước định vị: **vì sao một người phải quan tâm**. Bản máy đọc: [`brand/messaging.json › redThread`](../brand/messaging.json).

Trạng thái: v1, 2026-12-08. Chủ duyệt trong PR. Số liệu nghiên cứu có nguồn và ngày ở [§8](#8-nguồn). Trước khi trích lại một con số, đọc lại nguồn gốc.

## 1. Sợi chỉ đỏ trong một câu

> **Mọi phần mềm bán hàng, mua hàng, xuất nhập kho đều phải ghi vào một bộ sổ đúng chuẩn kế toán, và bộ sổ đó phải thuộc về chính doanh nghiệp.**

Ngắn: **Sổ đúng. Dữ liệu của mình.** · EN: **Correct books. Your own data.**

Sợi chỉ đỏ không thay khẩu hiệu. Nó là lý do đứng sau khẩu hiệu:

| Lớp | Câu | Vai trò |
| --- | --- | --- |
| Vì sao (sợi chỉ đỏ) | Sổ đúng. Dữ liệu của mình. | Nỗi đau chung của chủ doanh nghiệp, hộ kinh doanh, kế toán, dev |
| Cái gì (định vị) | Nền tảng mã nguồn mở để cùng AI xây phần mềm doanh nghiệp liên thông kế toán. Agent Less. Build More. | Lời hứa của Open Backend với người xây phần mềm |
| Tầm nhìn | Bất kỳ ai cũng có thể dùng AI để tự xây dựng và sở hữu phần mềm tin cậy. | Đích dài hạn |

Mọi nội dung đi theo một mạch: **nỗi đau thật (có nguồn) → vì sao cách cũ không giải được → Open Backend là nền móng → open-ketoan là nơi Dual Trust thành sự thật → anh em tự xây phần mềm của mình trên đó.**

### Sợi chỉ vẽ thành hình <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — chủ chốt 2026-12-14: trọng tâm là phần mềm doanh nghiệp liên quan kế toán -->

Ý định nghiệp vụ → vibe coding → ứng dụng nghiệp vụ → **kế toán** (khi tiền, hàng, nghĩa vụ phát sinh) → bằng chứng → Business Silk → dùng lại.

Đây là hình ảnh thương hiệu, không phải giao thức: không ép app nào ghi sổ, và không dính tới runtime hay Silk ID.

## 2. Hai vai: Open Backend là nền móng, open-ketoan là bằng chứng

| | Open Backend ([open-backend](https://github.com/hoanganh8389/open-backend)) | Open-Kế Toán ([open-ketoan](https://github.com/hoanganh8389/open-ketoan)) |
| --- | --- | --- |
| Là gì | Framework nền cho mọi repo của Bizcity: tenant, người dùng, phân quyền, dữ liệu gốc, chứng từ, đồng bộ, vòng đời module. Không làm chủ nghiệp vụ nào. | Ứng dụng kế toán mở chạy trên Open Backend: chứng từ, sổ sách, tồn kho, giá vốn, công nợ. Hội tụ đủ **Dual Trust**: tin cậy kỹ thuật (từ Open Backend) và tin cậy nghiệp vụ, kế toán (của chính nó). |
| Nói với ai | Anh em dev, người dựng phần mềm bằng AI | Chủ doanh nghiệp, hộ kinh doanh, kế toán, và dev cần một lõi kế toán để ghi sổ vào |
| Câu dẫn | "Đừng để AI xây lại nền móng." | "Phần mềm kế toán mở, tự chủ: sổ đúng, dữ liệu của mình." |
| Vì sao xã hội quan tâm | Ai cũng có thể dùng AI làm phần mềm; câu hỏi là phần mềm đó có tin được không | Năm 2026 hàng triệu hộ kinh doanh, doanh nghiệp nhỏ phải tự ghi sổ, tự kê khai; câu hỏi là dùng phần mềm gì, dữ liệu nằm ở đâu, ai sở hữu |

Quy tắc kể chuyện: **nói về Open Backend bằng open-ketoan.** Một framework khó hình dung; một bộ sổ kế toán đúng, mở, tự cài được thì ai cũng hiểu. Khi giới thiệu Open Backend, đưa open-ketoan ra làm ví dụ đầu tiên của những gì nền móng làm được.

<!-- [2026-12-09 10:24 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP --> **Dẫn đầu ở đâu trước:** chuỗi bán lẻ. Sợi chỉ đỏ là lý do; [RETAIL-LEADERSHIP](RETAIL-LEADERSHIP.vi.md) là ngành, ba trụ cột và bằng chứng mỗi tuyên bố cần.

## 3. Bản đồ nỗi đau (nghiên cứu 2026-12-08)

Mỗi nỗi đau ghi: bằng chứng, ai đau, câu trả lời **đã có** của chúng ta, và phần **chưa có** (không được nói là có).

### Đ1. 2026: luật kế toán đổi, phần mềm phải đổi theo

- **Bằng chứng:** Thông tư 99/2025/TT-BTC thay Thông tư 200/2014/TT-BTC, áp dụng từ 01/01/2026 cho mọi doanh nghiệp. Doanh nghiệp được tự thiết kế hệ thống kế toán của mình thay vì bắt buộc theo mẫu cứng; "Báo cáo tình hình tài chính" thay "Bảng cân đối kế toán"; danh mục tài khoản, mẫu chứng từ, sổ, báo cáo đều ở phụ lục mới (KPMG, LuatVietnam). Doanh nghiệp lo rủi ro tuân thủ trong giai đoạn chuyển tiếp (VnEconomy).
- **Ai đau:** kế toán, chủ doanh nghiệp, mọi nhà làm phần mềm có phần kế toán.
- **Đã có:** open-ketoan có gói định khoản theo ngành, gói mẫu TT99 thương mại; định khoản là dữ liệu khai báo, không viết cứng trong mã.
- **Chưa có / không nói:** "đạt chuẩn TT99 toàn bộ", "đủ báo cáo tài chính theo TT99" khi chưa có bằng chứng kiểm cho từng báo cáo.

### Đ2. Hộ kinh doanh hết thuế khoán: từ "nộp khoán" sang "tự ghi sổ"

- **Bằng chứng:** Nghị quyết 198/2025/QH15 bỏ thuế khoán từ 01/01/2026; hộ kinh doanh tự kê khai, tự tính, tính thuế theo doanh thu thực tế, dựa trên sổ sách và hoá đơn, chứng từ (VOH, VCCI, Thư viện pháp luật). Nghị quyết 68-NQ/TW ghi khoảng 940.000 doanh nghiệp và hơn 5 triệu hộ kinh doanh, mục tiêu 2 triệu doanh nghiệp năm 2030. Hoá đơn điện tử khởi tạo từ máy tính tiền bắt buộc với hộ doanh thu từ 1 tỷ đồng/năm từ 01/06/2025 (Nghị định 70/2025/NĐ-CP); đến tháng 7/2025 mới khoảng 1% trong 3,6 triệu hộ áp dụng (Cục Thuế, qua VnEconomy). Ngưỡng miễn thuế đang được hướng dẫn bằng văn bản mới (Nghị định 68/2026/NĐ-CP); các nguồn báo chí chưa thống nhất, **không trích ngưỡng khi chưa đọc văn bản gốc**.
- **Ai đau:** hơn 5 triệu hộ kinh doanh, phần lớn chưa từng ghi sổ.
- **Đã có:** lõi ghi sổ kép, tự cài bằng Docker, miễn phí.
- **Chưa có / không nói:** xuất hoá đơn điện tử, máy bán hàng kết nối máy tính tiền, chế độ kế toán riêng cho hộ kinh doanh. Nói là **đang làm / dự kiến** khi có dòng việc thật trong roadmap; còn lại không nói.

### Đ3. Bán hàng một nơi, kế toán một nẻo: nhập hai lần, cuối tháng đối chiếu

- **Bằng chứng:** khi bán hàng và kế toán dùng hai hệ thống, kế toán phải nhập lại đơn hàng, danh mục khách và hàng bị trùng, tồn kho và công nợ không khớp, cuối kỳ mất hàng giờ đối chiếu. Chính các nhà cung cấp lớn viết về vấn đề này (MISA AMIS, nhiều bài).
- **Ai đau:** kế toán, chủ cửa hàng, dev phải viết cầu nối.
- **Đã có:** một bộ dữ liệu gốc dùng chung (Open Backend), mọi nghiệp vụ bán, mua, kho ghi vào sổ kép qua một cửa (open-ketoan). Hợp đồng mở để POS, CRM của bên khác ghi sổ vào.
- **Chưa có / không nói:** "không bao giờ phải đối chiếu". Nói đúng: **cùng một nguồn dữ liệu, ít chỗ phải đối chiếu hơn**.

### Đ4. Thuê bao, theo đầu người, và bị khoá dữ liệu

- **Bằng chứng:** giá niêm yết một gói phần mềm kế toán phổ biến cho doanh nghiệp nhỏ là 6.150.000đ/năm, thêm 2.050.000đ cho mỗi người dùng/năm (MISA SME, giá niêm yết khi tra 08/12/2026). Nhiều chủ doanh nghiệp nhỏ thấy chi phí không nhỏ so với lợi ích. Rủi ro lớn nhất khi đổi phần mềm là không xuất được dữ liệu hoặc bị khoá dữ liệu. Trên thế giới, khảo sát lãnh đạo tài chính: 44% gặp phí ẩn, 14% bị tăng giá đột ngột, 81% chuyển sang lựa chọn rẻ hơn vì tăng giá (Accounting Today).
- **Ai đau:** chủ doanh nghiệp, hộ kinh doanh.
- **Đã có:** GPL-2.0-or-later, 0đ bản quyền phần mềm (máy chủ, triển khai và vận hành tính riêng), tự cài trên máy chủ của mình, dữ liệu nằm trong CSDL của chính doanh nghiệp (PostgreSQL), mã nguồn mở để ai cũng đọc được cách tính. <!-- [2026-12-27 10:27 PM Johnny Chu - Chu Hoàng Anh] CLAIMS-FREE-U — nói rõ chi phí máy chủ tính riêng (regex mới bắt được "0đ" viết liền) -->
- **Không nói:** "miễn phí hoàn toàn". Mã nguồn mở không đồng nghĩa không tốn hạ tầng, triển khai, vận hành (README open-silk đã ghi). Không nêu tên đối thủ trong nội dung công kích.

### Đ5. Dữ liệu tài chính là mục tiêu tấn công, và giờ có luật

- **Bằng chứng:** Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 và Nghị định 356/2025/NĐ-CP có hiệu lực từ 01/01/2026; nhiều doanh nghiệp còn lúng túng về biện pháp kỹ thuật. Năm 2025 Việt Nam ghi nhận khoảng 552.000 cuộc tấn công mạng, ít hơn 2024 nhưng 52,3% cơ quan, doanh nghiệp xác nhận bị thiệt hại (2024: 46,15%); trọng tâm chuyển từ mã hoá tống tiền sang đánh cắp dữ liệu (NCA, qua VCCI, Nhân Dân).
- **Ai đau:** chủ doanh nghiệp, người phụ trách IT.
- **Đã có:** tin cậy kỹ thuật của Open Backend: phân quyền theo vai, tách dữ liệu theo công ty, nhật ký, tự host; giám sát Prometheus / Grafana / Loki trong open-ketoan.
- **Không nói:** "an toàn tuyệt đối", "tuân thủ Luật Bảo vệ dữ liệu cá nhân". Nói đúng: **tự host, tự giữ dữ liệu, có sẵn phân quyền và nhật ký**.

### Đ6. AI viết phần mềm rất nhanh, nhưng hay sai sổ

- **Bằng chứng:** một bài thử của nhà cung cấp phần mềm kế toán AI cho thấy cả 19 mô hình đều làm sai ít nhất 1/3 trong 101 việc kế toán, yếu nhất ở đối chiếu ngân hàng và khoá sổ cuối tháng (DualEntry, qua CFO.com; chưa có bên độc lập lặp lại). Một bút toán cân vẫn có thể sai tài khoản, sai ngày, sai đơn vị. Các bên đồng ý biện pháp: luật kế toán kiểm bằng mã ngoài mô hình, giữ nguyên bút toán gốc và sửa bằng bút toán đảo, có dấu vết kiểm toán.
- **Ai đau:** anh em dev đang vibe code app bán hàng, kho, CRM; chủ doanh nghiệp dùng app đó.
- **Đã có:** đúng các biện pháp đó trong open-ketoan: **sổ cái chỉ thêm** (sai thì đảo, không xoá), luật ghi sổ kiểm trong lõi, **AI chỉ được đề xuất chứng từ / bút toán nháp, luôn chờ người duyệt**. Đây là câu chuyện mạnh nhất và độc đáo nhất của chúng ta: *AI-native, nhưng AI không được vượt luật kế toán.*
- **Không nói:** "AI không thể sai". Nói đúng: **AI sai thì sổ không bị sai theo**, vì AI không ghi thẳng vào sổ.

### Đ7. Nhà nước sẽ cấp phần mềm kế toán dùng chung: câu hỏi về tính mở

- **Bằng chứng:** Nghị định 20/2026/NĐ-CP (15/01/2026), Điều 10: Nhà nước hỗ trợ cung cấp miễn phí nền tảng số, phần mềm kế toán dùng chung tích hợp hoá đơn điện tử và chữ ký số cho doanh nghiệp nhỏ, siêu nhỏ, hộ và cá nhân kinh doanh; Bộ Tài chính tổ chức thuê, mua sắm; phần mềm phải đáp ứng yêu cầu nghiệp vụ kế toán tối thiểu (khoản 4) (LSVN, VOH, Cần Thơ PBGDPL; chưa đối chiếu toàn văn).
- **Vì sao quan trọng:** khi hàng triệu đơn vị dùng một phần mềm kế toán dùng chung, câu hỏi xã hội là: cách tính có minh bạch không, dữ liệu thuộc về ai, đổi nhà cung cấp có mang dữ liệu đi được không. Một lõi kế toán **mở mã nguồn, đọc được cách tính, tự host được** là câu trả lời tự nhiên.
- **Không nói:** "open-ketoan được Nhà nước chọn", "đáp ứng Nghị định 20". Chỉ nói **vì sao kế toán dùng chung nên mở**; mọi tuyên bố đáp ứng yêu cầu tối thiểu phải có bảng đối chiếu từng yêu cầu kèm bằng chứng.

### Đ8. Doanh nghiệp nhỏ không có phòng kế toán

- **Bằng chứng (yếu hơn, nguồn nhà cung cấp):** doanh nghiệp nhỏ thường không có bộ phận kế toán chuyên nghiệp, chủ kiêm nhiệm hoặc thuê dịch vụ.
- **Đã có:** định khoản khai báo sẵn theo gói ngành; nghiệp vụ hằng ngày (bán, mua, thu, chi) tự sinh bút toán; kế toán dịch vụ đọc cùng một bộ sổ.
- **Không nói:** "không cần kế toán".

## 4. Ngôi nhà thông điệp

**Mái nhà:** Sổ đúng. Dữ liệu của mình.

| Trụ | Sổ đúng | Dữ liệu của mình | Xây nhanh với AI |
| --- | --- | --- | --- |
| Lời hứa | Mọi nghiệp vụ ghi vào sổ kép theo chuẩn kế toán Việt Nam; sai thì đảo, không xoá | Mã nguồn mở, tự cài, dữ liệu trong CSDL của anh em; đổi nhà cung cấp không mất dữ liệu | Bắt đầu với 90% đã hoàn tất; AI chỉ viết phần nghiệp vụ riêng |
| Vế Dual Trust | Tin cậy nghiệp vụ & kế toán (open-ketoan) | Tin cậy kỹ thuật (Open Backend) | Cả hai, cho mọi app xây trên nền |
| Bằng chứng đã có | Sổ cái chỉ thêm; gói định khoản TT99 thương mại; AI chỉ đề xuất nháp chờ duyệt | GPL-2.0-or-later; Docker tự cài; phân quyền, tách công ty, nhật ký, giám sát | Agent Skills cho Claude Code, Cursor, Codex, Gemini CLI; Clone Everything |
| Nỗi đau trả lời | Đ1, Đ3, Đ6, Đ8 | Đ4, Đ5, Đ7 | Đ2, Đ6 |
| Từ khoá chính | phần mềm kế toán Thông tư 99 · sổ kép cho app AI | phần mềm kế toán mã nguồn mở · tự chủ dữ liệu | build accounting software with AI · Start with 90% done |

## 5. Mỗi người nghe, một góc

| Người nghe | Nỗi đau dẫn vào | Câu chính | Hành động mời |
| --- | --- | --- | --- |
| Chủ doanh nghiệp, hộ kinh doanh | Đ2, Đ4, Đ5 | "Từ 2026 anh chị phải tự ghi sổ. Ghi vào bộ sổ của chính mình, không phải thuê theo đầu người." | Xem bizcity.vn, tự cài hoặc dùng đối tác triển khai |
| Kế toán | Đ1, Đ3, Đ8 | "Một bộ sổ, mọi phần mềm bán hàng ghi vào cùng một chỗ. Sai thì có bút toán đảo, không ai xoá được lịch sử." | Đọc gói định khoản, thử bản demo |
| Anh em dev | Đ6, Đ3 | "AI viết app bán hàng trong một buổi chiều. Để sổ đúng, cho app ghi vào open-ketoan, đừng để AI tự chế kế toán." | Star Open Backend, chạy Clone Everything |
| Hiệp hội, nhà quản lý, báo chí | Đ7, Đ2 | "Kế toán dùng chung cho hàng triệu hộ nên mở: đọc được cách tính, dữ liệu thuộc về người dùng." | Đọc tuyên ngôn, liên hệ hợp tác Hub |

## 6. SEO và GEO

### Từ khoá (thêm vào `registry/keywords.json › accounting › supporting`)

phần mềm kế toán mã nguồn mở · phần mềm kế toán miễn phí tự cài · phần mềm kế toán Thông tư 99 · sổ sách kế toán hộ kinh doanh bỏ thuế khoán · phần mềm bán hàng liên thông kế toán · open source accounting software Vietnam · append-only ledger for AI agents.

Cụm "hoá đơn điện tử máy tính tiền" **chưa** dùng làm từ khoá đích cho tới khi có tính năng.

### Cụm nội dung (topic cluster) trên bizcity.vn

| Trang trụ | Bài vệ tinh (mỗi bài một nỗi đau, kết bằng sợi chỉ đỏ) |
| --- | --- |
| Phần mềm kế toán mở, tự chủ (open-ketoan) | Thông tư 99 thay Thông tư 200: phần mềm kế toán cần đổi gì (Đ1) · Hộ kinh doanh hết thuế khoán: bắt đầu ghi sổ từ đâu (Đ2) · Vì sao bán hàng và kế toán phải chung một sổ (Đ3) · Mang dữ liệu kế toán theo khi đổi phần mềm (Đ4) · Kế toán dùng chung nên mở mã nguồn (Đ7) |
| Open Backend cho dev | Để AI viết app bán hàng mà sổ vẫn đúng (Đ6) · Sổ cái chỉ thêm và bút toán đảo: giải thích cho dev · Cho POS / CRM ghi sổ vào open-ketoan trong 4 bước |

Mỗi bài: tiêu đề chứa từ khoá; đoạn đầu trả lời thẳng câu hỏi trong 2–3 câu (để công cụ AI trích được); một bảng hoặc danh sách; nguồn có ngày; FAQ ở cuối (`FAQPage` khi FAQ hiện trên trang, [GEO §8](GEO.vi.md)); liên kết về open-ketoan và Open Backend.

### GEO

- Câu trả lời FAQ trong README (`messaging.json › faq`) giữ sợi chỉ đỏ: câu "Có làm được kế toán Việt Nam không?" là chỗ open-ketoan xuất hiện.
- Bộ câu hỏi đo ([`registry/geo-prompts.json`](../registry/geo-prompts.json), PR #36) đã có các câu về thay MISA, TT99, hộ kinh doanh, sổ kép cho app AI. Khi đổi bộ ở mốc đo sau, thêm câu cho Đ2 (bỏ thuế khoán), Đ5 (dữ liệu kế toán tự host) và Đ7 (phần mềm kế toán dùng chung mở).
- Thực thể: giữ đúng tên **Open Backend** (framework) và **Open-Kế Toán / open-ketoan** (ứng dụng kế toán) như [`registry/entities.json`](../registry/entities.json); không gọi open-ketoan là "framework kế toán" trong nội dung mới, để công cụ AI không nhầm hai thực thể.

## 7. Phép thử sợi chỉ đỏ (mọi nội dung trước khi đăng)

1. Nội dung có chạm ít nhất một nỗi đau trong §3 không?
2. Có quay về **sổ đúng** hoặc **dữ liệu của mình** không?
3. Mọi năng lực nhắc tới đều **đã có** (hoặc ghi rõ dự kiến) chưa?
4. Mọi con số có nguồn và ngày, con số mục tiêu có chữ "mục tiêu" chưa ([POSITIONING](POSITIONING.vi.md))?
5. Có liên kết về open-ketoan (sổ đúng) và Open Backend (nền móng) không?

Trả lời "không" ở câu 3 hoặc 4: không đăng.

## 8. Nguồn

Truy cập 2026-12-08. Phần lớn là báo chí và trang của nhà cung cấp phần mềm; con số pháp lý đối chiếu văn bản gốc trước khi trích.

- Thông tư 99/2025/TT-BTC: [KPMG Việt Nam](https://kpmg.com/vn/vi/home/phan-tich-chuyen-sau/2025/11/key-changes-in-vietnamese-accounting-system-for-enterprises.html) · [LuatVietnam](https://luatvietnam.vn/thue-phi-le-phi/diem-moi-cua-thong-tu-99-ve-che-do-ke-toan-doanh-nghiep-565-105064-article.html) · [VnEconomy](https://vneconomy.vn/doanh-nghiep-lo-gap-nan-rui-ro-tuan-thu-giua-che-do-ke-toan-cu-va-moi.htm)
- Bỏ thuế khoán: [VOH](https://voh.com.vn/kinh-te/tu-112026-chinh-thuc-bo-thue-khoan-chuyen-sang-ke-khai-thue-642709.html) · [VCCI](https://www.vcci.com.vn/tin-tuc/xoa-bo-thue-khoan-nhung-diem-quan-trong-ho-kinh-doanh-can-luu-y) · [Thư viện pháp luật](https://thuvienphapluat.vn/hoi-dap-phap-luat/quy-dinh-moi-ve-bo-thue-khoan-ho-kinh-doanh-tu-112026-the-nao-138066106.html)
- Nghị quyết 68, số doanh nghiệp và hộ kinh doanh: [Nhân Dân](https://nhandan.vn/post-886027.html) · [VietNamNet](https://vietnamnet.vn/mot-nam-nghi-quyet-68-vi-sao-muc-tieu-2-trieu-doanh-nghiep-van-con-rat-xa-2515971.html)
- Hoá đơn điện tử từ máy tính tiền, Nghị định 70/2025: [VnEconomy](https://vneconomy.vn/chay-nuoc-rut-ap-dung-hoa-don-dien-tu-voi-ho-va-ca-nhan-kinh-doanh.htm) · [VCCI](https://www.vcci.com.vn/tin-tuc/ho-ca-nhan-kinh-doanh-chu-dong-ra-soat-doanh-thu-ap-dung-hoa-don-dien-tu-tu-may-tinh-tien)
- Bán hàng và kế toán rời nhau: [MISA AMIS](https://amis.misa.vn/1188/bat-cap-khi-ke-toan-voi-ban-hang-khong-lien-ket/) · [MISA AMIS, danh mục trùng](https://amis.misa.vn/284293/ke-toan-kinh-doanh-trung-danh-muc/)
- Chi phí và khoá dữ liệu: [MISA SME, bảng giá](https://sme.misa.vn/) · [Accounting Today](https://www.accountingtoday.com/news/finance-cpas-see-hidden-fees-price-hikes-in-software) · [Capterra](https://www.capterra.com/resources/switching-accounting-software-problems-risks/)
- Dữ liệu và an ninh mạng: [VnEconomy, Luật BVDLCN](https://vneconomy.vn/nhung-diem-moi-trong-luat-bao-ve-du-lieu-ca-nhan-tu-112026.htm) · [PwC Việt Nam](https://www.pwc.com/vn/vn/publications/legal-news-brief/250811-personal-data-protection-law.html) · [VCCI, an ninh mạng 2025](https://www.vcci.com.vn/news/an-ninh-mang-viet-nam-2025-giam-so-luong-nhung-gia-tang-thiet-hai)
- AI và kế toán: [CFO.com](https://www.cfo.com/news/the-best-ai-model-still-fails-1-in-5-accounting-tasks-Claude-Opus-OpenAI-GPT/818100/) · [DualEntry](https://www.dualentry.com/blog/ai-still-fails-one-third-of-real-accounting-tasks) · [Modern Treasury](https://www.moderntreasury.com/journal/how-well-do-llms-know-double-entry-accounting) · [Programming Insider](https://programminginsider.com/when-ai-can-write-to-the-ledger-five-controls-every-small-business-needs/)
- Nghị định 20/2026, phần mềm kế toán dùng chung: [LSVN](https://lsvn.vn/mien-phi-phan-mem-ke-toan-cho-ho-kinh-doanh-a168563.html) · [VOH](https://voh.com.vn/phap-luat/ho-kinh-doanh-duoc-dung-phan-mem-ke-toan-tich-hop-mien-phi-647082.html) · [Cần Thơ PBGDPL](https://pbgdpl.cantho.gov.vn/quy-dinh-ho-tro-nghien-cuu-phat-trien-va-ung-dung-khoa-hoc-cong-nghe-doi-moi-sang-tao-va-chuyen-doi-so-va-ho-tro-cung-cap-mien-phi-cac-nen-tang-so-phan-mem-ke-toan-dung-chung-cho-doanh-nghiep-nho-sieu-nho-ho-kinh-doanh-va-ca-nhan-kinh-doanh)
