# BIZCITY.VN — USER JOURNEY SCOREBOARD & CLAUDE IMPROVEMENT PLAN
**30/12/2026 · v1.0 · Growth / Product / Business / Sales / CEO**
**Mục tiêu:** từ một người chưa biết Bizcity đến người tự chọn, trải nghiệm, học, cài, kiểm thử, tùy biến và đưa phần mềm doanh nghiệp vào sử dụng với AI. Open Backend là trục chung; ứng dụng, modules, Open BA, tình huống, skills và bằng chứng là các lối vào kết nối hai chiều.

## 1. Audit và kết luận
Tiếp nối brief BIZCITY-OPEN-BACKEND-FIRST-GROWTH-WEBSITE-BRIEF.md (29/12/2026), không thay thế scoreboard brand/Growth, CER, phase 049 hay Trust. Tập trung vào khả năng tự phục vụ của người mới (Discover → Understand → Try → Learn → Install → Vibe → Verify → Deploy → Extend → Contribute).
- Trang chủ và /open-backend/ đã làm nổi bật platform, module độc lập, phối hợp Agent và learning loop. Có ba ứng dụng chính và 18 nhóm năng lực, **không phải 18 package cài độc lập**. Các trạng thái cần đối chiếu release.
- Open Kế Toán có trang sản phẩm, release 0.6.1, RC 0.7.0-rc.1 theo snapshot, link demo, thư viện từng nghiệp vụ. **Quan sát trực tiếp 30/12: truy cập ketoan.bizcity.vn chuyển đến /dang-nhap, yêu cầu mã đơn vị, email, mật khẩu; chưa thấy nút vào demo khách ở màn hình đăng nhập.** Không đăng nhập, không kiểm giao dịch sau login; không kết luận hệ thống demo không tồn tại.
- Open Kiot: trang sản phẩm phân biệt bán tại quầy trong Open Kế Toán và app riêng còn phát triển; chưa thấy đường demo app riêng trực tiếp trong vùng CTA đã đọc. Không quảng bá POS standalone đã nghiệm thu.
- Open Cake: trang sản phẩm nói bản web TypeScript đang phát triển, plugin WordPress Open CRM đang chạy; hướng dẫn cài bản web snapshot mô tả dữ liệu giả lập. Cần phân biệt preview tương tác, sản phẩm chạy thật, plugin cũ, tích hợp đã xác minh.
- Trang /huong-dan/ có khung tìm kiếm nhưng các mục hướng dẫn chung còn “Đang soạn”. Trong khi /nghiep-vu/ đã có bài sâu: tận dụng và liên kết chúng, tránh tạo thư viện thứ hai.
- Open BA hiện công bố 20 miền, 120 chủ đề, 25 trang chi tiết (~20,8% coverage chủ đề có trang, theo cách đếm của trang). Có chất liệu lớn; cần trải nghiệm search, lọc theo repo/module/ngành, bài tập, prompt, test và version.
- /tinh-huong/ có 9 bài minh họa (3 kế toán, 3 bán hàng, 3 CRM), ghi dữ liệu giả định. Đưa vào sandbox/test, không giả case khách hàng thật; giữ consent.
- /module/ nêu chưa có module đạt bộ kiểm Marketplace. Phân biệt catalog khả năng sẵn có trong release với gói portable đã qua gate và marketplace đã xác minh.
- /open-backend/ có danh mục skills theo đầu vào ý tưởng/tài liệu/Excel/ảnh/HTML và prompt mẫu. Vibe Anything cần rút ngắn đường từ ý tưởng → học nghiệp vụ → dùng lại → prompt có test. Benchmark nhiều nhánh vẫn ghi chưa chạy; con số “10 phút/90%” không được mặc định là đảm bảo cho mọi app.
- /tu-cai-dat/ và /dung-thu-mien-phi/ là snapshot đọc được có tên, trạng thái và đường dẫn Open POS/CRM cũ. Cần crawl live trước khi phán lỗi; kiểm thống nhất brand, release status và return URL sau login.
- Menu có nhiều lối vào theo sản phẩm, nghiệp vụ, công cụ, cộng đồng. Ưu tiên tìm theo **việc người dùng cần làm**, không buộc họ hiểu repo, Silk, UAR, VFER, ADR hay contracts trước khi thử.

### Phạm vi / mức tin cậy
Audit dựa vào nội dung trang công khai được index (có độ trễ, có nhiều snapshot khác nhau) và quan sát browser trực tiếp riêng điểm vào ERP demo. Chưa kiểm mobile, performance, login/tenant provisioning, lệnh cài sạch, API, e2e runtime, analytics thực, usability test với người thật, CI hoặc repo HEAD. Điểm ước tính dưới đây là baseline biên tập/UX, không phải điểm kỹ thuật hay kết quả đo adoption. Claude phải research và rebaseline độc lập, ghi unknown/not run; không tăng điểm chỉ vì sửa nội dung. Các SLA là mục tiêu đề xuất, không phải cam kết thời gian đã đo.

