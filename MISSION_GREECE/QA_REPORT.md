# Báo cáo kiểm thử — 28/11/2026

## ĐÃ TRIỂN KHAI
- React/TypeScript, registry 28 slide, bảy game tại tám vị trí, bốn nhiệm vụ độc lập, panel Presenter Anh/Việt/song ngữ.
- Video mở đầu để trống, Play/Pause/Skip/Fullscreen, chọn MP4 tại máy hoặc thay dist/media/opening.mp4 không build lại.
- Lưu phiên localStorage, reset game/nhiệm vụ/toàn phiên, xác nhận hoàn thành nhiệm vụ, reset toàn phiên cần xác nhận.
- Extended Quest, công thức/đồ thị SVG, tệp nguồn tham chiếu và hướng dẫn mở lại.

## ĐÃ KIỂM THỬ VÀ ĐẠT
- TypeScript strict và Vite production build.
- 10 unit/structural tests: 28 ID, đủ hai ngôn ngữ, điều hướng, vị trí game, tỷ lệ nợ (100/125/83,33), debt dynamics (+18,96pp/168,96%), giới hạn 100 điểm, phiếu zero, thứ tự vòng lặp, giao điểm mô hình.
- Browser Chromium production: 36 kiểm tra, không lỗi runtime. Xem tests/report.json.
- 84 ảnh responsive tại 1920×1080, 1366×768 và 820×1180; kiểm tra không tràn ngang và xem contact sheet.
- Game evidence theo thứ tự tùy ý/reset; prediction/reveal/reset cung tiết kiệm và AD; debt presets; phiếu hai vòng; loop đúng/sai; allocation 100; Extended Quest.
- Skip khi thiếu video, mở briefing trong H01, tới H02; chọn mission, kết thúc mission quay hub; lưu qua reload; đổi script; fullscreen API và chặn notes trong fullscreen.
- Reload và game hoạt động khi chặn mọi request ngoài localhost. Offline ở đây là production qua local server; không tuyên bố hỗ trợ file:// hay service-worker caching.

## CHƯA XÁC MINH / BỊ CHẶN
- Exact ThreeUI: thiếu shared stylesheet theo SHA yêu cầu; dùng activation fallback được ghi nhãn. Hai original files khớp SHA và được lưu trong src/vendor. Xem THREEUI_VERIFICATION.md.
- Không có audio SYSTEM được phê duyệt: briefing chữ, điều khiển thủ công; không có voice/caption đồng bộ.
- Video thật chưa được cung cấp: chưa kiểm thử decode/play/pause/end của video thật, âm thanh, codec hoặc video fullscreen trên thiết bị thực. Không tạo footage thay thế.
- Presenter là panel rehearsal trong cùng cửa sổ, không có cửa sổ thứ hai đồng bộ. Không mở trong fullscreen; vẫn phải tránh chia sẻ notes khi chiếu cửa sổ ở chế độ thường.
- Fullscreen được thử trong Chromium headless, chưa kiểm thử máy chiếu, Safari/iOS, thiết bị chạm thật hoặc trình đọc màn hình.
- Ảnh responsive hỗ trợ đánh giá bố cục, không chứng minh mọi trạng thái game và mọi độ dài nội dung đều hoàn hảo.
- A04/A05/D05 giữ cảnh báo số liệu chờ xác minh, không thay vintage âm thầm.


## Cập nhật UplinkLoader nguyên gốc
Cả ba source SHA-256 đã khớp; component gốc được tích hợp, thay opening dự phòng trước đây. Xem THREEUI_VERIFICATION.md và tests/uplink-report.json. Google Fonts trong iframe gốc cần Internet để giữ đúng Geist Mono; hiệu ứng vẫn chạy offline bằng font dự phòng của mã gốc. Audio SYSTEM vẫn chưa có. Những ghi chú cũ về thiếu CSS ThreeUI đã được thay thế bởi cập nhật này.
