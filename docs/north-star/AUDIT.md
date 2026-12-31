# Audit register và ma trận lan truyền

<!-- [2026-12-31 11:12 PM Johnny Chu - Chu Hoàng Anh] NORTH-STAR — P0 audit, chỉ đọc -->

Đọc ngày 31/12/2026 qua GitHub API và HTTP công khai. **Chỉ đọc**: không sửa repo nào ngoài opensilk-growth, không sửa website. Đây là nội dung công bố, không phải test sản phẩm. Lần đọc chỉ quét README (AGENTS.md mới ghi SHA, chưa đối chiếu nội dung từng file).

## 1. Repo

`Thư` = thư chủ đầu README · `KSN` = có KILL SAAS NOW · `AL` = có Agent Less · `EXP` = hero kinh nghiệm. Không README nào có câu tầm nhìn mới (0/23).

| Repo | HEAD | README blob | AGENTS | Thư | KSN | AL | EXP | Xung đột / ghi chú | Quyết định | Lane |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| open-backend | 098552e1 | 0484a446 | 4c111565 | | x | x | x | Bề mặt dev: hero hiện đúng audience | KEEP + REFERENCE | G3 |
| bizcity-platform | 50b4232c | 7784eb07 | 352038f0 | | x | x | x | Canon và chiến lược Agent-Centric giữ tầm nhìn đời trước (*default foundation*) làm "tầm nhìn chung" | REFERENCE + ghi chú thay thế, giữ lịch sử | G3 |
| open-ketoan | dc8781aa | 922ee746 | e765bc62 | x | | | | | REFERENCE | G4 |
| open-kiot | 850c1bd1 | 67316eab | 5eb0255a | x | x | x | | Lane B viết lại theo brief riêng | REWRITE (Lane B) | B |
| open-cake | 8147c655 | a96b3aca | 795e6905 | x | x | x | | | REFERENCE, rà sau Kiot | G4 |
| open-crm | 37fc17a4 | f67dbb97 | 1593a62f | x | x | | | API báo không có license | REFERENCE; chủ xác nhận license | G4 |
| open-pos | 819ca61f | 14db3455 | 59ca7f6c | | x | | | | REFERENCE | G4 |
| open-ba | 05ea69c3 | 3a2aaf65 | 56b94c13 | | | x | | Có mục tầm nhìn Open Backend | KEEP + REFERENCE | G5 |
| opensilk-benchmarks | 78439b78 | 6efaf489 | 38a2daa9 | | x | x | | | KEEP + REFERENCE | G5 |
| opensilk-skills | | | | | x | x | | | REFERENCE | G5 |
| opensilk-agent-kit | 142ac977 | a91683e7 | d3af7dd3 | | x | x | | | REFERENCE | G5 |
| awesome-kill-saas | f4084e70 | 33ec6dfa | 6cedba6e | | x | x | | Chiến dịch, không thắng mục tiêu cấp hệ | KEEP | G1 |
| twin-brain | d796df53 | ecd97329 | không có | | x | | | README giống hệt độ dài zalo-brain | REFERENCE; thêm AGENTS ref | G6 |
| zalo-brain | 8f87a19e | 72defb59 | không có | | x | | | Xác định bản nào là chính | REFERENCE | G6 |
| zalo-hub | 01b3b1dd | 48e60fce | không có | | x | | | | REFERENCE | G6 |
| bizcity-open-setup | a9c23d7d | 2f41a7f4 | c7fde611 | | x | | | | REFERENCE; đo install → tiếp quản | G6 |
| open-hub-client | 0923e009 | 276eff81 | 0ee4b6a1 | | x | | | | REFERENCE | G7 |
| open-hub-core (private) | a61ce0dc | 0da3e1e1 | 8051241e | | x | | | | REFERENCE | G7 |
| open-hub (private) | 614e3e6a | 2864c97f | 4765a2f9 | | x | | | **Source của bizcity.vn** | xem §2 | G2 |
| tracking-open-library | | | | | x | x | | Plugin Open BA trên web | KEEP | G5 |
| bizcity, bizcity-automation | | | | | x | | | Ngoài phạm vi Open Backend | REFERENCE nhẹ | G6 |