## 2. User Journey Scoreboard 100 điểm (UJS)
20 tiêu chí × 5 điểm. Rubric chung: 0 = không có/không tìm được; 1 = chỉ có nhắc/placeholder; 2 = có đường đi một phần, còn vướng bước lớn hoặc chưa rõ; 3 = thông tin/luồng khá rõ nhưng còn thiếu bằng chứng hoặc coverage; 4 = đường đi nội dung đầy đủ, CTA đúng, tự phục vụ được phần lớn, cần xác minh end-to-end; 5 = đạt điều kiện cụ thể, kiểm tra tái lập + người dùng mục tiêu làm được. Unknown = chưa đủ dữ liệu, không coi là 0 thực đo; báo coverage và verified score riêng. 5 điểm chỉ sau có bằng chứng tương ứng. Điểm mục tiêu 100; release gate >=95/100 và tất cả hard gates, không lấy điểm trung bình che blocker.

| ID | Tiêu chí (max 5) | Baseline sơ bộ | Điều kiện 5/5 (đề xuất) | Lane |
|---|---|---:|---|---|
| U01 | Hiểu định vị | 3 | Trong 15 giây, >=4/5 người mới giải thích đúng Bizcity, nền Open Backend, app và bước tiếp theo | G/W |
| U02 | Tìm giải pháp phù hợp | 4 | Từ search hoặc homepage tới đúng app/module/case <=2 lần bấm hoặc <=60s; 10 truy vấn nhiệm vụ kiểm được | G/W |
| U03 | Biết chức năng và bản nào dùng được | 3 | 100% app/nhóm/module cards có scope, status, version, ngày/evidence, phân biệt preview/production | P/T |
| U04 | Mở và thao tác demo | 2 | Mỗi app có CTA demo đúng loại, in-browser <=2 click, không đòi tài khoản khi read-only preview; writable sandbox tạo rõ ràng từ CTA | W/P |
| U05 | Tự cài repo | 3 | Quickstart cho app đủ điều kiện: preflight, version pinned, copy command, healthcheck, lỗi/rollback; log cài sạch được kiểm | P |
| U06 | Kết quả đầu tiên | 2 | Từng app có bài thực hành 5–15 phút (mục tiêu), input→output được quan sát, chỉ dẫn nếu lỗi, không nhập dữ liệu thật | P/W |
| U07 | Học sử dụng | 2 | Mỗi app tối thiểu 5 bài ưu tiên có ảnh/video thật, bước làm, role, outcome, version; hướng dẫn theo việc, không placeholder | B/W |
| U08 | Tra nghiệp vụ Open BA | 3 | Tìm kiếm alias tiếng Việt/không dấu; filter theo app, domain, module, ngành, role, trạng thái; bài đủ nguồn và ngày | B/T |
| U09 | Tìm tình huống | 3 | Từng app >=5 case ưu tiên được review, có bối cảnh, dữ liệu giả lập, xử lý, kỳ vọng, link BA/module và test | B/P |
| U10 | Thử nghiệm độc lập | 2 | Mẫu data/import kèm môi trường cô lập, reset, TTL, quota, clear label demo; test không ghi production | P/W |
| U11 | Test, nghiệm thu | 2 | Mỗi app/case ưu tiên có checklist và test thật, pass/fail/not run, version, đầu vào expected/actual; test permission/isolation khi phù hợp | P/T |
| U12 | Chọn skill AI | 3 | Landing lựa chọn theo đầu vào: ý tưởng, Excel, tài liệu, screenshot, HTML, repo; có ví dụ, prerequisite, version, lối quay lại | G/P |
| U13 | Copy prompt thực thi | 2 | Từng app/module/case/skill ưu tiên có prompt chạy được, chọn AI, nguồn pinned, ràng buộc và expected output; test bằng agent thật | G/P |
| U14 | Chọn module | 3 | Catalog đủ nhóm map module manifest thật; lọc app/version/status/compatibility/install mode; xem dependency, UI, quyền, contracts, evidence | P/T/W |
| U15 | Yêu cầu bổ sung | 2 | Form mô tả nghiệp vụ phổ thông → ticket có issue ID, scope/acceptance criteria; luồng công khai hợp lý, bảo vệ dữ liệu; copy prompt làm tiếp | W/S/B |
| U16 | Tích hợp, mở rộng | 2 | Integration recipes có sample/sandbox, version, tenant/scope/contract, flow + failure modes; chỉ ghi “đã kết nối” khi E2E verified | P |
| U17 | Vận hành thật | 2 | Checklist dữ liệu, backup/restore, bảo mật, quyền, nâng cấp, UAT, triển khai/rollback, support, chi phí; test quy trình | P/S |
| U18 | Tin cậy và chi phí rõ | 3 | Claim được dẫn nguồn, ngày/scope; license/chi phí hạ tầng/AI/hỗ trợ phân rõ; giới hạn, roadmap, evidence và security không lẫn | G/T |
| U19 | Tư vấn, hỗ trợ | 3 | Lead path <=2 click theo use case, kèm FAQ/fit checklist, contact đã test/receipt; không ép đăng ký trước xem info | S/W |
| U20 | Ngôn ngữ, hành trình thống nhất | 2 | Navigation/header/footer/CTA/trial/install, VI/EN, status, canonical/alias consistent; không còn current-brand drift hoặc dead ends; mobile audit | G/W/T |
| | Tổng | **51/100** | **>=95/100 + hard gates** | |

