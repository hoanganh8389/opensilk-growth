# Cẩm nang thương hiệu: Sợi chỉ đỏ của nghiệp vụ (The Red Thread of Business)

[English](BRAND.md)

<!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — cẩm nang thương hiệu cho định vị liên thông kế toán -->

Open Backend trông ra sao và nói thế nào. Câu chữ lấy từ [`brand/messaging.json`](../brand/messaging.json); trang này không thành nguồn thứ hai. Màu, bố cục, mẫu là **đề xuất** tới khi chủ duyệt; không đổi logo hay font chính.

## 1. Kiến trúc thương hiệu

| Tầng | Tên | Vai |
| --- | --- | --- |
| Đơn vị phát hành | Bizcity | thiết kế, setup, tích hợp hệ thống doanh nghiệp |
| Hệ sinh thái | Bizcity Open | gia đình mã nguồn mở |
| Nền tảng | Open Backend (`open-silk`) | phần anh em không phải xây lại |
| Tin cậy kế toán | Open-Kế Toán | nơi duy nhất ghi sổ |
| Chuẩn ngữ nghĩa | Open Neuralese (bản nháp) | cách agent tìm, hiểu, dùng lại, kiểm chứng và phát triển tri thức, năng lực | <!-- [2026-12-15 05:40 PM Johnny Chu - Chu Hoàng Anh] ON-POS — owner direction 2026-12-15: Open Neuralese positioning -->
| Thư viện BA mã nguồn mở | Open BA (tên cũ Open Library) <!-- [2026-12-22 01:39 PM Johnny Chu - Chu Hoàng Anh] OPEN-BA — owner 2026-12-22: Open Library renamed Open BA --> | phần không phải viết lại hay nghiên cứu lại, phục vụ cho agent |
| Tài sản tri thức | Business Silk | phần không phải nghiên cứu lại |
| Cửa vào | AgentLess Skill | đường ngắn nhất mà an toàn, dùng hay không dùng Open Backend |

Open Neuralese luôn viết hai chữ, N hoa, là tên chuẩn ngữ nghĩa mở (thực thể `open-neuralese`) và giới thiệu kèm "bản nháp" cho tới khi bizcity-platform phát hành v1. Không được nói nó là giao tiếp tiềm ẩn gốc giữa các mô hình hay một chuẩn quốc tế. <!-- [2026-12-15 05:40 PM Johnny Chu - Chu Hoàng Anh] ON-POS — owner direction 2026-12-15: Open Neuralese positioning -->

Không đổi tên riêng hay entity ID để nhồi từ khoá. "Open Backend" là tên tìm kiếm, không phải thực thể thứ hai. Không trình bày Open Backend như một ERP nguyên khối, cũng không như framework chỉ để viết phần mềm kế toán.

<!-- [2026-12-31 11:12 PM Johnny Chu - Chu Hoàng Anh] NORTH-STAR -->
**Tầng đứng trên bảng này:** Ngôi sao Bắc Đẩu của hệ sinh thái BizCity (`BIZCITY-NORTH-STAR-2026-12-31`, [POSITIONING](POSITIONING.vi.md)). Bốn tầng không trộn: BizCity (sứ mệnh và hệ sinh thái) → Bizcity Open (họ mã mở) → Open Backend (nền kỹ thuật) → từng app. Hero bên dưới dành cho bề mặt lập trình viên và Agent; bề mặt cho chủ doanh nghiệp dẫn bằng quyền tự làm chủ công nghệ (`ecosystemStrategy.audiencePolicy`).

## 2. Thông điệp từ trên xuống

