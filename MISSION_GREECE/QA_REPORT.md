# MISSION GREECE V6 — Kiểm thử và giới hạn

## Đã triển khai
- Giữ 28 cảnh, bốn nhiệm vụ, bảy game tại tám vị trí, script Anh–Việt và registry học thuật của V5.
- Cấu hình artwork riêng từng cảnh, tiền cảnh gốc có alpha, sáu họ chuyển cảnh, kinetic typography chọn lọc và chuyển động độc lập của từng lớp.
- Timeline live hữu hạn; Skip motion; điều hướng nhanh; cuộn kể chuyện chỉ ghim một số đoạn. Game giữ không gian phân tích yên.
- Vercel static config, không có login trong ứng dụng. Chưa có quyền Vercel để triển khai và xác minh lớp bảo vệ hosting.

## Bằng chứng và kiểm thử
- TypeScript strict và production build Vite đã chạy.
- 11 unit/registry tests đạt, gồm bất biến giao điểm từng frame của mô hình, tỷ lệ nợ, phân bổ100điểm, cấu trúc28cảnh và đúng vị trí game.
- Nội dung src/slides.json so với tag V5 giữ nguyên từng byte. Ba tệp ThreeUI vẫn khớp SHA đăng ký: tests/v6/content-verification.json.
- Gate sáu cảnh:17/17 kiểm tra đạt, hình học sáu trạng thái reveal nằm trong sân khấu; không có runtime error.
- Đã quay video trình duyệt thật: tests/v6-gate/V6_GATE_ACTUAL_BROWSER.webm (khoảng46giây), kèm ảnh và contact sheet. Đây là bản ghi giao diện ứng dụng, không phải video Press Scramble.
- Đã chụp và xem 28 cảnh tại1920×1080,1366×768,820×1180. tests/v6-report.json ghi kết quả hồi quy cuối; không suy diễn việc compile thành bằng chứng chất lượng chuyển động.
- Lần kiểm thử đầu phát hiện translate:none inline của GSAP ghi đè pointer depth; đã sửa kênh CSS translate có ưu tiên riêng và kiểm tra lại. Báo cáo đầu được giữ tại tests/v6/initial-layer-report.json để truy vết.
- Một số kiểm tra điều hướng ban đầu đọc state trước thời điểm chuyển cảnh; test cuối chờ trạng thái đích. Báo cáo đầu tại tests/v6/initial-regression-report.json. Chỉ báo cáo cuối mới là trạng thái bàn giao.

## Giới hạn và phần chưa xác minh
- Vercel chưa kết nối trong phiên. Không có URL Vercel production được xác minh và chưa thể khẳng định Deployment Protection đã tắt. Không dùng link Sites riêng tư thay thế yêu cầu Vercel công khai.
- Chưa có audio SYSTEM được phê duyệt: briefing chữ, không tuyên bố voice/caption đã đồng bộ.
- Video Press Scramble thật chưa cung cấp; chưa kiểm thử codec/playback/audio của footage thật. Không tạo video thay thế.
- Giữ iframe ThreeUI nguyên gốc có Google Fonts. Khi offline, hiệu ứng dùng font monospace dự phòng; không khẳng định Geist Mono offline giống bản online.
- Artwork mới là hình biểu tượng nguyên gốc, không phải tư liệu lịch sử. Đây là layered2D, không phải rendering3D.
- Presenter là panel tập dượt cùng cửa sổ; bị chặn trong fullscreen, chưa có cửa sổ thứ hai đồng bộ.
- Chưa kiểm thử Safari/iOS, máy chiếu, thiết bị chạm thật hoặc laptop yếu. Việc xem contact sheet và bản ghi không chứng minh tương đồng hoàn toàn với website trong video tham khảo.
- A04/A05/D05 giữ cảnh báo vintage chưa chốt.

## Chạy lại
`npm test` chạy bộ công thức/registry. Bộ V6 dùng tests/v6-production.mjs, tests/v6-gate.mjs và tests/v6-layer-probe.mjs, cần server production cổng4173 và Chromium. Các script V4/V5 được giữ làm lịch sử.

## Kết quả cuối sau sửa lỗi — 29/11/2026
- Hồi quy V6: **39/39 PASS**, không runtime error; 84 ảnh ở ba viewport được giữ làm bằng chứng bố cục.
- Kiểm tra lớp hình: **5/5 PASS**, bao gồm chuyển động con trỏ khác nhau theo depth và game không bị chuyển động nền gây nhiễu.
- Gate sáu cảnh: **17/17 PASS**. Unit/registry: **11/11 PASS**.
- Phiếu hai vòng và trạng thái so sánh vẫn còn sau reload; điều hướng ở biên nhiệm vụ đạt khi chờ timeline hoàn tất.
- Bản ghi sau sửa pointer: tests/v6-gate/V6_POINTER_FIXED.webm. Bản ghi đủ các hoạt động gate: tests/v6-gate/V6_GATE_ACTUAL_BROWSER.webm.
- Test trình duyệt mới, không dữ liệu đăng nhập: ứng dụng local mở được không xác thực. Điều này KHÔNG xác minh rằng Vercel Deployment Protection đã tắt; Vercel vẫn chưa kết nối trong phiên.