### Role views (chỉ là view từ UJS, không cộng lại vào điểm tổng)
Marketing = U01,U02,U03,U08,U20: 15/25 = 60%. BA = U03,U07,U08,U09,U14: 14/25 = 56%. Sales = U03,U04,U06,U18,U19: 13/25 = 52%. Người mới = U01,U02,U04,U05,U06,U07,U09,U10,U11: 23/45 ≈51%. CEO = U03,U16,U17,U18,U20: 12/25=48%. Vibe Coder = U05,U10,U11,U12,U13,U15,U16: 16/35≈46%. Role weights là đề xuất, cần research với 5–10 người không thuộc đội dev trước khi chuẩn hóa.

## 3. Scorecard sản phẩm — không gộp bản preview với app đang chạy
Điểm nội dung và hành trình theo quan sát, 0–5, mỗi app max 45; “chưa xác minh” ghi riêng khi Claude test runtime. Đây không phải phần trăm hoàn thành code.

| Hành trình | Open Kế Toán | Open Kiot | Open Cake | Việc cải thiện |
|---|---:|---:|---:|---|
| Tìm thấy | 4 | 4 | 4 | Search theo nhu cầu, landing riêng |
| Hiểu và biết trạng thái | 4 | 3 | 3 | Tách stable/RC/preview/roadmap; nguồn release |
| Demo | 2 | 1 | 1 | Guest demo / preview thật / luồng chính khác nhau |
| Cài repo | 3 | 1 | 2 | Quickstart pin release, môi trường phù hợp |
| Học | 3 | 3 | 3 | Bài theo role, ảnh test thật, video và task |
| Tình huống | 3 | 3 | 3 | Case có dataset, expected, link test |
| Thử nghiệm, test | 2 | 1 | 1 | Sandbox + test kit |
| Yêu cầu/tùy biến | 2 | 2 | 2 | Prompt theo case / module và form issue |
| Liên thông | 3 | 2 | 2 | Guide contract-first, version/test evidence |
| Tổng /45 | 26 | 20 | 21 | Target >=43/45 với sản phẩm sẵn dùng; preview được chấm theo phạm vi công bố |
| Quy đổi tham khảo | 58% | 44% | 47% | Không quảng cáo số này như mức readiness |

**Bài demo chuẩn đề xuất (dữ liệu tổng hợp):**
- Open Kế Toán: nhập một chứng từ mua/bán → xem đối chiếu tồn kho/công nợ → truy từ báo cáo về chứng từ → thử điều chỉnh hợp lệ. Kiểm expected/actual và số liệu cân đối. Phạm vi, accounting rules và version lấy thực tế repo.
- Open Kiot: tạo giỏ hàng → thanh toán bằng phương thức giả lập → trả hàng/chốt ca → xem chênh lệch → xem bước kế toán nhận/chờ ghi. Nếu luồng Store Day/standalone chưa đủ evidence, ghi rõ “mô phỏng/chưa tích hợp”, dùng bản POS hiện hữu đúng nhãn; không đẩy thanh toán thật hoặc sổ thật.
- Open Cake: thêm khách → ghi hoạt động chăm sóc → chuyển yêu cầu mua → theo dõi khách/đơn/nợ nếu đã có API. Preview mock data thì ghi ngay từ đầu. Không đòi kết nối Zalo/khách thật chỉ để xem.
- Liên thông: một khách/mặt hàng/chi nhánh định danh xuyên app; hợp đồng API/event; idempotency, scope, permission; Accounting Kernel duy nhất ghi sổ; nếu áp dụng Store Day, chỉ ghi theo gate đã chứng minh. Mỗi feature có release/evidence; không gộp roadmap thành “đã chạy”.
- Với app đang phát triển, 5 điểm demo có thể là preview đầy đủ được ghi nhãn rõ, nhưng **không nâng readiness/production**. Báo N/A có lý do cho hạng mục production; không dùng N/A tăng điểm tổng: còn thiếu thì ghi gap riêng. Prioritize Open Kế Toán pilot trước, sau đó Kiot/Cake.

## 4. Kiến trúc trải nghiệm: Open Backend là trục chính, không phải rào cản
Người dùng có nhiều điểm vào (search, app, một vấn đề, mẫu Excel, module, direct repo), đều hội tụ cùng nguồn.

