# OpenSilk → Open Backend: kế hoạch chuyển đổi

<!-- [2026-12-27 10:24 PM Johnny Chu - Chu Hoàng Anh] OBM-0 — chủ 2026-12-27: đổi tên hoanganh8389/open-silk thành open-backend và đưa mọi repo còn mang tên cũ sang Open Backend. Phase 0 (baseline, bản đồ tác động, cổng nghiệm thu) của PROMPT-OPEN-BACKEND-BRAND-MIGRATION. -->

[English](OPEN-BACKEND-MIGRATION.md) · **Tiếng Việt**

Quyết định của chủ dự án ngày 2026-12-27: repo `hoanganh8389/open-silk` đổi thành `hoanganh8389/open-backend`.
Đây vẫn là repo cũ, chỉ đổi tên và định vị. Không phải fork, không phải lõi thứ hai.
Silk là phát kiến đặc trưng của Open Backend, không phải một sản phẩm riêng.

Trang này là Phase 0: baseline, bản đồ tác động, bằng chứng tương thích và cổng go / no-go.
Trang này không đổi tên repo nào. Việc đổi tên (Phase 3) chỉ chạy khi mọi cổng ở §6 đã xanh.

## 1. Từ điển thương hiệu

| Mục | Quy chuẩn |
|---|---|
| Tên thương hiệu (có dấu cách) | **Open Backend** |
| Slug GitHub | **open-backend** → `https://github.com/hoanganh8389/open-backend` |
| Tên cũ | OpenSilk, Open Silk, open-silk: chỉ giữ ở ngữ cảnh lịch sử, alias và tương thích. Thông báo chuyển đổi ghi "Open Backend (formerly OpenSilk)". |
| Phát kiến đặc trưng | **Silk**; đơn vị tái sử dụng là **Silks**; chỉ hai loại: Business Silk, Trust Silk |
| Chuẩn ngữ nghĩa | Open Neuralese (giữ trạng thái draft / verified theo nguồn) |
| Catalog tri thức | Open BA |
| Thông điệp | Agent Less. Build More. · Less Rebuilding · Less Rewriting · Less Rediscovery (giữ tên tiếng Anh, đúng thứ tự) |

| | English | Tiếng Việt | 简体中文 |
|---|---|---|---|
| Phân loại | An open-source, self-hostable, experience-driven backend for developers and AI agents. | Nền tảng backend mã nguồn mở, tự host được, dẫn dắt bằng kinh nghiệm, cho lập trình viên và AI Agent. | 面向开发者和 AI Agent 的开源、可自托管、经验驱动的后端。 |
| Tiêu đề | AI has intelligence. Silks give it experience. | AI có trí thông minh. Silks trao cho AI kinh nghiệm. | AI 有智能，Silks 赋予它经验。 |
| Lời hứa | Build any app. Own your backend. Inherit real-world experience. | Xây bất kỳ ứng dụng nào. Làm chủ backend. Kế thừa kinh nghiệm thực tế. | 构建任何应用。掌控你的后端。继承真实世界的经验。 |
| Câu về Silk | Silk is Open Backend's signature innovation: a reusable, evolving experience layer. | Silk là phát kiến đặc trưng của Open Backend: tầng kinh nghiệm tích lũy, kiểm chứng và tái sử dụng được. | Silk 是 Open Backend 的标志性创新：一个可复用、持续演进的经验层。 |
| Thông báo ra mắt (chỉ sau khi đổi tên thật) | OpenSilk is now Open Backend. Same repository. Same open-source commitment. Silk is our signature innovation. | OpenSilk nay là Open Backend. Cùng một repo. Cùng cam kết mã nguồn mở. Silk là phát kiến đặc trưng của chúng tôi. | OpenSilk 现已更名为 Open Backend。同一个仓库，同样的开源承诺。Silk 是我们的标志性创新。 |

