# Chuẩn README cho mọi repo của Bizcity Open / OpenSilk

[English](README-STANDARD.md) · **Tiếng Việt**

<!-- [2026-12-07 11:52 PM Johnny Chu - Chu Hoàng Anh] README-STANDARD — chủ 2026-12-07: mọi README nói với anh em dev và chủ doanh nghiệp trẻ muốn tự chủ phần mềm; tám mục cố định; bỏ câu chú thích "(90% là mục tiêu…)" cạnh câu chính -->

Trang này là chuẩn bắt buộc cho README của **100% repo chủ dự án làm** (công khai lẫn riêng tư, trừ fork, repo lưu trữ, repo rỗng). Repo người khác dựng từ kit hay skill (profile `business`) không bắt buộc.

## Mình viết cho ai

- **Anh em dev** muốn viết phần mềm cho doanh nghiệp nhanh, có AI hỗ trợ, mà không phải tự dựng lại nền móng.
- **Chủ doanh nghiệp trẻ** muốn tự chủ phần mềm, dữ liệu và công nghệ của mình, không bị khoá vào một nhà cung cấp.

Không viết cho nhà đầu tư, không viết kiểu thông cáo báo chí.


## Agent Less đi đầu <!-- [2026-12-14 12:20 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — chủ chốt 2026-12-13: Agent Less và ba Less dẫn đầu mọi truyền thông -->