- **Open Backend:** nền đăng nhập, quyền, tổ chức, dữ liệu, chứng từ, view, sync, trust của các app theo trạng thái đã xác minh; chia module và phối hợp Agent theo contracts. Không nhầm với Open BA hoặc Open Kế Toán; không nói đã vận hành hàng trăm agent khi chưa đo.
- **Ứng dụng:** Open Kế Toán (kế toán), Open Kiot (bán hàng), Open Cake (CRM). Chọn theo việc; ứng dụng hiện có / preview / kế hoạch.
- **Module catalog:** 18 nhóm nghiệp vụ theo homepage; map manifest thật, namespace/version, dependencies, app hỗ trợ, install type (built-in/drop-in/preview/roadmap), permission/menu, contracts, VFER/UAR reuse, M1–M5/Phase 049/CER nếu verified. Không biến thành Marketplace nếu chưa đạt gate. Page module phải có 1 câu công dụng + video/ảnh thật khi có + BA/case/test + CTA cài hoặc yêu cầu.
- **Open BA:** tra nghiệp vụ từ góc người dùng, còn One Silk là kinh nghiệm (Business + Trust); Open Library là tra kỹ thuật/API. Không tạo thêm data source độc lập; giữ signed projection, IDs, alias, source/version, freshness, consent từ Platform/Tracking.
- **Tình huống:** link app ↔ module ↔ BA ↔ case ↔ demo ↔ test ↔ skill/prompt ↔ issue/PR. Không bắt user nhảy 7 website, luôn có breadcrumb và next step, nút về app.
- **Vibe Anything/Skills:** ý tưởng (AgentLess), tài liệu (Clone Everything), Excel, screenshot/HTML có quyền sử dụng, repo có sẵn → chọn skill/prompt. Reuse thay vì viết lại. Không hướng dẫn sao chép y hệt UI độc quyền, tài sản hoặc dữ liệu người khác; từ đầu vào được phép, tạo giải pháp riêng.
- **Bằng chứng:** Trust scoreboard, conformance, PR/release, Failure Ledger → regression/property test → Silk/Open BA → verified reuse. Không expose dữ liệu/secret/raw private prompt. Không tăng kỹ thuật score vì website có link.

### Menu đề xuất (kiểm tra A/B và không phá URL hiện hữu)
Open Backend (logo/trục) | Ứng dụng (Kế toán, Bán hàng, CRM) | Module | Kho nghiệp vụ & tình huống | Tự làm với AI | Demo & cài đặt | Hỗ trợ.
Giữ Hub/cộng đồng/GitHub/Tracking/giải pháp ngành và lối login dễ truy cập, không làm menu quá tải. Giữ canonical, locale, aliases và dữ liệu cũ.
- Ô tìm kiếm nổi bật: “Bạn đang muốn làm gì cho doanh nghiệp?” (kho, kiểm kê, chốt ca, công nợ, hóa đơn, CRM...). Kết quả phân nhóm Ứng dụng / Module / Nghiệp vụ / Tình huống / Hướng dẫn / Skill; hiểu alias không dấu, không trả link private. Empty state đưa tới yêu cầu mới.
- Homepage first screen: mục tiêu “Tự làm phần mềm cho doanh nghiệp với AI. Bắt đầu từ những gì đã có.” Subhead: “Chọn phần mềm có sẵn, thử ngay với dữ liệu mẫu, rồi dùng AI để tùy chỉnh theo cách doanh nghiệp của bạn làm việc. Open Backend cung cấp nền móng và các chuẩn kết nối, để không phải xây lại từ đầu.” CTA **Chọn phần mềm** / **Bắt đầu với AI**; nếu đủ bằng chứng thêm **Xem demo**. Trạng thái và chi phí rõ.
- Hiển thị 3 entry cards theo nhu cầu: Quản lý sổ sách/thuế/kho → Open Kế Toán; bán tại quầy/chuỗi → Open Kiot; chăm sóc khách → Open Cake. Body mỗi card: “Dùng để…”, “Có thể thử…”, “Bản hiện tại…”. CTA theo trạng thái. Không buộc đăng nhập để đọc/demo read-only.
- App page template: intro dễ hiểu → ảnh/video thật + demo scope → chức năng và module → bài thực hành → case thực tế → Open BA → cài tại máy / VPS / cloud (đúng availability) → Tùy chỉnh với AI → kết nối app → kiểm thử/độ sẵn sàng/giới hạn → yêu cầu/hỗ trợ. Header sticky CTA phù hợp. GitHub luôn có nhưng không phải lối duy nhất.
- BA topic page: câu hỏi phổ thông → quy trình 3–5 bước → roles, rules, ngoại lệ → dữ liệu/bút toán khi đúng phạm vi → ví dụ → thao tác demo, test → copy prompt → nguồn Silk/version, status.
- Case page: “Chốt ca bị lệch tiền két — xử lý ra sao?” Tình huống, dữ liệu giả định, kết quả cần có, thao tác, bản app hỗ trợ, test (expected/actual), nguyên nhân và kiểm soát, prompt sửa/thêm. Liên hệ nếu thiếu.
- Skill page: “Bạn đang có gì?” (ý tưởng/Excel/ảnh/tài liệu/HTML/repo), ví dụ kết quả, 3 bước, công cụ cần có, lệnh/prompt tested, dữ liệu mẫu, kết quả mong đợi, không đưa bí mật/private data vào agent, bước an toàn và QA. CTA “Sao chép prompt” + “Xem ví dụ”.
- Public score display: chỉ số theo hành trình người dùng, audit date/coverage; kỹ thuật/trust separate.

