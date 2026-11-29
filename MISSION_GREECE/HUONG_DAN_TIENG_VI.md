# MISSION GREECE — hướng dẫn trình chiếu

Mở đường dẫn Vercel Preview được bàn giao. Trong trình duyệt mới, bài trình chiếu bắt đầu ở **The Press Scramble**. Trình duyệt đã sử dụng sẽ mở lại cảnh và trạng thái đã lưu.

## Trình chiếu trước lớp

1. Chọn **Insert / replace MP4** nếu có phim chính thức trên máy. Các nút Play, Pause, Replay, Unmute và Fullscreen điều khiển phim. Khi chưa có phim, chọn **Skip video**.
2. Sau lời chào **WELCOME, AGENT.**, chọn **Accept Mission**. Thanh Uplink xanh lá chạy xong sẽ mở Mission Control. Có thể dùng **Skip typing** và **Skip activation** để đi nhanh.
3. Chọn một trong bốn khu vực A, B, C, D. Rê chuột hoặc dùng Tab để xem hiện vật của khu vực. H02 nằm trong Index và có thể mở từ Mission Control bằng Back.
4. Dùng phím trái/phải để chuyển cảnh, Space để mở giải thích rồi tiếp tục, H để về Mission Control, F để bật toàn màn hình. **Index** đi thẳng tới bất kỳ cảnh nào trong 28 cảnh. **Skip motion** hoàn tất hiệu ứng đang chạy.
5. **Cinematic exploration** chuyển sang chế độ cuộn. Hai chế độ dùng chung dữ liệu trên cùng trình duyệt và địa chỉ web.
6. Bảy trò chơi nằm ở A02, A03, B05, C01, C04/C05, C06 và D04. Sau khi mở dịch chuyển ở A03/B05, kéo thanh dưới biểu đồ hoặc nhấn phím mũi tên trên thanh để xem điểm cân bằng ở từng bước. 100% trên thanh nghĩa là hết dịch chuyển minh họa.
7. Nhấn **P** hoặc **Presenter** để xem, chọn ngôn ngữ hoặc xuất kịch bản. Bảng này hiện trên chính màn hình đang dùng và bị chặn trong fullscreen. Khi chiếu cửa sổ cho cả lớp, có thể xuất kịch bản TXT trước và đọc trên thiết bị riêng.

## Mở lại và chỉnh sửa

Tải ZIP và giải nén. Trên Windows có Python 3, chạy START_WINDOWS.bat. Trên macOS/Linux chạy `python3 serve.py` trong thư mục MISSION_GREECE, rồi mở http://localhost:4173. Thư mục dist đã có sẵn ứng dụng biên dịch. Để thêm phim vào bộ trình chiếu ngoại tuyến, chép tệp vào dist/media/opening.mp4 rồi tải lại trang.

Mã nguồn nằm trên GitHub tại nhánh **mission-greece-final**, trong thư mục MISSION_GREECE. Dùng Node.js 22, chạy `npm ci`, rồi `npm run dev` để chỉnh sửa hoặc `npm run build` để biên dịch. Để kèm phim cho mọi người xem web, đặt phim tại public/media/opening.mp4 rồi triển khai lại Preview. File picker dùng ngay tại máy thuyết trình và không gửi phim lên máy chủ.

Dữ liệu học thuật và kịch bản nằm trong src/slides.json. Trò chơi nằm trong src/Games.tsx và công thức ở src/economics.ts. Sáu mô hình glTF nằm trong public/assets/models; manifest.json ghi nguồn, kích thước, số tam giác và mã kiểm tra. Chạy `node scripts/generate-original-meshes.mjs` từ thư mục dự án để tạo lại hình học. Sau đó chạy `python3 scripts/bake-original-materials.py` với Pillow để nhúng các bản đồ màu, độ nhám và pháp tuyến vào sáu GLB trước khi build. WebGL2 bị tắt sẽ dùng tranh minh họa. ThreeUI gốc có thể dùng phông chữ monospace dự phòng khi ngoại tuyến.

Tiến độ lưu trên trình duyệt. Presenter có các lệnh đặt lại trò chơi, nhiệm vụ hoặc toàn bộ phiên. Xem review/v7/release để đối chiếu kiểm thử của bản bàn giao.
