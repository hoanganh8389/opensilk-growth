# Chiến lược tăng trưởng OpenSilk

[English](STRATEGY.md)

## Định vị

**Đừng đốt token AI để xây lại cùng một hạ tầng doanh nghiệp.**

Hạng mục: nền móng mã nguồn mở, AI-native cho ứng dụng doanh nghiệp. Chúng ta không cạnh tranh như "thêm một ERP nữa". Chúng ta giành đúng một khoảnh khắc: lập trình viên nhờ coding agent làm app doanh nghiệp và thấy nó đốt token để dựng lại khách hàng, hàng hoá, chứng từ, phân quyền, tích hợp. OpenSilk là câu trả lời cho câu hỏi "làm sao để ngừng việc đó?".

Thông điệp ngôi sao Bắc Đẩu: **Bắt đầu với 90% đã hoàn tất, chỉ cần bổ sung thêm tài liệu nghiệp vụ.** Từ khoá ngôi sao Bắc Đẩu: **Start with 90% done** ("build business software" là cụm phụ). "Reduce Claude Code token usage" chỉ còn là cụm phụ, không còn là tiêu đề. Repo nào cũng chạm tới nó; mỗi repo còn giữ một từ khoá nghiệp vụ riêng (ERP, kế toán, CRM, POS, dữ liệu gốc).

Tuyên bố: "Bắt đầu với 90% đã hoàn tất" là **mục tiêu** cho tới khi `opensilk-benchmarks` công bố kết quả tái lập được (xem `brand/messaging.json` → `claimsPolicy`). Trung thực là một phần của định vị: dev vốn nghi ngờ các lời hứa tiết kiệm token, nên ta thắng bằng cách công khai phương pháp đo.

## Ba tài sản chiến lược

| Tài sản | Nhiệm vụ | Nắm giữ |
| --- | --- | --- |
| [opensilk-skills](https://github.com/hoanganh8389/opensilk-skills) | Năng lực: agent làm được gì với OpenSilk | Agent Skills, plugin marketplace cho Claude Code, cách cài cho Cursor / Codex / Gemini CLI |
| [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) | Bằng chứng: giá trị có thật không? | phương pháp, đề bài, bộ đếm token, kết quả |
| opensilk-growth (repo này) | Phân phối: ai tìm thấy nó | tuyên bố giá trị, bản đồ từ khoá, registry repo, audit SEO + AI search, cẩm nang nội dung và gieo cộng đồng |

Mọi sản phẩm Bizcity Open (open-ketoan, open-cake, open-kiot, open-silk, các kit sau này) cắm vào ba tài sản này thay vì tự làm marketing cho developer từ đầu: đăng ký repo, phát hành một skill, thêm một đề bài benchmark.

## Bánh đà

```
skill → dev dùng thử → chạy benchmark → số liệu có nguồn
  ↑                                              ↓
thêm kit, skill ← người đóng góp ← được tìm thấy ← nội dung + thứ hạng
```

## Phễu và tài sản phục vụ từng bước

1. **Tìm thấy**: GitHub search (mô tả, topic, từ khoá ở H1/H3), câu trả lời AI (llms.txt, mục viết theo dạng hỏi–đáp), awesome list.
2. **Dùng thử** trong 2 phút: khối "Try this prompt" + `install-skill` + `/plugin marketplace add hoanganh8389/opensilk-skills`.
3. **Tin**: bảng trạng thái trung thực trong mỗi kit; phương pháp và lượt chạy trong opensilk-benchmarks.
4. **Áp dụng**: kit ghim nguồn đã kiểm; `plan → fetch → deps → verify`.
5. **Đóng góp**: CONTRIBUTING.md ở mọi repo; luồng "ứng viên lõi" từ skill.

## Bản đồ từ khoá

Nguồn chuẩn: [`registry/keywords.json`](../registry/keywords.json). Bảng nhóm từ khoá giống bản tiếng Anh; cột nhóm tiếng Việt: Tiết kiệm token, Vibe coding, ERP, Framework, Kế toán, Bán lẻ, Dữ liệu, Kiến trúc, Skill, Tự chủ, CRM, Bằng chứng.

## Chuẩn được thi hành bằng máy

- `brand/messaging.json` là nơi duy nhất viết tuyên bố giá trị. README nhận nó qua khối sinh tự động.
- `registry/repositories.json` giữ mô tả, topic, vai trò và danh sách file bắt buộc của từng repo.
- Workflow dùng lại `repo-seo.yml` audit mỗi repo khi push; `ecosystem.yml` audit tất cả hằng tuần. Tại máy: `npm run audit`.

## Nhịp làm việc

| Khi nào | Việc |
| --- | --- |
| Mỗi lần push | audit repo (workflow, hoặc `npm run audit` khi Actions chưa chạy được) |
| Hằng tuần | `npm run audit:remote`, `npm run discover` |
| Hằng tháng | `npm run visibility`; làm tiếp hai cụm từ khoá yếu nhất |
| Mỗi bản phát hành | `skill-publishing`, CHANGELOG, một bài viết, ghi sổ gieo cộng đồng |

## 90 ngày đầu

| Tuần | Kết quả |
| --- | --- |
| 1–2 | Chuẩn chạy: ba tài sản công khai, mọi kit qua audit, metadata đồng bộ, profile README, ghim repo |
| 3–6 | Đề bài benchmark đầu (`crm-contacts`) chạy N=5 mỗi nhánh; bài phương pháp (EN + VI); gửi opensilk-skills vào awesome list Claude Code / Cursor / agent skills |
| 7–10 | Đề bài thứ hai (`pos-to-ledger`); công bố trung vị trung thực; Show HN bằng phương pháp, không bằng lời hứa |
| 11–13 | Xem `reports/visibility-*`; top 10 GitHub search cho ít nhất 6 từ khoá chính; lên kế hoạch kit tiếp |

## Chỉ số

- Thứ hạng GitHub search theo từ khoá chính (`npm run visibility`).
- Số lần câu trả lời AI nhắc tới OpenSilk theo từng engine (bảng tay trong cùng báo cáo).
- Sao, lượt clone duy nhất và nguồn giới thiệu mỗi repo (GitHub traffic API).
- Số lượt benchmark đã chạy và trung vị chênh lệch token theo đề bài.