## 5. Copy review theo vai trò
| Vai trò | Câu hỏi chính | Copy cần có | Tránh |
|---|---|---|---|
| Marketing | 15s hiểu sản phẩm? search đúng từ nhu cầu? | “Tự làm phần mềm doanh nghiệp với AI, không bắt đầu từ số 0” | Đẩy Silk/ADR/contract lên headline; SEO nhồi từ |
| Business/BA | Có đúng quy trình/tình huống của tôi? | “Xem cách xử lý công nợ theo hóa đơn”, “Thử luồng bán và trả hàng” | “Mọi nghiệp vụ đã hỗ trợ” chưa có evidence |
| CEO | Chi phí, rủi ro, dữ liệu, vận hành? | “Mã nguồn mở 0đ bản quyền; xem chi phí máy chủ, AI, triển khai” | “Miễn phí tất cả”, “Luôn đúng”, “Thay hoàn toàn SaaS trong 10 phút” |
| Sales | Demo đúng nhu cầu? hỗ trợ tiếp? | “Tự xem demo”, “Chọn bài thực hành”, “Gửi yêu cầu nghiệp vụ” | Đẩy người dùng qua nhiều trang/lead form trước khi xem |
| Vibe coder | Chọn repo/skill, bắt đầu và test ra sao? | “Sao chép prompt cho Claude/Codex/Cursor”, “Kiểm tra trước khi dùng thật” | Dán 5 khối lệnh không giải thích, bắt tự học ERP |
| Người dùng phổ thông | Có dùng được không, bấm vào đâu? | “Thử bằng dữ liệu mẫu”, “Tự cài với AI”, “Xem từng bước” | “Run UAR/Trust SDK/manifest” khi chưa giải thích |

Các thuật ngữ giữ ở tầng chuyên sâu: “module độc lập” = tính năng có phạm vi riêng; “contract” = quy tắc kết nối; “Silk” = bài học có thể sử dụng lại; “Trust” = kiểm tra kỹ thuật và nghiệp vụ; “preview” = bản xem thử, chưa dùng dữ liệu thật. Ngôn ngữ nói như người làm việc ở DN, dùng động từ, đoạn ngắn, tránh slogans có số chưa đo. Trạng thái rõ cạnh CTA, không hidden disclaimer.

## 6. Bảng prompt giao Claude (tách lane, mỗi dòng một work item)
Trước khi làm: đọc AGENTS và brief cũ, tìm owner source thật; repo hướng dẫn: opensilk-growth (canonical messaging/registry), open-hub/open-hub-core hoặc theme/plugin thực tế (web), tracking-open-library + bizcity-platform (projection), open-ba (business), open-backend và 3 app repos (runtime). Không đoán owner hoặc sửa production trực tiếp. Không dựng registry/framework mới. Các prompt dùng chung phần master phía dưới.

