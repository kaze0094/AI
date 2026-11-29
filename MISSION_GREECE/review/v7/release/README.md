# Kiểm thử bản trình chiếu MISSION GREECE

[Trình chiếu Preview](https://mission-greece-v6-p68u9pgiq-vnu-life-map.vercel.app/) · [Commit chạy trên Preview](https://github.com/kaze0094/AI/commit/425cf58f291ec188a0527ac7a9e1d96bbf99aa0a)

Bản này phát triển từ 3fae636 trên cùng nhánh mission-greece-final. Production vẫn phục vụ V6 tại 088b4f7.

## Phạm vi kiểm tra

- TypeScript và Vite build thành công. 11/11 unit test đạt. Ba tệp nguồn Uplink gốc khớp SHA-256. Registry, tài liệu nguồn src/sources.json và thành phần SceneContent.tsx giống từng byte với baseline. Sáu tài liệu trong manifest tham khảo khớp checksum gốc.
- Chromium 154 kiểm thử bản dist. Lượt trình duyệt chính đạt 62/62 phép kiểm tra, ghi nhận 0 lỗi JavaScript và ghi lại mở phim thử, bỏ qua, gõ lời chào, loader, điều hướng, game, presenter, trạng thái, kích thước màn hình và lỗi runtime. [Chi tiết từng phép kiểm tra](report.json)
- Năm phép thử chuyển cảnh và hiệu ứng kiểm tra fullscreen, bốn nhiệm vụ, chuyển động của mô hình và reduced motion. Năm phép thử hiện vật kiểm tra lựa chọn bằng Tab và phục hồi khi GLB bị lỗi tải. [Chuyển động](interaction.json) · [Hiện vật](exhibits.json)
- 84 ảnh của 28 cảnh ở 1920×1080, 1366×768 và 820×1180. Kiểm tra giao diện sau khi mở kết quả D04 xác nhận cả tiêu đề và nguồn nằm trong sân khấu ở cả ba cỡ. [Desktop](desktop.jpg) · [Laptop](laptop.jpg) · [Tablet](tablet.jpg) · [Kích thước thực tế D04](recovery-geometry.json)
- Màn hình 390×844 giả lập cảm ứng đã kiểm tra luồng mở đầu. Lượt kiểm tra bổ sung trước bản sửa khoảng cách giao diện đã thử chạm vào nhiệm vụ, mở hồ sơ và xem lời dẫn song ngữ. [Kết quả chạm](touch.json)
- Vercel báo READY cho commit trên. Kiểm tra qua Vercel nhận HTTP 200 cho HTML, CSS, JavaScript chính, chunk Three.js và manifest sáu GLB. Tên bundle khớp dist. Vercel Authentication, mật khẩu và bộ lọc IP đều tắt. Proxy của môi trường chặn kết nối trực tiếp tới tên miền Vercel, nên lượt Playwright đầy đủ chạy trên cùng bản dist tại localhost. Chưa kiểm tra phiên ẩn danh độc lập trên Preview.

## Sửa sau khi đối chiếu

- Luồng mở đầu đi từ phim sang lời chào, chạy loader khi người dùng nhận nhiệm vụ rồi vào thẳng Mission Control. H02 vẫn có trong Index.
- A03 dùng cung tiết kiệm thẳng đứng như kịch bản đã duyệt. Các điểm cân bằng trong toàn bộ phép dịch chuyển giống baseline. Biểu đồ có thể kéo từng bước sau khi mở đáp án. B05 giữ nguyên SRAS dốc lên. Cảnh báo nguồn ở A04, A05, D05 được bảo toàn.
- Kiểm tra khung hình do Chromium kết xuất phát hiện phần nguồn bị đẩy khỏi sân khấu khi chọn bốn ưu tiên bằng nhau ở D04. Bản cuối chỉ hiện một câu hỏi về đánh đổi và đã chỉnh khoảng cách. Khung phim mở đầu giữ tỷ lệ 16:9 khi chiều cao màn hình hạn chế.
- Sáu hiện vật GLB dùng hình học dựng bằng mã và vật liệu PBR. Tripo chưa được sử dụng; không phát sinh credits. Ảnh chụp cho thấy mô hình dựng theo phong cách cách điệu. [Danh mục và nguồn từng asset](../../../public/assets/models/manifest.json) · [Ảnh mở đầu và hiện vật](opening-exhibits.jpg)

## Hiệu năng và thiết bị

Lượt đo A01 ở 1366×768 dùng SwiftShader trong Chromium headless, đồng thời chạy QA. Trong 100 khoảng giữa các callback animation frame, trung vị là 16,7 ms và phân vị 95 là 233,3 ms. Khi nhiều khung hình liên tục chậm, ứng dụng hạ độ phân giải, sau đó chỉ vẽ lại khi có tương tác nếu vẫn chậm. Dữ liệu này chưa xác nhận 60 FPS trên máy chiếu hoặc laptop thực. [Mẫu đo](frame-sample.json)

Video The Press Scramble chính thức vẫn đang chờ. Chức năng phát và kết thúc đã được thử bằng MP4 thử riêng. Safari/iOS, GPU vật lý và máy chiếu tại lớp chưa được kiểm tra.
