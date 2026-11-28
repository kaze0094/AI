# MISSION GREECE V5 — Kiểm thử và giới hạn

## ĐÃ TRIỂN KHAI
- 28 cảnh, 4 nhiệm vụ độc lập, 7 game tại 8 vị trí; nội dung/script gốc được giữ trong registry.
- Hai chế độ chung dữ liệu: Khám phá với GSAP ScrollTrigger/parallax/pinning và Trình chiếu với sân khấu co theo viewport.
- Hình kiến trúc gốc nhiều lớp, bố cục editorial, hồ sơ điều tra, timeline, dòng giải ngân tỷ lệ thực, phân rã nợ, Solow và kết thúc ba bài học.
- ThreeUI UplinkLoader đúng 3 SHA; placeholder16:9, chọn MP4/drop-in, play/pause/replay/skip/fullscreen/mute. Video tham khảo thiết kế không dùng như footage opening.
- Presenter đầy đủ EN/VI/song ngữ, export script, notes bị chặn trong fullscreen; mode/game/reveal/mission lưu tại máy.
- Nguồn, assets, dist, lockfile, tài liệu tham chiếu và hướng dẫn đóng cùng một ZIP, bỏ node_modules/cache/secrets.

## ĐÃ KIỂM THỬ VÀ ĐẠT
- TypeScript strict + Vite production build.
- 10 test unit/registry: đủ28 cảnh, game đúng vị trí, điều hướng hợp lệ, script2ngôn ngữ, giao điểm cung cầu/AD-AS từ phương trình, tỷ lệ nợ100/125/83,33; debt dynamics18,96pp/168,96; zero votes; allocation không âm/quá100; vònglặp.
- tests/v5-report.json: 34 kiểm tra browser PASS, không có lỗi runtime.
- 84 screenshots: 28 cảnh ×1920×1080,1366×768,820×1180. 91 trạng thái hình học (84 ban đầu+7 reveal) không có nguồn/điều khiển vượt sân khấu trong bộ test.
- Đã xem bốn cảnh gate01/03/06/26 trước khi hoàn thiện; đã xem contact sheet cả28 cảnh và chỉnh tương phản các cảnh sáng.
- Chuyển chế độ giữ game; cuộn cập nhật cảnh, pinning hoạt động; reset toàn phiên cần xác nhận; lưu và khôi phục; mission biên quayhub; Presenter songngữ; notes bị chặn trong fullscreen; iframe chỉH01 và bị gỡ khi rời.
- Game evidence mở tùy thứ tự, reset; đồ thị reveal/reset; nợ invalid; phiếu2vòng; bankingloop;100điểm;ExtendedQuest. Reveal curve có animateTransform đúng hệ phương trình và reduced-motion.
- Reload/game với mọi mạng ngoài localhost bị chặn: hoạt động qua local production server. Không đồng nghĩa hỗ trợ file:// hoặc cache serviceworker.
- Xác minh original ThreeUI progress→100%→loop reset ở bản trước; ba tệp đó không thay đổi ở V5, hash vẫn khớp. V5 kiểm tra mount/unmount.

## CHƯA THỬ / GIỚI HẠN
- Video thật chưa cung cấp: chưa xác minh codec, playback/audio/ended của MP4 thật hoặc local file picker với footage thật. Không tạo footage thay thế.
- Không có audio SYSTEM được phê duyệt: briefing chữ thủ công. Không có voice/caption đồng bộ đã xác minh.
- Iframe ThreeUI nguyên gốc có Google Fonts; khi offline dùng monospace dự phòng, không khẳng định đúng font Geist Mono offline.
- Minh họa gốc không phải ảnh tư liệu. Wikimedia research/source đã xem nhưng tải ảnh bị policy403 nên không dùng ảnh đó. Xem public/art/ASSET_CREDITS.md.
- Presenter là rehearsal panel trong cùngcửa sổ, không có cửa sổ riêng đồng bộ. Chặn trong fullscreen nhưng vẫn cần tránh chia sẻ panel ở chế độ cửa sổ.
- Chromium headless; chưa xác minh máy chiếu thật, Safari/iOS, touch vật lý, screenreader, laptop yếu hoặc mọi kích thước màn hình khác.
- Ở tablet, chế độ khám phá cho phép cuộn tự nhiên; live co sân khấu nên chữ có thể nhỏ. Nội dung giải thích dài có panel đọc riêng.
- Chụp ảnh và kiểm tra hình học không chứng minh visual hoàn hảo. Đã so sánh nguyên tắc collage/typography/light-dark/scroll với video, không khẳng định tái tạo chất lượng ảnh hoặc artwork thương mại của website gốc.
- Nút Reset trong game đặt lại ngay; reset từ Presenter và reset toàn phiên cần xác nhận.
- A04/A05/D05 giữ cảnh báo vintage chưa chốt; không âm thầm thay dữ liệu.

## Tệp kiểm thử
Bộ chính: tests/v5-production.mjs, tests/v5-report.json. Ảnh contact: tests/v5-*-contact.jpg. tests/production.mjs và report.json là kiểm thử giao diện V4 lưu lịch sử, không phải bộ chính V5. `npm run test:browser` gọi bộ V5.