| ID / Lane | Prompt thực thi cho Claude | Score tác động | Deliverable / Acceptance |
|---|---|---|---|
| J00 G/W/P/T | Research production/staging VI/EN, desktop/mobile, fresh user không login; crawl CTA/link, theo 10 queries nhiệm vụ; trace owner file/template/route, HEAD, status/release, đo task time và click. Lập baseline UJS độc lập với evidence và blockers trước khi sửa. | All | UJS baseline + screenshot + source inventory + gap/backlog/owners; unknown ghi rõ |
| J01 G/W | Đổi first screen và menu theo nhu cầu người dùng, Open Backend vẫn trục; tối ưu copy bằng ngôn ngữ phổ thông, test 15s với 5 người ngoài dev, preserve URL/SEO/Hub. | U01,U02,U20 | 4/5 hiểu và chỉ đúng bước; mobile/desktop; CTA có trạng thái |
| J02 W/P | Tạo template trang app thống nhất và điền ba app từ nguồn version/evidence. CTA theo stable/preview/roadmap, không lẫn Kiot/WordPress POS/Cake/CRM. Đặt bài demo, cài, học, test, yêu cầu, nối app trên cùng page. | U03,U04,U06,U07,U15,U16 | 3 app pages, mỗi CTA đi đúng đích; không claim sai |
| J03 P/W | Audit liên kết “Xem demo” hiện dẫn form đăng nhập ERP. Thiết kế guest read-only hoặc guided sandbox cách ly tenant, sample data/reset/quota/expiry. Kiot/Cake preview được ghi nhãn; không bypass auth hay chia sẻ password chung. | U04,U06,U10 | Browser fresh session <=2 click vào demo đúng loại; test isolation, không ghi prod; fallback video/screenshot thật nếu thiếu runtime |
| J04 P/W | Research từng repo và release. Tạo quickstart cài repo qua local/VPS/cloud đúng trạng thái, preflight, version pinned, lệnh copy, healthcheck, lỗi, rollback, first task. Tạo prompt cài với AI. Chạy fresh install thật trong môi trường cách ly khi có quyền. | U05,U06,U17 | Logs theo OS/version, checklist, elapsed time thực, PASS/FAIL/NOT RUN; không hứa install 10 phút khi chưa đo |
| J05 B/W/P | Tận dụng /nghiep-vu/ và /huong-dan/, sản xuất tối thiểu 5 bài ưu tiên mỗi app bằng UI thật, step-by-step, role, data mẫu, expected result, video/ảnh version thật. Không tạo bài placeholder hoặc screenshot giả. | U07,U08,U06 | 15 bài có review BA + product; search theo việc và link back |
| J06 B/T/W | Chuẩn hóa Open BA topic route/index dựa trên projection/silk source: alias tiếng Việt, filter app/module/ngành/role, search từ vấn đề; list coverage có nguồn; chỉ công bố consented assets. | U08,U09,U02 | 10 queries trả đúng top result; case → BA → module/app, no dead ends, freshness |
| J07 B/P/T | Mở rộng /tinh-huong/ từ 9 ví dụ hiện có bằng mỗi app 5 case ưu tiên. Case đủ dữ liệu tổng hợp, result, demo action/test, prompt, rule/exception, BA/source và version. Nếu chưa triển khai thì đánh dấu roadmap/simulation. | U09,U10,U11,U15 | 15 case được review; ít nhất 1 task E2E thật cho mỗi app sẵn dùng; không gán minh họa cho DN thật |
| J08 P/T/W | Chuyển 18 nhóm năng lực thành catalog có mapping manifest thật: status, ownership, app, scope, deps, permission/menu, contract, test, version, install mode, VFER reuse and portable score verified. Marketplace giữ gate riêng. | U14,U03,U16 | 100% group map nguồn hoặc roadmap; không chia tách giả package, không duplicate frontend framework |
| J09 G/P/W | Hub “Tự làm với AI”, phân đầu vào Idea/Excel/Docs/Screenshot/HTML/Repo; reuse existing skills. Mỗi skill có mẫu, prompt copy, prereq, pinned version, output/acceptance và demo/test. Chỉ dùng nội dung có quyền, không clone UI độc quyền. | U12,U13 | 6 entry paths; chạy ít nhất 1 skill demo thật mỗi loại nếu có; log tokens/time chỉ khi đo |
| J10 P/B | Xây prompt task theo app/case/module: inspect repo/contracts/BA/Silk, reuse trước, state gaps, isolated branch, tests, expected/actual, no secrets, no accounting duplication. Nút copy trả prompt đầy đủ không chỉ repo link. | U13,U11,U15 | >=3 prompt/app ưu tiên + mỗi case pilot, chạy thử bằng agent thật, receipts |
| J11 S/B/W | Form mô tả yêu cầu bằng ngôn ngữ phổ thông (loại DN, việc cần, luồng hiện tại, kỳ vọng, app/version, mẫu đã ẩn dữ liệu); chuyển thành backlog issue có scope/owner/acceptance, preview trước khi gửi, consent và receipt. | U15,U19 | 3 test submissions staging, không lộ dữ liệu, tracked next action; không hứa thời hạn chưa có |
| J12 P/T | Làm trang “Kết nối với phần mềm khác”: recipes Kiot↔Kế Toán, Cake↔Kiot/Kế Toán, module mua/kho/hóa đơn. Pin contract/version, tenant/scope, auth, mapping ID, idempotency, retries, accounting gate, test. Nếu chưa integrated label rõ. | U16,U11,U17 | Evidence E2E hoặc blocker; diagrams đúng ranh giới; không đề xuất app ghi thẳng ledger, không dùng chung DB tùy tiện |
| J13 P/T | Test kit cho mỗi case: sample data/expected, UI checklist, lint/typecheck/unit/property/E2E đúng repo, permission negative tests/isolation, reconciliation; failed cases → Failure Ledger hiện có → regression → Silk/Open BA nếu có tri thức mới. | U10,U11,U18 | Receipt SHA/version/env/actual; reproducible independent, không thêm ledger |
| J14 S/G/P | Tạo CEO/sales readiness: fit/gap, module status, chi phí license/hạ tầng/AI/support, migration, backup/restore/export, UAT, deployment/rollback, FAQ & thông tin hỗ trợ rõ. Giữ cam kết chỉ trong phạm vi đã được duyệt. | U17,U18,U19 | 3 app fit-checklist; audit claim; test contact/lead; không gán preview production |
| J15 G/W/T | Rà VI/EN, menu mobile/desktop, canonical, aliases, meta/sitemap/search/LLM discovery, trial/install return; status sinh từ nguồn hiện hữu, kiểm no orphan/dead link. | U02,U20,U18 | Crawl pass, 0 broken critical CTA, 0 unqualified claim, 0 current-brand drift; exceptions historical IDs |
| J16 T/G/W/P | Tạo báo cáo UJS before/after theo từng item + role/app score, evidence, coverage, owner, blocker; reuse report/projection có sẵn, không sinh technical trust score giả. Chạy usability test mới, security/accessibility/mobile smoke + PR/staging. | All | >=95 verified + hard gates hoặc gap cụ thể; deploy khi được phép, production smoke sau deploy |