Chưa đọc: opensilk-erp-kit, -accounting-kit, -crm-kit, clone-everything, excel / screenshot / html-to-anything, vibe-to-production, open-agent, opensilk-pilot, agentless-skill, awesome-ke-toan, wp-vegan-hub, bizcity-twinweb-addon, bizcity-twin-notebook, bizcity-llm-router và các repo của `liberico-ai` (ngoài phạm vi công bố).

`registry/repositories.json` chỉ quản hệ Open Backend (23 mục): không có twin-brain, zalo-brain, zalo-hub, open-crm, open-pos, open-hub*, bizcity-open-setup. **Đề xuất:** giữ registry nguyên phạm vi; repo ngoài automation dùng một dòng tham chiếu canon trong AGENTS.md.

## 2. Website bizcity.vn

Source owner đã xác minh: repo private **hoanganh8389/open-hub** (`data/home.php`, `data/pages.php`, `pages/tuyen-ngon.php`); checkout cục bộ của repo này đang cũ (sau `origin/main` 49 commit) và có file sửa dở, không dùng để sửa.

| Route | HTTP | Đang nói | Quyết định |
| --- | --- | --- | --- |
| `/` | 200 | "Tự làm chủ hệ thống phần mềm doanh nghiệp bằng AI" (Owner First, `data/home.php` đổi 31/12) | KEEP |
| `/tuyen-ngon/` | 200 | "Doanh nghiệp Việt làm chủ công nghệ và dữ liệu của mình" | REWRITE một phần: thêm nguyên văn tầm nhìn |
| `/bang-gia/` | 200 | "Phần mềm 0đ. Bạn chỉ trả cho dịch vụ bạn cần." | Rà claim chi phí (hạ tầng, AI, 1API, Premium) |
| `/developers/` | 200 | Làm app không phải tự làm kế toán | KEEP |
| `/hub/` | 200 | Mô hình đề xuất, ghi rõ không cam kết lợi nhuận | KEEP |
| `/giai-phap/`, `/cong-dong/` | 200 | | KEEP |

Câu tầm nhìn mới: **0/7 trang**. KILL SAAS NOW xuất hiện trên cả 7 trang (thanh chung). Chưa chụp màn hình, chưa thử mobile, chưa test người dùng.

## 3. Voice — BLOCKED (`REPO_IDENTITY_UNVERIFIED`)

- Đã thử trên `hoanganh8389`: `bizcity-voice`, `voice`, `open-voice`, `opensilk-voice`, `bizcity-twin-voice`, `realtimeapi`, `bizcity-realtime` → 404. Tìm repo tên "voice" ở `hoanganh8389` và `liberico-ai`: không có.
- Tìm thấy cục bộ hai ứng viên **là runtime giọng nói, không phải truyền thông**: plugin `bizcity-voice-chat` (voice chat ESP32 + web, OpenAI Realtime; thư mục này nằm trong checkout của `bizcity-automation`, không phải repo riêng) và dịch vụ `realtimeapi` (bản mẫu OpenAI Realtime).
- **Cần chủ trả lời:** "Voice" trong brief là (a) kênh truyền thông, (b) voice runtime (hai ứng viên trên), hay (c) repo khác (cho URL và quyền đọc)?

## 4. Ma trận lan truyền

| Bề mặt | Audience | Ngôn ngữ | Cách lan truyền | Trạng thái |
| --- | --- | --- | --- | --- |
| growth `messaging.json`, POSITIONING, BRAND, STRATEGY, AGENTS | nội bộ, người viết | VI, EN (+ ZH trong JSON) | trong PR này | Chờ review |
| Khối sinh README (`opensilk:*`) | theo repo | VI, EN, ZH | **không đổi** | Chủ quyết có thêm dòng tầm nhìn vào khối `footer` không |
| bizcity.vn | chủ doanh nghiệp | VI | sửa tay ở open-hub | NOT RUN |
| README app (ketoan, cake, crm, pos) | chủ cửa hàng | VI, EN | một dòng tầm nhìn, sau mẫu Kiot | NOT RUN |
| README open-kiot | chủ cửa hàng | VI, EN | Lane B | Lane B báo |
| bizcity-platform canon | kỹ thuật | VI | tham chiếu + ghi chú thay thế | NOT RUN |
| Repo ngoài registry | theo repo | | tham chiếu nhẹ trong AGENTS | NOT RUN |
