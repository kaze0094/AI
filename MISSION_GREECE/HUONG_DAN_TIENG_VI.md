# MISSION GREECE — Hướng dẫn mở lại và chỉnh sửa

## Trình chiếu ngay, không cần Internet
Giải nén toàn bộ MISSION_GREECE_FINAL.zip. Cần Python 3 đã cài trên máy.
Windows: nhấp START_WINDOWS.bat. macOS/Linux: mở terminal tại thư mục dự án rồi chạy `python3 serve.py`.
Truy cập http://localhost:4173. Không mở dist/index.html trực tiếp bằng file://.
Mã nguồn và dist đã được lưu cùng nhau; không phụ thuộc tab preview. Giữ ZIP hoặc repository để mở lại phiên sau.

## Điều khiển
F: fullscreen; H: Mission Control; P: Presenter Mode; trái/phải: lùi/tiến; Space: reveal rồi bước kế tiếp; Esc: đóng overlay.
Chọn A, B, C hoặc D độc lập ở Mission Control. Cuối nhiệm vụ chọn Confirm mission completed, rồi trở về hub hoặc kết luận cuối. Không tự chuyển nhiệm vụ tiếp theo.
Các game nằm trong A02, A03, B05, C01, C04/C05, C06, D04. Hai vòng C04/C05 dùng cùng dữ liệu phiếu. Có reset riêng và reset phiên cần xác nhận.
Tiến độ lưu ở localStorage theo trình duyệt và địa chỉ phục vụ. Dữ liệu có thể mất khi xóa trình duyệt; không thay thế sao lưu mã nguồn.

## Presenter Mode Anh–Việt
Nhấn P hoặc Presenter. Chọn English/Tiếng Việt, xem kịch bản đầy đủ, câu hỏi, đáp án, thời lượng và slide kế tiếp. Có Export bilingual scripts.
CẢNH BÁO: panel nằm trong cửa sổ đang chiếu, không phải màn hình riêng. Đóng trước khi chia sẻ màn hình. Ghi chú nháp không lưu.

## Thêm video The Press Scramble, không build lại
Chép MP4 thật vào `dist/media/opening.mp4`. Thay thế cùng tên để cập nhật. Khi sửa nguồn lâu dài, lưu thêm vào `public/media/opening.mp4` để build sau giữ video.
Hoặc chọn MP4 bằng nút chọn file trên Slide01: file chỉ dùng tại máy và phiên hiện tại, không tải lên mạng.
Video gốc chưa có; vùng 16:9 cố ý để trống. Play/Pause/Skip/Fullscreen có sẵn, video kết thúc hoặc Skip đi đến activation và briefing. Không sinh video thay thế.

## Sửa và build lại
Cài Node.js 20.19+ hoặc 22.12+. Chạy `npm ci`, `npm run dev` để sửa; `npm run build`, `npm test` để kiểm tra. `npm run preview` chạy build.
Nội dung chính: src/slides.json (28 slide, lời dẫn en/vi); src/Games.tsx; src/economics.ts; src/Opening.tsx; src/style.css. Tệp gốc đầy đủ trong references/.
Đưa nguyên thư mục dự án hoặc repository cho phiên ChatGPT tiếp theo; yêu cầu đọc hướng dẫn và các báo cáo trước khi sửa.

## Phát hành và giới hạn
Có thể đưa dist lên static host bất kỳ. Giữ đường dẫn assets và media. Trên Sites hiện có manifest .openai/hosting.json; tái dùng project_id để sửa đúng site.
Xem THREEUI_VERIFICATION.md về CSS ThreeUI chưa xác minh và briefing im lặng. Không có voice/caption đồng bộ được xác minh.
Xem README_ACADEMIC.md: số liệu WDI trên A04/A05 và cảnh báo D05 chưa giải quyết, được giữ nguyên thay vì tự thay vintage.
Bộ kiểm thử và kết quả thực tế được ghi trong QA_REPORT.md; chức năng chưa thử nghiệm phải được đọc như giới hạn, không là đã đạt.

## Kiểm thử lại trong phiên tương lai
`npm test` chạy 10 kiểm thử công thức và registry. Muốn kiểm thử giao diện, chạy production server cổng 4173 rồi `npm run test:browser` (cần Chromium của Playwright; có thể cài trước bằng `npx playwright install chromium`). Ảnh gốc 84 màn hình được sinh trong tests/screenshots/ khi chạy lại, contact sheet và báo cáo đi cùng gói.
GitHub theo lựa chọn của bạn: repository kaze0094/AI, thư mục MISSION_GREECE. Để tiếp tục chỉnh sửa, tải repository rồi mở thư mục này; không cần khôi phục tab cũ.


## Cập nhật UplinkLoader nguyên gốc
Cả ba source SHA-256 đã khớp; component gốc được tích hợp, thay opening dự phòng trước đây. Xem THREEUI_VERIFICATION.md và tests/uplink-report.json. Google Fonts trong iframe gốc cần Internet để giữ đúng Geist Mono; hiệu ứng vẫn chạy offline bằng font dự phòng của mã gốc. Audio SYSTEM vẫn chưa có. Những ghi chú cũ về thiếu CSS ThreeUI đã được thay thế bởi cập nhật này.