## 7. Prompt master (copy nguyên khối trước dòng task)
Bạn là Growth Lead + Product Manager + Business Analyst + Sales Enablement + CEO reviewer của Bizcity Open. Hãy đọc BIZCITY-OPEN-BACKEND-USER-JOURNEY-SCOREBOARD-CLAUDE.md và brief Open Backend First 29/12. Đứng vai người bình thường muốn dùng AI tự làm phần mềm doanh nghiệp, không phải reviewer nội bộ biết sẵn kiến trúc. Hãy đi từ nhu cầu → tìm app/module → hiểu → demo → học → cài → thử/test → vibe-code → triển khai → mở rộng → góp lại kinh nghiệm. Open Backend là trục nền tảng; Open Kế Toán, Open Kiot, Open Cake là app; module, Open BA, case, skills và trust evidence phải liên kết theo IDs/nguồn/version.

BƯỚC 1 RESEARCH: đọc AGENTS theo repo; fetch HEAD; kiểm route ownership, public site/staging fresh session; baseline từng U01–U20 theo rubric, page URL/screenshot, test method, source SHA/version, actual result. Không lấy điểm 51 làm kết quả đo của Claude. Xác minh app/manifest, market/trial/demos, tình trạng Kiot/Cake, scope và release thực. Phân biệt current/legacy, demo/mock/preview/stable/production. Lập kế hoạch theo J00–J16, priority, owner, dependency, estimated effort và target từng tiêu chí.

BƯỚC 2 IMPLEMENT: ưu tiên small wins cho Open Kế Toán (demo entry, app-page template, install prompt, 5 bài học + 5 case, copy prompt + test), rồi nhân sang Kiot/Cake đúng readiness. Tận dụng Growth/Tracking/Platform/Open BA/One Silk/Trust/VFER/UAR/contract standards hiện có; không dựng hệ thống dữ liệu thứ hai, không tăng runtime score vì có copy. Mỗi page dùng ngôn ngữ người dùng, một lợi ích và CTA rõ; không có claim không chứng minh. Ưu tiên mã nguồn được phép sử dụng, không sao chép UI độc quyền, không đưa secrets hay dữ liệu khách vào demo/prompt.

BƯỚC 3 VERIFY: kiểm CI + e2e theo repo, clean install và sandbox nếu có quyền; 5–10 người mới thực hiện các nhiệm vụ trong mục 8, đo click/time/success, log blocked/not run. Kiểm private access, auth, scope, tenant isolation, reset, no prod writes. Không nới security hoặc accounting gate để demo. Chạy desktop/mobile, VI/EN, keyboard, accessibility, link, status, source freshness, file metadata. Không push main/deploy nếu chưa có quyền; PR staged, deploy theo quy trình và smoke sau deploy. Nếu thiếu access, báo blocker/owner.

BƯỚC 4 REPORT: UJS before→after→delta, verified coverage, app/role views, evidence URLs/PR/commit, actual expected logs, blockers, next actions. Dùng scorecard cũ nơi phù hợp nhưng giữ UJS riêng. Tiêu chí 5 điểm phải có bằng chứng và điều kiện đạt; đích >=95/100 + hard gates, không làm dashboard “đẹp” để tạm tính tăng điểm. Báo rõ đã implement, staging-ready, deployed, verified live khác nhau.

