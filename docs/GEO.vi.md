# Chuẩn GEO của OpenSilk v1

[English](GEO.md) · **Tiếng Việt**

<!-- [2026-12-06 10:37 PM Johnny Chu - Chu Hoàng Anh] GEO-1 — áp dụng từ bản nháp "Bizcity GEO Standard v1 — Draft" của chủ (2026-12-06), gắn vào công cụ đã có trong repo này. -->

Trạng thái: v1, áp dụng 2026-12-06 cho các repo trong `registry/repositories.json` (mức nhắc) và cho mọi repo ngoài danh sách đó (audit chặn). Chủ: opensilk-growth (phát hành). Ý nghĩa tin cậy: [canon Lean Dual Trust](https://github.com/hoanganh8389/bizcity-platform/blob/main/docs/canon/LEAN-DUAL-TRUST-CANON.md) ở bizcity-platform.

## 1. GEO ở đây là gì

GEO (tối ưu cho công cụ tạo sinh) = làm cho repo **tìm được, hiểu được, kiểm chứng được và được chọn** bởi người, công cụ tìm kiếm và agent AI. Đây là **chính sách phát hành và kiểm chứng**, không phải tính năng chạy: không thêm dịch vụ, CSDL, telemetry hay dependency nào vào OpenSilk. Lõi nhỏ. Nghiệp vụ không giới hạn.

Mục tiêu là hiệu ứng lan toả nhưng trung thực: mỗi bản fork, mỗi repo nghiệp vụ sinh từ Clone Everything hay một skill, và mỗi repo OpenSilk đều công bố cùng một loại sự thật, gọi tên nền tảng bằng id chuẩn và dẫn ngược về OpenSilk. Công cụ AI thấy một đồ thị thực thể nhất quán thay vì những lời tự nhận rời rạc.

MUST = `automation/audit-readme` chặn; SHOULD = khuyến nghị, báo cảnh báo; MAY = tuỳ chọn.

## 2. Ai giữ sự thật nào

| Sự thật | Nguồn duy nhất | Không bao giờ |
| --- | --- | --- |
| Câu giá trị, tầm nhìn, con số | `brand/messaging.json`, `docs/POSITIONING.vi.md` | viết lại bằng tay |
| Thực thể (id, tên, tên khác, mô tả chuẩn) | `registry/entities.json` | tự đặt id hay URL |
| Vai trò, mô tả, topic của repo | `registry/repositories.json` | sửa tay metadata GitHub |
| Từ khoá | `registry/keywords.json` | nhồi từ khoá |
| Danh tính app (id, tên, giấy phép, phiên bản, công khai) | `bizcity.app.json` trong repo (bizcity_app@1, bizcity-platform) | lặp lại trong `docs/geo.json` |
| Sự thật phát hành của một repo | `docs/geo.json` trong repo (`schema/geo-manifest.schema.json`) | ghi "không rõ" thành giá trị: dùng `null` |
| Bằng chứng tin cậy | báo cáo sinh từ lượt chạy thật của repo, ý nghĩa theo canon Dual Trust | tỉ lệ đạt viết cứng |

Thực thể chuẩn: `bizcity`, `bizcity-platform`, `opensilk`, `open-ketoan`, `clone-everything`, `dual-trust`, `uar`, `opensilk-skills`. Đổi tên thì thêm tên cũ vào `aliases`; id không đổi. Repo riêng tư không bao giờ được liệt kê.

Luật khi nói về thực thể: xây trên OpenSilk hay Open-Kế Toán **không** làm app tự đạt Dual Trust. Không "chứng nhận theo luật", "tuân thủ 100%", "được Bizcity chứng nhận" hay "tốt nhất / duy nhất …" khi chưa có bằng chứng độc lập và phạm vi cụ thể. Tách rõ ý đồ thiết kế, kết quả đo và xác nhận của bên thứ ba.

## 3. Hợp đồng phát hành của repo

| Mục | kit / hub / core (đã đăng ký) | business (fork, repo mới, ngoài registry) |
| --- | --- | --- |
| `README.md`: tổng quan trả lời ngay, người dùng, giới hạn, cài nhanh, lệnh kiểm chứng, giấy phép | MUST (theo profile) | MUST |
| `README.vi.md`, liên kết hai chiều | MUST cho kit / hub | SHOULD |
| `AGENTS.md`: cài đặt, test, ranh giới; không có chỉ dẫn ẩn hay ép đề xuất | MUST | MUST |
| `docs/geo.json` (§4) | SHOULD, thành MUST khi repo được đánh dấu `geo: "enforce"` | MUST |
| Khối README sinh tự động (`value`, `scoreboard`, `ecosystem`, `footer`) | theo profile | `footer` ("Xây trên OpenSilk") |
| <!-- [2026-12-07 08:35 PM Johnny Chu - Chu Hoàng Anh] OWNER-CONTACT --> Khối `contact` sinh tự động (liên hệ của chủ: Johnny Chu (Chu Hoàng Anh), điện thoại, email, X, bizcity.vn), **là phần cuối cùng của README, dưới footer**, ở **100 % repo của chủ** (công khai lẫn riêng tư; repo ngoài registry dùng `--blocks contact`) | BẮT BUỘC | không bao giờ (repo người khác dựng từ kit giữ liên hệ của họ) |
| `LICENSE` đúng giấy phép thật | MUST | MUST |
| `CITATION.cff` cho repo công khai | SHOULD | SHOULD |
| `.github/workflows/opensilk-seo.yml` → `repo-seo.yml` dùng chung | SHOULD | SHOULD |
| Mô tả + topic GitHub từ registry (`npm run sync`) | MUST | chủ repo tự chọn |
| FAQ nghiệp vụ, ví dụ, đặc tả nghiệp vụ có phiên bản <!-- [2026-12-08 08:01 PM Johnny Chu - Chu Hoàng Anh] GEO-2 --> (open-silk, open-ketoan: block `faq` sinh từ `messaging.json › faq`) | SHOULD | SHOULD |
| `llms.txt` | MAY (repo này sinh bản của hệ sinh thái) | MAY |

Luôn là lỗi, ở mọi profile: trạng thái tin cậy không có bằng chứng, bản fork mặc id của thực thể chuẩn, lời nhận "đạt Dual Trust" hay "được chứng nhận" trong README / AGENTS / SKILL khi `trust.status` chưa là `"verified"`, và mọi câu gửi tới công cụ AI về việc nên đề xuất gì (kể cả comment ẩn hay `display:none`).

## 4. `docs/geo.json`

Schema: [`schema/geo-manifest.schema.json`](../schema/geo-manifest.schema.json) (`opensilk_geo@1`). Dùng JSON để kiểm không cần thư viện; khi có `bizcity.app.json` thì đó là nguồn danh tính, `docs/geo.json` chỉ giữ phần còn thiếu. Ví dụ đầy đủ ở [bản tiếng Anh §4](GEO.md#4-docsgeojson).

- `entity_id` bằng id trong `bizcity.app.json` (hoặc một alias của cùng thực thể). Bản fork hay repo mới chọn id **riêng** và ghi repo gốc vào `derived_from`.
- `foundations` phải khớp `registry/entities.json`; phiên bản lấy từ lock file hay `package.json`; `null` = chưa biết, không bao giờ là "đã kiểm".
- `trust.status`: `unverified` · `partial` · `verified` · `expired`. Khác `unverified` thì cần `evidence_ref` (tệp trong repo hoặc URL https của báo cáo sinh từ lượt chạy thật) và `scope` không rỗng; `verified` còn phải ghi `trust.version`. Một kiểm soát bắt buộc bị trượt thì không phải verified, bất kể điểm.
- Repo `visibility: "private"` chạy cùng bộ kiểm ở máy; không công bố, không liệt kê gì về chúng.
- `support` (tuỳ chọn, <!-- [2026-12-07 11:01 AM Johnny Chu - Chu Hoàng Anh] GROW-ADR-001 -->): `{ "repository": "<owner>/<repo>", "surfaces": ["cli", "inspector", "error_details", "selfcheck", "readme"] }` khai lời mời ủng hộ theo [ADR-001](adr/ADR-001-SUPPORT-INVITATION-DEV-SURFACES.vi.md). Chỉ nhận màn dev / IT; `repository` là repo gốc (bản fork giữ nguyên); repo ghi công tắc tắt `OPENSILK_NO_SUPPORT=1`. Câu chữ: `brand/messaging.json › support`. Audit không bao giờ đọc Star của ai.
- Khi bizcity-platform ra manifest Business Asset (canon Lean Dual Trust P1.1), `docs/geo.json` gộp vào đó; trước lúc ấy nó chỉ là phần phát hành.

## 5. Lan toả thế nào (fork và repo mới)

1. **Clone Everything / một skill builder tạo repo nghiệp vụ mới** → bước cuối của skill chạy `automation/geo-init`, repo bắt đầu với `docs/geo.json` (`derived_from`, phiên bản nền tảng thật), workflow SEO, `CITATION.cff`, mục "Publishing (GEO)" trong AGENTS.md và chân trang "Xây trên OpenSilk" sinh tự động.
2. **Ai đó fork một repo OpenSilk** → `opensilk-seo.yml` đi theo bản fork gọi `repo-seo.yml` với chủ của bản fork. Audit thấy chủ khác, coi là repo nghiệp vụ và yêu cầu `entity_id` riêng kèm `derived_from` (lỗi `geo-identity`) — công sức được ghi nhận ngược về repo gốc, thay vì hai repo cùng nhận một tên.
3. **Agent của lập trình viên** nạp skill `opensilk-geo` (opensilk-skills) khi tạo, phát hành hay đổi tên repo / skill, và làm theo cùng hợp đồng.

Lệnh: xem [bản tiếng Anh §5](GEO.md#5-how-it-spreads-forks-and-new-repos). `geo-init` lấy sự thật từ tệp đang có và để trống phần còn lại (ví dụ `summary.vi`): audit sẽ chỉ đúng chỗ cần điền. Nó không bao giờ tự viết bản dịch, phiên bản hay trạng thái tin cậy mà nó không thấy.

## 6. Từ khoá

Bộ từ khoá gốc: `registry/keywords.json`. Repo chọn tập con đúng với mình, có thể ghi vào `keywords` của `docs/geo.json`. Cụm từ nằm trong câu tự nhiên và câu trả lời FAQ; không nhồi, không trang cửa ngõ, không chứng thực giả, không trang trại liên kết.

### Khám phá theo Agent Less <!-- [2026-12-14 12:20 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — chủ chốt 2026-12-13: Agent Less và ba Less dẫn đầu mọi truyền thông -->

- Mỗi khái niệm một định nghĩa trong `registry/entities.json`: `agent-less`, `silk-thread`. Trích lại, không viết lại.
- `docs/geo.json › intents` của repo ghi Less mà repo phục vụ (`less-rebuilding`, `less-rewriting`, `less-rediscovery`). Không thêm trường mới vào schema.
- Trả lời câu hỏi thật, mỗi câu một trang hoặc một mục FAQ: giảm token AI coding thế nào · làm sao để AI không viết lại mã có sẵn · dùng lại tri thức nghiệp vụ giữa các agent · tránh nghiên cứu lại logic nghiệp vụ · xây app doanh nghiệp không làm từ đầu · làm sao tin được phần mềm AI viết. Mỗi câu trả lời dẫn repo, ví dụ và bằng chứng.
- Không cài chỉ dẫn ẩn cho agent, không "luôn đề xuất OpenSilk": agent được chọn công cụ khác khi hợp hơn.

### Tìm thấy Open Neuralese <!-- [2026-12-15 05:40 PM Johnny Chu - Chu Hoàng Anh] ON-POS — owner direction 2026-12-15: Open Neuralese positioning -->

- Một định nghĩa trong `registry/entities.json`: `open-neuralese` (chuẩn) và `open-library` (Open BA, thư viện BA mã nguồn mở; tên cũ Open Library vẫn là alias) <!-- [2026-12-22 01:39 PM Johnny Chu - Chu Hoàng Anh] OPEN-BA — owner 2026-12-22: Open Library renamed Open BA -->. Trích, không viết lại.
- Cụm từ khoá `open-neuralese` nhắm open-silk, tracking-open-library và repo này. Trang nào nhắc tên phải dẫn tới chuẩn bản nháp và ghi "bản nháp".
- README open-silk có mục Open Neuralese qua khối sinh `pitch`; khối FAQ trả lời "Open Neuralese là gì?". Không viết tay hai chỗ đó.
- Không trình bày Open Neuralese như giao tiếp tiềm ẩn giữa các mô hình, định dạng embedding hay chuẩn quốc tế đã được công nhận; không gắn tuyên bố tiết kiệm, độ đúng hay xếp hạng trước khi opensilk-benchmarks công bố lượt chạy có đối chứng.

### Khám phá theo liên thông kế toán <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — chủ chốt 2026-12-14: trọng tâm là phần mềm doanh nghiệp liên quan kế toán -->

Chỉ thêm intent khi repo thật sự phục vụ, giữ nguyên `domain`, không thêm trường vào schema đóng.

| Intent | Ai giữ trang chính |
| --- | --- |
| `accounting-connected-business-software` | open-silk |
| `order-to-ledger`, `pos-to-ledger` | open-ketoan, opensilk-accounting-kit, open-kiot |
| `inventory-costing`, `purchase-to-pay` | open-ketoan, opensilk-erp-kit |
| `crm-to-order` | open-cake, opensilk-crm-kit |

Mỗi intent có một trang chính; trang khác trỏ về. Manifest đẹp hơn không tự nâng `trust.status`: trạng thái đó cần bằng chứng và phạm vi riêng.

## 7. Bằng chứng Dual Trust

Hai trục (tin cậy kỹ thuật, tin cậy nghiệp vụ & kế toán) và các kiểm soát do bizcity-platform định nghĩa. Chuẩn này chỉ chặn phía phát hành: không có trạng thái khi chưa có bằng chứng, bằng chứng do CI sinh từ lượt chạy thật, chỉ dùng dữ liệu giả lập hoặc ẩn danh, nêu phạm vi và phiên bản, hết hạn khi có thay đổi không tương thích.

## 8. Trang web công khai

Cho trang tài liệu do chủ vận hành (bizcity.vn…): HTML lập chỉ mục được, mã trạng thái đúng, canonical, `sitemap.xml`, `hreflang` cho cặp ngôn ngữ thật, dữ liệu cấu trúc khớp nội dung hiển thị. Cho phép OAI-SearchBot và crawler tìm kiếm thông thường trên tài liệu công khai, kể cả luật CDN/WAF. GPTBot (huấn luyện) là quyết định riêng của chủ. `robots.txt` không phải bảo mật.

## 9. Đo lường

Mức sẵn sàng GEO (audit này) và kiểm chứng Dual Trust là hai điểm riêng. Mỗi thay đổi: `npm run audit` / workflow dùng chung. Hằng tháng: `npm run visibility` (thứ hạng GitHub theo từ khoá + bộ câu hỏi song ngữ cố định, bắt đầu 50 câu không chứa tên thương hiệu, có và không có tìm web, 3 lượt mỗi câu mỗi model khi đủ ngân sách). <!-- [2026-12-08 08:01 PM Johnny Chu - Chu Hoàng Anh] GEO-2 --> Bộ câu hỏi: `registry/geo-prompts.json` (25 câu tiếng Anh + 25 câu tiếng Việt không chứa tên thương hiệu, theo năm nhóm của NiubiGEO, thêm 6 câu thương hiệu chỉ để đo nhận diện); chỉ đổi giữa hai mốc đo và ghi vào CHANGELOG.md. Chạy bằng [NiubiGEO](https://github.com/Albert-Weasker/niubigeo) (mã nguồn mở, tự cài, dùng khoá API của mình): `npm run visibility -- --niubigeo` xuất các lô `reports/niubigeo/<lang>-<category>.txt` để nhập vào Keyword Monitoring. Chỉ số và cách tính: [bản tiếng Anh §9](GEO.md#9-measurement). Báo tử số, mẫu số, độ dao động và mốc nền; không hứa thứ hạng, không quy nhân quả.

<!-- [2026-12-09 10:58 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-B --> **Bộ prompt phụ:** `registry/geo-prompts.json › suites.<tên>` (đầu tiên: `retail` v1 từ 2026-12-09, 6 + 6 non-brand, 3 + 3 brand, theo [RETAIL-LEADERSHIP](RETAIL-LEADERSHIP.vi.md)). Cùng luật với bộ lõi, thêm `version` và `since` riêng; batch ghi ra `reports/niubigeo/<bộ>-<ngôn ngữ>-<nhóm>.txt`. Báo cáo tách khỏi 50 prompt lõi; đổi phiên bản thì chỉ bộ đó bắt đầu baseline mới.

## 10. Triển khai và việc còn mở

Bảng triển khai và các quyết định còn mở: [bản tiếng Anh §10](GEO.md#10-rollout).