| Tầng | Câu |
| --- | --- |
| Hero <!-- [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — chủ chốt 2026-12-19: lớp kinh nghiệm --> | AI có trí thông minh. Silks trao cho AI kinh nghiệm. — OpenSilk, lớp kinh nghiệm mở cho AI. |
| Tầm nhìn | Bất kỳ ai cũng có thể dùng AI để tự xây dựng và sở hữu phần mềm tin cậy. |
| Phân loại hướng tới | Framework Neuralese mã nguồn mở tích lũy kinh nghiệm thực tế để AI xây phần mềm doanh nghiệp liên thông kế toán. |
| Giới thiệu (cái đang có) | Framework mã nguồn mở tích lũy kinh nghiệm nghiệp vụ thực tế thành Silks dùng lại được, để AI xây phần mềm doanh nghiệp liên thông kế toán trên một ERP Core, kèm Open Neuralese, chuẩn mở (bản nháp) giúp agent AI tìm, kiểm và dùng lại kinh nghiệm đó. |
| Chuẩn ngữ nghĩa | Open Neuralese là chuẩn ngữ nghĩa mở của chúng tôi, giúp agent AI tìm, hiểu, dùng lại, kiểm chứng và phát triển tri thức, năng lực nghiệp vụ. (bản nháp) |
| Điểm mạnh, khẩu hiệu | Agent Less. Build More. |
| Silks | Kinh nghiệm thực tế, hai loại: Business Silk (quy tắc, quyết định, ngoại lệ) và Trust Silk (bài học kỹ thuật, lỗi, bất biến, kiểm chứng). |
| Câu hỏi của ba Less | Tại sao phải trả tiền cho AI để giải quyết lại một vấn đề đã được giải quyết? |
| Ba Less | Less Rebuilding. Less Rewriting. Less Rediscovery. |
| Lý do | Sổ đúng. Dữ liệu của mình. |
| Câu tin cậy | Cùng AI xây dựng. Liên thông kế toán. Thiết kế hướng tới tin cậy. |
| Mục tiêu hỗ trợ | Bắt đầu với 90% đã hoàn tất: mục tiêu thiết kế cho phần nền móng dùng lại được. |

**Giới thiệu 30 giây.** Phần mềm bán hàng, mua hàng, xuất nhập kho rồi cũng phải vào một bộ sổ đúng, và bộ sổ đó nên là của anh em. Open Backend là nền tảng mã nguồn mở để cùng AI xây loại phần mềm đó: agent dùng lại nền móng, mã và tri thức nghiệp vụ đã có thay vì làm lại, còn anh em kiểm kết quả. Agent Less. Build More.

## 3. Giá trị và bằng chứng cần có

| Giá trị | Cơ chế | Bằng chứng cần trước khi nhận kết quả |
| --- | --- | --- |
| Less Rebuilding | framework: định danh, tenant, dữ liệu gốc, chứng từ, màn hình, đồng bộ | thời gian setup, số mã hạ tầng phải viết, nghiệm thu |
| Less Rewriting | Open BA: symbol, hợp đồng, đường import đúng | vết tái sử dụng, diff |
| Less Rediscovery | Silk Thread: quy tắc, ngoại lệ, quyết định, trỏ nguồn | token tra cứu, độ đúng, số vòng hỏi lại |
| Dual Trust | kiểm kỹ thuật cộng quy tắc sổ và nghiệp vụ | phạm vi kỹ thuật, nghiệm thu nghiệp vụ, đối soát |
| Kiểm chứng nhanh | test theo lô cách ly, ghi lại lượt chạy | thời gian thực, số pass / fail / skip khớp nhau |
| Làm chủ dữ liệu và công nghệ | mã nguồn mở, tự cài | giấy phép, xuất và khôi phục |
| Tri thức cộng dồn | chắt lọc, giữ còn đúng, dùng lại | benchmark nhiều vòng (hiện là giả thuyết) |

## 4. Giọng văn

Ngắn, thật, cụ thể, nói ngang hàng với anh em. Một nỗi đau thật, một ví dụ, một bước tiếp. Không thổi phồng "bầy agent", không đả kích nhà cung cấp, không bao giờ nói "AI làm đúng kế toán 100%".

Bài nào cũng trả lời: vấn đề là gì, vì sao Open Backend hợp, agent bớt làm gì, liên thông kế toán thế nào, tài sản nào được dùng lại, bằng chứng ở đâu, bắt đầu bằng cách nào.

## 5. Nhận diện hình ảnh (đề xuất)

| Token | Giá trị | Dùng |
| --- | --- | --- |
| Đỏ sợi chỉ | `#C62828` | sợi chỉ, mỗi hình một điểm nhấn |
| Trắng | `#FFFFFF` | nền |
| Đen mực | `#171717` | chữ |

- Tương phản đạt WCAG AA; không dùng màu làm dấu duy nhất cho trạng thái; hình nào cũng có chữ thay thế.
- Ít chữ, một hình một ý. Hero gồm: khẩu hiệu, một câu giới thiệu, ba Less, một nút hành động. Không nhồi badge hay điểm Trust lên màn đầu.
- Hình sợi chỉ: ý định nghiệp vụ → vibe coding → ứng dụng nghiệp vụ → kế toán (khi tiền, hàng, nghĩa vụ phát sinh) → bằng chứng → Business Silk → dùng lại. Không được đọc thành "app nào cũng ghi sổ".
- Banner: [`brand/assets/red-thread-banner.vi.svg`](../brand/assets/red-thread-banner.vi.svg) và [bản tiếng Anh](../brand/assets/red-thread-banner.svg), 1200×630.

## 6. Mẫu

| Loại | Kích thước | Điền |
| --- | --- | --- |
| Open Graph / banner README | 1200×630 | khẩu hiệu, câu giới thiệu, ba Less, sợi chỉ |
| Vuông mạng xã hội | 1080×1080 | một nỗi đau, một câu, một link |
| Slide nói chuyện | 1920×1080 | một tuyên bố kèm nguồn |
| Blog | — | vấn đề → hệ quả kế toán → một Less → các bước → bằng chứng và trạng thái → một lời mời |
| Infographic benchmark | 1200×630 | đề bài, nhánh, số lượt mỗi nhánh, tỉ lệ đạt, trung vị, độ lệch, ngày, commit. Chưa có kết quả thì chưa làm |

### Trang tài sản Business Silk

Mỗi trang một năng lực: vấn đề và ý định · quy tắc · ngoại lệ · hình quy trình (chỉ từ dữ liệu đã rà hoặc được phép) · ví dụ có số (khi đồng ý) · nguồn và phiên bản · trạng thái bằng chứng · chủ sở hữu và người đóng góp · lượt dùng lại (tự khai và đã kiểm, để riêng) · phụ thuộc · lần kiểm gần nhất · lời mời. Chưa công bố nội dung thì chỉ là thẻ: id, tóm tắt, link.

### Hồ sơ người đóng góp

Nhóm theo repo và chủ: số Silk ID khác nhau, lĩnh vực, dòng thời gian, lượt dùng lại tự khai và đã kiểm, bằng chứng, link nguồn. Tác giả, người duyệt, người mở PR, người merge là vai riêng; người merge không phải tác giả; chưa có chuẩn thì không gộp điểm; manifest đã ký không phải kiểm chứng độc lập.

## 7. Trạng thái nội dung

`draft` → `reviewed` (người có tên đã kiểm sự kiện và phần kế toán) → `approved` (chủ) → `published` (ghi URL và ngày). Sổ: [`content/registry.json`](../content/registry.json). Đăng bài là việc của người; không công cụ nào trong repo này tự đăng.