## 8. Nhiệm vụ kiểm tra người dùng và KPI (mục tiêu đề xuất)
| Test | Người mới phải làm được | Target (mục tiêu, chưa đo) |
|---|---|---|
| T01 | Xem homepage, nói Bizcity/Open Backend giúp gì, chọn đúng bước | 4/5 người đúng >=3/4 câu sau 15 giây |
| T02 | Tìm “phần mềm kế toán mã nguồn mở”, “quản lý bán hàng”, “CRM”, “kho”, “chốt ca lệch tiền két” | >=90% tìm đúng route/result trong 60s |
| T03 | Truy cập demo mỗi app/preview từ landing | <=2 clicks; rõ dữ liệu mẫu, version, trạng thái |
| T04 | Thực hiện bài mẫu 1 quy trình có data và output | >=80% hoàn thành không cần hỗ trợ; đo time P50/P90 |
| T05 | Cài phiên bản hỗ trợ theo hướng dẫn AI | >=80% fresh installs thành công; logs + lỗi/khôi phục |
| T06 | Tìm case/BA từ app và quay lại module/demo | <=3 clicks, đọc đúng rule, biết nguồn/version |
| T07 | Tạo yêu cầu mới, copy prompt, chọn skill và giao agent | >=80% prompt chứa đủ source/scope/test/expected |
| T08 | Chạy test và giải thích pass/fail; lỗi không bị che | 100% test có receipt/expected vs actual, NOT RUN riêng |
| T09 | Chọn module tương thích, hiểu integration boundary | 100% nguồn/compatibility và docs; verified flow |
| T10 | CEO hiểu giá, dữ liệu, vận hành, tìm hỗ trợ | >=80% có thể nêu đúng chi phí/giới hạn và next action |
Không fabricate người thử, thời gian hay event. Báo cohort, disqualifications, sample size; nếu chưa có analytics/consent thì “chưa đo”. Dùng existing analytics thay vì tự thêm tracking nhạy cảm.

KPI funnel: organic landing impressions/clicks; search success rate (correct result/queries); app discovery; demo_open → demo_start → first_task_completed; install_start → healthcheck_pass; guide_completed; skill_selected → prompt_copied → agent_task_verified; request_submitted → acknowledged; verified integrations; returning usage. Tách click với thành công, count unique consented session, không infer adoption từ GitHub star. Đo nhóm app, locale, device, first-time vs returning, window/date. Thêm error budget CTA/link, stale content, unknown status. Không log raw prompts/token secrets, dữ liệu DN hoặc PII ngoài quyền. Tái sử dụng existing tracking mechanisms.

## 9. Rollout và hard gates
- Wave 0: J00 baseline & ownership. G/W/P/T xác định nguồn.
- Wave 1 (<=75 điểm mục tiêu): J01–J05, J15 trọng tâm Open Kế Toán; chữa login demo barrier (nếu runtime chưa cho guest, CTA chính xác + video/demo guide, không claim solved), app cards, cài, hướng dẫn.
- Wave 2 (>=85): J06–J11, catalog/cases/skills/BA và prompt. Kiot/Cake rõ preview; bài học/task thật.
- Wave 3 (>=95 verified): J12–J16, integration evidence, tests, production readiness, user testing/CI/QA.
- Mỗi work item có owner, actual baseline/target, timebox, source, PR dependency, next action. Không gán số ngày dự kiến nếu chưa estimate từ đội.

Hard gates (không cộng bù): 0 link/CTA trọng yếu chết hoặc dẫn sai status; 0 quảng cáo demo có thể thao tác khi chỉ có login/preview không giải thích; 0 unsupported claims; 0 private/production data leak; 100% app/critical module version/status/evidence hoặc unknown rõ; 0 auth/tenant/accounting bypass; canonical/legacy/projection không hỏng; không deploy ngoài quyền. Với critical demo/installation/integration chưa test thật, không chấm 5; release báo blocker thay vì “đạt”.
Report field: item_id | baseline_estimate | baseline_verified/null | target | after_verified/null | delta | coverage evidence | URL | source SHA/version | task/test id | status PASS/FAIL/NOT RUN/BLOCKED | owner | PR | blocker | next action | as_of.
Giữ các score CER/M1–M5, Phase 049, Trust, Growth brand riêng; metric reuse từ source thật. Không sum điểm khác loại.

## 10. Nguồn audit (public URLs, 30/12/2026, một số snapshot cũ)
- https://bizcity.vn/
- https://bizcity.vn/open-backend/
- https://bizcity.vn/san-pham/open-ke-toan/
- https://bizcity.vn/san-pham/open-kiot/
- https://bizcity.vn/san-pham/open-cake/
- https://ketoan.bizcity.vn/ (browser live: tới /dang-nhap, chưa thao tác sau login)
- https://bizcity.vn/tu-cai-dat/
- https://bizcity.vn/dung-thu-mien-phi/
- https://bizcity.vn/huong-dan/
- https://bizcity.vn/nghiep-vu/ke-toan/
- https://bizcity.vn/open-ba/
- https://bizcity.vn/tinh-huong/
- https://bizcity.vn/tinh-huong/chot-ca-lech-tien-ket/
- https://bizcity.vn/module/
- https://bizcity.vn/vibe-anything/
- https://bizcity.vn/vibe-anything/clone-everything/
- https://bizcity.vn/vibe-anything/excel-to-anything/
- https://github.com/hoanganh8389/open-backend
- https://github.com/hoanganh8389/open-ketoan
- https://github.com/hoanganh8389/open-kiot
- https://github.com/hoanganh8389/open-cake
- Tài liệu trước: BIZCITY-OPEN-BACKEND-FIRST-GROWTH-WEBSITE-BRIEF.md (29/12/2026, Library).