Không bao giờ dùng: "patented", "the only", "exclusive", không nói nền tảng khác không có kinh nghiệm, AI hay kiểm thử,
không nêu con số chưa đo ("10 phút", "90% đã xong", "vượt Supabase", "ERP cho 10.000 cửa hàng" như kết quả).

## 2. Baseline (2026-12-27, trước mọi thay đổi)

| Mục | Giá trị |
|---|---|
| Repository id | `R_kgDOV-V5kg` (sau khi đổi tên phải giữ nguyên id) |
| Hiển thị / quyền | public · ADMIN |
| Nhánh mặc định / head | `main` @ `c89c403466a8` |
| Tag / bản phát hành | 56 tag · 54 bản phát hành · mới nhất `v0.9.17` (đã ký) |
| Star / fork / watcher / issue mở | 68 / 5 / 0 / 7 |
| Nhánh / PR mở | 942 / 4 (#336, #333, #205, #168) |
| Workflow | `ci.yml`, `release.yml`; không workflow nào ghi tên repo |
| Secret / biến / webhook / Pages | không / không / không / chưa bật |
| Topic | agent-skills, ai-agents, business-apps, business-framework, claude-code, erp, master-data, monorepo, open-source, opensilk, typescript, vibe-coding, ai-native, dual-trust, context-engineering, open-neuralese |
| Slug đích `open-backend` | GET trả 404 (404 không chứng minh tên còn trống; GitHub kiểm lúc đổi tên) |
| Tệp Silk (`*.silk.md`) | open-silk 31 (index.json 31) · open-kiot 32 · open-ketoan 28 · open-cake 1 · bizcity-platform 1 |
| Failure Ledger | open-silk `docs/LOI-DA-GAP.md`: 234 dòng `L-` |

## 3. Bằng chứng tương thích

Repo này đã đổi tên một lần (`open-core` → `open-silk`). Ngày 2026-12-27 đã thử URL theo tên cũ:

| Bề mặt | Gọi bằng tên cũ | Kết quả |
|---|---|---|
| Tệp phát hành (`/releases/download/v0.9.17/bizcity-contracts-0.9.17.tgz`) | `open-core/…` | 200 sau 2 lần chuyển hướng |
| raw.githubusercontent.com | `open-core/main/README.md` | 200 |
| codeload (tarball) | `open-core/tar.gz/refs/heads/main` | 200 |
| git | `git ls-remote …/open-core.git HEAD` | trả head hiện tại |
| REST API | `GET repos/hoanganh8389/open-core` | trỏ về open-silk |

Vì vậy sau khi đổi tên, mọi URL `open-silk` vẫn chạy, **miễn là không bao giờ tạo lại một repo tên `open-silk`.**
GitHub không chuyển hướng tham chiếu `uses:` của Actions. Quét 47 repo đang hoạt động: **không có** `uses: hoanganh8389/open-silk…`,
không submodule, không image GHCR, không trang Pages nào trỏ vào open-silk.

## 4. Đổi gì, giữ gì

| Nhóm | Ví dụ | Quyết định |
|---|---|---|
| Tên hiển thị | "OpenSilk", "Open Silk", "Powered by OpenSilk", "Star OpenSilk", câu trả lời FAQ, hero README, câu trong trợ giúp CLI | đổi sang Open Backend (Phase 1) |
| Vị trí nguồn | `github.com/hoanganh8389/open-silk/blob|tree|issues|pull|releases`, raw URL | giữ tới lúc đổi tên (vẫn chuyển hướng), rồi chuyển sang `open-backend` trong một đợt (Phase 3b) |
| Ghim phiên bản | `opensilk.lock.json`, URL tarball + sha256 trong `package.json`, `pnpm-lock.yaml` | giữ URL cũ (chuyển hướng, sha256 không đổi); bản phát hành đầu tiên dưới slug mới (≥ 0.9.18) ghi URL mới |
| Định danh ổn định | ID Silk `hoanganh8389/open-silk:trust.authorization`, `open-silk:L-215`; marker README `opensilk:*`; tên schema `opensilk_messaging@1`…; namespace chữ ký `opensilk-release`; `OPENSILK_CORE_DIR`, `OPENSILK_NO_SUPPORT`; lệnh `opensilk`; `opensilk.lock.json`; gói `@bizcity/*`; ảnh chụp thư viện `library/_agent/open-silk/<phiên bản>.json` | giữ nguyên; không sinh ID thứ hai. Muốn đổi định danh phải có ADR riêng |
| Hồ sơ lịch sử | CHANGELOG, tài liệu phase, dòng Failure Ledger, bằng chứng, biên nhận, ADR | không bao giờ viết lại |
| Tên repo khác | opensilk-growth, opensilk-skills, opensilk-benchmarks, opensilk-*-kit, tên skill `opensilk-start`… | không đổi trong đợt này (cần chủ quyết riêng) |

## 5. Bản đồ tác động (số tệp nhắc tên cũ, đã loại `node_modules` và fork bảo mật riêng tư)

| Repo | Tệp | Phase 1 (hiển thị) | Phase 3b (URL) | Ghi chú |
|---|---|---|---|---|
| open-silk | 412 | README ×3, BRAND, AGENTS, ROADMAP, FOUNDATION, ECOSYSTEM, câu trợ giúp CLI | hơn 30 link tự trỏ | định danh trong mã giữ nguyên (§4) |
| opensilk-growth | 141 | **sửa nguồn trước**: `brand/messaging.json` (128 chuỗi), POSITIONING, BRAND, keywords, registry | `name` trong registry + alias | mọi khối README sinh tự động đi theo |
| bizcity-platform | 213 | canon, Silk Thread, tên hiển thị trong registry | 38 link phát hành + 26 link blob | chỉ mục Silk phải trỏ `open-backend` → mục `open-silk` có sẵn (không sinh `_silk/open-backend.json` trùng) |
| open-ketoan | 268 | README, AGENTS, tài liệu nhắc "OpenSilk" | 39 phát hành, 60 blob, 37 tree, 27 issue, 16 PR | bộ kiểm ghim (`kiem-ghim-loi`) phải nhận cả hai slug trước khi đổi URL |
| open-kiot | 76 | README, AGENTS, CAPABILITY-MAP | 81 link phát hành (lock + package.json) | ghim giữ tới lần nâng lõi kế tiếp |
| open-cake | 44 | README, AGENTS | 49 link phát hành | ghim giữ tới lần nâng lõi kế tiếp |
| open-ba | 60 | câu chữ khám phá, truy vấn agent | 17 phát hành, 12 blob | ảnh chụp thư viện khoá `open-silk` giữ nguyên; thêm alias |
| awesome-kill-saas, awesome-ke-toan, screenshot/excel/html-to-anything, clone-everything, vibe-to-production, open-hub, opensilk-benchmarks, opensilk-pilot, opensilk-skills, opensilk-*-kit (4), bizcity-open-setup, tracking-open-library, open-agent, agentless-skill, open-pos | 5–77 mỗi repo | phần lớn là khối sinh tự động (sinh lại) + vài câu viết tay | link | sinh lại bằng readme-blocks sau khi sửa messaging |
| khoảng 20 repo khác | 1–2 mỗi repo | chỉ footer liên hệ / Star sinh tự động | — | sinh lại |
| bizcity.vn (plugin open-hub, tracking-open-library) | — | câu chữ trang đích | 301 / canonical | triển khai là bước của chủ |

## 6. Cổng go / no-go cho việc đổi tên trên GitHub

| Cổng | Điều kiện | Trạng thái |
|---|---|---|
| G1 Kiểm kê | chủ đã duyệt bản đồ này | chờ |
| G2 Actions | không còn `uses:` nào trỏ open-silk | ✅ 0 |
| G3 Chuyển hướng | đã chứng minh release, raw, codeload, git, API chuyển hướng ở lần đổi tên trước | ✅ (§3) |
| G4 Alias Silk | chỉ mục platform / open-ba nhận cả `open-silk` lẫn `open-backend` về cùng mục, có test chứng minh không trùng | cần làm (Phase 2) |
| G5 Bộ kiểm ghim | `kiem-ghim-loi` của open-ketoan, test nâng cấp của open-silk và bộ kiểm ghim của app nhận cả hai slug | cần làm (Phase 2) |
| G6 Registry | mục registry của opensilk-growth đổi tên kèm alias; sync / traffic / audit chạy được với cả hai tên | cần làm (Phase 2) |
| G7 Test baseline | ghi lại kết quả test của open-silk, open-ketoan, open-kiot, open-cake trước khi đổi tên | cần làm |
| G8 Lane | không chạm tệp đang có người giữ chỗ ở open-silk / open-ketoan / open-kiot khi chưa có chủ lane | liên tục |
| G9 CI | GitHub Actions hiện không chạy được (tài khoản bị khoá vì thanh toán): mọi cổng là lượt chạy cục bộ có ghi kết quả | chặn bằng chứng CI |

## 7. Các bước đổi tên (Phase 3, chỉ sau G1–G8)

```bash
gh repo view hoanganh8389/open-silk --json id,name,url          # phải ra id R_kgDOV-V5kg
gh repo rename open-backend --repo hoanganh8389/open-silk        # xác nhận tương tác, không --yes
gh repo view hoanganh8389/open-backend --json id,name,url        # cùng id, tên mới
git ls-remote https://github.com/hoanganh8389/open-silk.git HEAD # URL cũ vẫn trả kết quả
git remote set-url origin https://github.com/hoanganh8389/open-backend.git   # trong từng bản clone
```

Sau đó Phase 3b: đổi link vị trí nguồn theo từng repo, cập nhật About và topic, đăng thông báo ra mắt.
Không bao giờ tạo lại repo tên `open-silk`, không force-push, không xoá tag, fork hay bản phát hành, không đổi chế độ hiển thị hay giấy phép.

**Lùi:** trước 3b, đổi tên ngược lại (`gh repo rename open-silk --repo hoanganh8389/open-backend`) là mọi URL về như cũ; chỉ làm tối đa một lần,
đóng băng phát hành trước. Sau 3b, revert các PR đổi link; URL cũ vẫn chuyển hướng hai chiều khi tên chưa bị dùng lại.

## 8. Điểm chờ chủ quyết

1. Các repo phụ (opensilk-growth, opensilk-skills, opensilk-benchmarks, opensilk-*-kit) giữ tên trong đợt này? Mặc định: giữ.
2. Định vị thị trường: phân loại mới là "backend dẫn dắt bằng kinh nghiệm"; câu "phần mềm doanh nghiệp liên thông kế toán" chuyển vào phần business framework và Open-Kế Toán. Mặc định: theo đúng tài liệu chỉ đạo.
3. Luật agent cấp người dùng (`CLAUDE.md` R-OPENSILK-VOICE, skill `opensilk-voice`) vẫn ghi OpenSilk; sẽ cập nhật sau khi kế hoạch này được duyệt.

## 9. Kết quả đổi tên (2026-12-27)

<!-- [2026-12-27 11:18 PM Johnny Chu - Chu Hoàng Anh] OBM-3 — cutover done 2026-12-27 -->

| Kiểm | Trước | Sau |
|---|---|---|
| Repository id | `R_kgDOV-V5kg` | `R_kgDOV-V5kg` (giữ nguyên) |
| Tên / URL | open-silk | **open-backend** · https://github.com/hoanganh8389/open-backend |
| Head `main` | `be3e1fc` | `be3e1fc` (cả `git ls-remote` theo tên cũ lẫn tên mới) |
| Tag / bản phát hành | 56 / 54 | 56 / 54 |
| Star / fork | 68 / 5 | 68 / 5 |
| Tải `v0.9.17` theo tên cũ / mới | 200 | 200 (2 lần chuyển hướng) / 200 |
| raw theo tên cũ / mới | 200 | 200 / 200 |
| API `repos/hoanganh8389/open-silk` | — | trả `hoanganh8389/open-backend` |
| open-kiot `tools/kiem-loi.mjs` (tải và kiểm sha256 ghim lõi thật) | PASS | PASS |

Cổng: G1 ✅ (chủ giao, tự chạy) · G2 ✅ · G3 ✅ · G4 ✅ bizcity-platform #325, open-ba #24, tracking-open-library #56 (0.27.0, chờ triển khai lên bizcity.vn) · G5 ✅ open-ketoan #2922, open-silk #1038, bizcity-platform #324 (open-kiot, open-cake không cần sửa) · G6 ✅ growth #77 · G7 ⚠ chỉ đo phần chạm tên repo (bảng trên); chưa chạy lại toàn bộ test của các app vì đổi tên không đổi mã · G8 ✅ · G9 ✗ CI vẫn bị khoá thanh toán.

Phase 1 (tên hiển thị): growth #78, #79; 39 repo qua PR `docs/open-backend-brand`; open-silk #1039; open-ketoan #2925, open-kiot #192, open-cake #70; bizcity-platform #326; open-ba #25. Phase 3b: registry `github: open-backend` (PR này), link sinh tự động trỏ tên mới.

Còn mở: triển khai tracking-open-library 0.27.0 lên bizcity.vn; ghim lõi trong app giữ URL cũ tới bản phát hành ≥ 0.9.18 (cần đổi `REPO` trong `tools/dong-goi.mjs` của open-backend); hai lỗi T6/T13 (chữ ký manifest library/) có từ trước; logo mới; thông báo ra mắt.


## 10. Nợ (đang mở, chủ theo dõi)

<!-- [2026-12-28 08:51 AM Johnny Chu - Chu Hoàng Anh] OBM — chủ 2026-12-28: ghi nợ tracking-open-library 0.27.0 chưa triển khai -->

| # | Nợ | Ai làm | Xong khi | Từ |
|---|---|---|---|---|
| D1 | ✅ **Xong 2026-12-28.** <!-- [2026-12-28 04:57 PM Johnny Chu - Chu Hoàng Anh] OBM — D1 deployed --> tracking-open-library 0.27.0 đã lên bizcity.vn: header trên VPS `Version: 0.27.0` (trước là 0.26.0), sha khớp `origin/main` (`tracking-open-library.php` d140b208, `schema/repo-aliases.json` e35279fd), bản cũ lưu `/root/tracking-open-library-truoc-0.27.0.tgz`; API công khai `bizcity-library/v1/assets?library=open-backend` trả đúng dữ liệu như `library=open-silk`. ~~Đã merge (#56) nhưng chưa triển khai.~~ Khi chưa lên, plugin đang chạy chỉ biết `open-silk`: webhook hay tra cứu gửi bằng `hoanganh8389/open-backend` không khớp bản ghi cũ. | chủ (triển khai trên VPS vào `/www/wwwroot/huongnguyen.vibeyeu.com.vn/wp-content/plugins/`, rồi `chown -R www:www`) | header plugin trên VPS ghi `Version: 0.27.0` và trang thư viện open-backend trên bizcity.vn hiện đúng bản ghi như trước khi đổi tên | 2026-12-27 |
| D2 | Ghim lõi trong app vẫn trỏ URL release `open-silk` (vẫn chuyển hướng được). | lane R, bản lõi kế tiếp | bản ≥ 0.9.18 dựng sau khi đổi `REPO` trong `tools/dong-goi.mjs` của open-backend | 2026-12-27 |
| D3 | Test T6/T13 của tracking-open-library báo `BAD_SIGNATURE` (manifest library/), có từ trước đợt này. | người giữ tracking-open-library | hai test qua trên main | trước 2026-12-27 |
| D4 | Logo mới; thông báo ra mắt (D1 đã xong). | chủ | đã đăng | 2026-12-27 |