- Mọi README trong hệ sinh thái có khối sinh `value` ở gần đầu: tagline, ba Less, và dòng **"Repo này — Less …"** nói repo góp gì (`registry/repositories.json › agentLess`). Nỗi đau và sản phẩm riêng của repo vẫn đi trước bằng lời của repo; repo nghiệp vụ không chép lại open-silk.
- <!-- [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — chủ chốt 2026-12-19: lớp kinh nghiệm --> **Ba repo nền tảng (open-silk, opensilk-growth, bizcity-platform)** hiện hero kinh nghiệm trong khối sinh `campaign`: AI có trí thông minh. Silks trao cho AI kinh nghiệm. → Silk thật của Open-Kế toán → ba Less. Mọi repo khác giữ KILL SAAS NOW ở đó. Nguồn: `brand/messaging.json › silkExperience`. Ở open-silk, hero chính là H1 (`# AI HAS INTELLIGENCE. SILKS GIVE IT EXPERIENCE.`, bản Việt `# AI CÓ TRÍ THÔNG MINH. SILKS TRAO CHO AI KINH NGHIỆM.`) nằm dưới ảnh Agent Less, khối sinh không lặp lại (`silkExperience.heroInTitle`). <!-- [2026-12-19 07:11 PM Johnny Chu - Chu Hoàng Anh] EXP — chủ chốt 2026-12-19 -->
- **open-backend (khoá registry `open-silk`) là ngoại lệ** <!-- [2027-01-01 11:55 AM Johnny Chu - Chu Hoàng Anh] README-DEV-FRAMEWORK — chủ 2027-01-01 --> và theo khung open-kiot, viết cho lập trình viên: H1 là hero, câu tầm nhìn, câu phân loại và câu công nghệ (TypeScript, Node.js, PostgreSQL), lời chủ dự án, khối `campaign`, rồi khác gì · chọn cách sử dụng · bắt đầu · tính năng và tiến độ · giới hạn bản xem trước · dành cho AI Agent · tìm hiểu thêm, `footer` và `contact`. Phần dài (pitch, capabilities, FAQ, scoreboard) nằm ở `docs/OVERVIEW.vi.md` của repo đó. Tám phần bên dưới vẫn áp dụng cho mọi repo lập trình viên khác.
- Fork và repo nghiệp vụ người khác dựng từ kit không bị chèn thông điệp.

## Số và so sánh phải kèm trạng thái <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — chủ chốt 2026-12-14: trọng tâm là phần mềm doanh nghiệp liên quan kế toán -->

**Nói lợi ích trước không có nghĩa là giấu giới hạn quan trọng.** Con số hay so sánh nào người ta trích riêng được (tiêu đề, khẩu hiệu, đoạn đăng mạng, câu FAQ, mô tả repo) phải kèm trạng thái ngay trên cùng dòng ("mục tiêu", "dự kiến"), không thì bỏ. Luật này đứng trên "không câu nào gây hoài nghi".

## Giọng văn

- Nói chuyện với anh em dev như đồng nghiệp: câu ngắn, văn xuôi, tự nhiên. Tiếng Việt gọi "anh em"; tiếng Anh nói thẳng với "you", developer to developer.
- Luôn quay về bốn lợi ích: anh em **chủ động, tự chủ**; **tiết kiệm thời gian**; **tiết kiệm token**; **đóng gói và đưa lên chạy nhanh**.
- Bớt thuật ngữ ở phần đầu. Thuật ngữ (kernel, contract, idempotency…) để ở phần kỹ thuật bên dưới.
- Câu chủ dự án đã viết thì dùng nguyên văn, không viết lại.
<!-- [2026-12-08 12:14 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — chủ 2026-12-08: không đưa cảnh báo nội bộ lên README; growth viết như người làm marketing nhiều chục năm -->
- **Viết như người làm marketing nhiều chục năm.** Mở bằng cái người đọc được, nói tự tin, ngắn gọn. Trung thực nằm ở chỗ chọn nói gì, không phải ở việc in lời cảnh báo: không bao giờ nói điều chưa đúng (không "đã kiểm chứng", không trình bày tính năng dự kiến như đã có), còn lại thì không nhắc.
- **Không đưa ghi chú nội bộ lên README.** Không "trạng thái thật, đọc trước khi trích dẫn", không `unverified`, không "không phải chứng nhận / tạm tính / chuẩn nội bộ, không phải kiểm toán pháp lý", không "dùng X không tự biến app thành đáng tin". Trạng thái tin cậy nằm ở `docs/geo.json` và `docs/DUAL-TRUST.md`; luật cho đội nằm ở AGENTS.md và tài liệu luật.
<!-- [2026-12-08 12:20 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — chủ 2026-12-08: không câu nào gây hoài nghi cho anh em dev -->
- **Không câu nào làm anh em dev hoài nghi.** Không "chưa xác minh", "chưa có báo cáo / bằng chứng", "không bảo đảm", "kết quả thật tuỳ phạm vi", không hàng "Không làm" kiểu phòng thủ. Nói điều anh em được; ranh giới viết thành lợi ích ("không phải tự viết sổ sách"). Việc chưa xong ghi "dự kiến" ở lộ trình là đủ, không xin lỗi.
- Không chèn câu chú thích kiểu "(90% là mục tiêu, chưa phải kết quả đo.)" cạnh câu chính hay khẩu hiệu. Nhãn "mục tiêu / target" chỉ ghi **một lần** ở mục số liệu (mục 3) hoặc khối chân trang tự sinh. Audit vẫn đạt vì nó kiểm cả tệp.
- Vẫn giữ chính sách số liệu (`brand/messaging.json › claimsPolicy`): không nêu phần trăm tiết kiệm, không nêu bội số tốc độ (danh sách ở `claimsPolicy.forbidden`), không nói đã đạt Dual Trust khi `docs/geo.json` chưa `verified`.

## Ngôn ngữ từng repo

| Repo | README.md | Bản kia |
| --- | --- | --- |
| open-silk, opensilk-*, kit và skill quốc tế | tiếng Anh | `README.vi.md` |
| open-ketoan, open-cake, open-kiot, open-hub (bản địa) | tiếng Việt | `README.en.md` |

Hai bản cùng giọng, cùng tám mục, đổi cùng một PR.

## Tám mục, theo thứ tự

| # | Mục | Phải có | Không được |
| --- | --- | --- | --- |
| 1 | **Mở đầu nói với anh em dev** | một câu định vị (repo này giúp anh em làm gì), 2–4 câu văn xuôi về lợi ích: chủ động, tiết kiệm thời gian, tiết kiệm token, đóng gói nhanh; "Bắt đầu với 90% đã hoàn tất" là tuyên bố, không ghi "(mục tiêu)" (chủ chốt 2026-12-22); nói rõ repo giúp gì cho phần mềm liên thông kế toán | câu chú thích cạnh khẩu hiệu, đoạn văn dài đầy thuật ngữ |
| 2 | **Nỗi đau và vì sao Dual Trust** | nỗi đau thật của anh em (AI viết app nhanh nhưng số liệu, quyền, nâng cấp chưa chắc đúng); Dual Trust: chuẩn kỹ thuật (OpenSilk Core) + chuẩn nghiệp vụ (Business Specs + Open-Kế Toán) giúp anh em thế nào; bảng hai trục trích `brand/messaging.json › dualTrust` | khẳng định đã kiểm chứng khi chưa `verified`; ghi chú trạng thái, lời cảnh báo |
| 3 | **Số liệu tiết kiệm** | bảng thời gian tới bản chạy được (`timeTargets`, trích cả bảng), số đo thật có ngày và nguồn (ví dụ Trust Scoreboard, số test), nhãn "mục tiêu / target" một lần ở đây | trích lẻ một ô, "% tiết kiệm", số không nguồn |
| 4 | **Chạy thử nhanh, demo** | ≤ 3 lệnh chạy được hôm nay, hoặc link demo; ghi rõ cần gì (Docker, Node…); phần chưa có ghi "dự kiến" | lệnh có chỗ giữ chỗ chưa thay, hướng dẫn dài trước khi chạy được |
| 5 | **Trụ cột đã có để anh em yên tâm** | danh sách trụ cột / năng lực **đã có**, mỗi cái kèm trạng thái thật (có / một phần / dự kiến) và link tới mã hoặc tài liệu | trình bày cái dự kiến như cái đã có |
| 6 | **Skill đi kèm và cách dùng** | skill liên quan (Clone Everything, Excel to Anything, Screenshot to Anything, kit…), mỗi skill một dòng "dùng khi…" + một prompt hoặc lệnh mẫu | danh sách skill không có cách dùng |
| 7 | **Các repo liên quan** | repo trong hệ sinh thái liên quan tới repo này (khối `ecosystem` sinh tự động, hoặc bảng tay ngắn) | link chết, repo chưa công khai |
| 8 | **Liên hệ** | khối `<!-- opensilk:contact:start/end -->` sinh tự động, nằm dưới footer | viết tay trong marker |

Phần kỹ thuật sâu (kiến trúc, hợp đồng, vận hành, đóng góp, giấy phép) đặt **sau mục 7**, trước footer và liên hệ. Mục 1–6 phải đọc xong trong khoảng 2 phút.

## Khuôn viết cho chủ doanh nghiệp (repo sản phẩm) <!-- [2026-12-31 11:56 PM Johnny Chu - Chu Hoàng Anh] README-OWNER-FIRST — chủ 2026-12-31 -->

Áp cho open-ketoan, open-cake, open-kiot, open-crm, open-pos. Các README này nói với chủ cửa hàng và chủ doanh nghiệp, không nói với dev. Khuôn này thay tám mục ở trên: không mở đầu bằng Agent Less, không có mục nỗi đau hay tiết kiệm.

**Tệp.** `README.md` tiếng Việt, `README.en.md` tiếng Anh, liên kết qua lại, sửa trong cùng PR.

**Khung, đúng thứ tự.**

```text
# <Tên sản phẩm>
**Tiếng Việt** · [English](README.en.md)
*<dòng tầm nhìn, brand/messaging.json › ecosystemStrategy>*
> <thư của chủ dự án, nguyên văn, ký kèm điện thoại và email>
**<định vị: là gì, cho ai>**
<chạy độc lập thì làm được gì>
<trang sản phẩm> · <bắt đầu>
> **Trạng thái.** <cái gì chạy được, cái gì chưa, cái gì chưa kiểm>

## Khác gì …
## Chọn cách sử dụng       (bảng: cách · được gì · trạng thái · hướng dẫn; chạy độc lập trước)
## Bắt đầu sử dụng         (lệnh chạy được hôm nay)
## Tính năng và tiến độ
## Tìm hiểu thêm và tham gia (tài liệu, giấy phép, báo lỗi)
```

**Quy tắc.**

- Tối đa sáu mục `##`; nhắm 600–900 từ mỗi bản. Kiến trúc, hợp đồng, ghi chú cho người góp nằm ở `docs/` hoặc một tệp ở gốc repo, liên kết từ mục cuối.
- Điện thoại và email đứng trên mục `##` đầu tiên, trong thư hoặc (repo chưa có thư) trong một dòng liên hệ. Không có khối liên hệ cuối trang. Thư và cam kết chép nguyên văn; không thêm cam kết cho repo chưa có.
- Không có khối `campaign`, `value`, `scoreboard`, `footer`, `contact`. Repo được giữ khối thêm khai ở `extraBlocks`.
- Mọi trạng thái phải khớp bằng chứng trong repo đó. Luật tuyên bố vẫn áp dụng.

**Registry.** Repo đã đăng ký đặt `"readmeTemplate": "owner-first"`; danh sách khối bị bỏ nằm một chỗ ở `registry/repositories.json › readmeTemplates`, và audit báo `header-contact` khi thiếu điện thoại hoặc email phía trên mục đầu. open-crm và open-pos chưa có trong registry: làm theo khung bằng tay.

## Khối sinh tự động

Không sửa tay bên trong marker. Chạy `node automation/readme-blocks/run.mjs --repo <tên> --dir <repo> --write`:
`value`, `pitch`, `capabilities` (mục 1–2, 5 với open-silk), `scoreboard` (mục 3), `ecosystem` (mục 7), `footer`, `contact` (mục 8).

## Checklist cho mỗi repo

Copy vào mô tả PR khi sửa README:

```text
[ ] 1 Mở đầu nói với anh em dev (EN: developer to developer), bớt thuật ngữ, không câu chú thích cạnh khẩu hiệu
[ ] 2 Nỗi đau + vì sao Dual Trust, bảng hai trục, không ghi chú trạng thái hay lời cảnh báo nội bộ
[ ] 3 Số liệu tiết kiệm: bảng thời gian đủ hàng + nhãn mục tiêu một lần; số đo có ngày + nguồn
[ ] 4 Chạy thử ≤ 3 lệnh hoặc link demo
[ ] 5 Trụ cột đã có, mỗi cái có trạng thái thật + link
[ ] 6 Skill đi kèm, mỗi skill "dùng khi…" + prompt/lệnh mẫu
[ ] 7 Repo liên quan
[ ] 8 Khối liên hệ dưới footer (repo theo khuôn chủ doanh nghiệp: điện thoại + email trên mục ## đầu, không có khối cuối)
[ ] Bản tiếng Anh / tiếng Việt cùng giọng, cùng tám mục
[ ] node automation/audit-readme/run.mjs --repo <tên> --dir <repo> --meta → 0 lỗi
```

## Trạng thái các repo

Bảng sống: [reports/readme-standard.md](../reports/readme-standard.md). Cập nhật bảng đó trong cùng PR sửa README.
