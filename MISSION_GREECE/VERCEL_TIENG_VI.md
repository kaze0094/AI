# Triển khai Vercel — khách truy cập không cần đăng nhập

Dự án là ứng dụng static React/Vite. Không có auth, tài khoản học sinh, database hoặc API key bắt buộc trong ứng dụng.

## Cấu hình project
- Import GitHub kaze0094/AI.
- Chọn branch `mission-greece-v6` để giữ V5/main nguyên trạng. Đặt Settings → Git → Production Branch thành `mission-greece-v6`; nếu để mặc định main thì có thể phát hành nhầm bản V5.
- Root Directory: `MISSION_GREECE` (đây là monorepo).
- Framework: Vite.
- Install: `npm ci`.
- Build: `npm run build`.
- Output: `dist`.
- Không cần Environment Variables.

Dùng Production deployment. Trong Settings → Deployment Protection, tắt Vercel Authentication/password/team protection cho URL muốn chia sẻ. Việc ứng dụng không có login không tự tắt lớp bảo vệ của Vercel.

## Xác minh khách truy cập
Dùng cửa sổ ẩn danh không đăng nhập Vercel: mở URL production, vào Mission Control và chạy một game. Phải nhận HTML ứng dụng và assets200, không bị chuyển tới trang login/challenge. Không sử dụng bypass token hay link chỉ thành viên xem được làm URL bàn giao công khai.

## Video
Chọn local MP4 trên Slide01 hoạt động với người xem tại máy, không upload. Trên Vercel, file trong dist không thể sửa bằng trình duyệt; muốn đổi video được host, cần cập nhật public/media/opening.mp4 và redeploy. Không cần sửa mã ứng dụng, nhưng static hosting vẫn cần một bản deploy mới để thay file trên server. Khác với bản local: thay dist/media/opening.mp4 trực tiếp không cần rebuild.

## Giới hạn hiện tại
Chỉ ghi URL production đã triển khai và kiểm thử thực tế vào báo cáo. Kết nối Vercel cần được người dùng cấp quyền; cấu hình sẵn không có nghĩa là deployment đã thành công.
