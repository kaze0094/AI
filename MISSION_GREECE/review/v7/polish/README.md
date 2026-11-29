# MISSION GREECE · Kiểm chứng bản trình chiếu

[Mở bản Preview đã kiểm tra](https://mission-greece-v6-b29xi2uqc-vnu-life-map.vercel.app/). Mã ứng dụng tại commit a005b049db1b1842cd2ba411146090084fa437eb trên nhánh mission-greece-final. Bản đối chiếu trước chỉnh sửa là 11b2abc97fe04eb97798c4c4b6c8e2cd227632dd.

## Chữ trên máy chiếu

Cỡ hiển thị đo trong Chromium ở 1920 × 1080, đơn vị pixel. Nhãn đồ thị tính cả phép biến đổi tọa độ SVG. [Số đo từng phần tử](type-samples.json)

| Thành phần | Trước | Sau |
|---|---:|---:|
| A01 · Tiêu đề | 63,2 | 73,5 |
| A01 · Tiêu đề nhóm | 39 | 44,8 |
| A01 · Nội dung | 23 | 28,7 |
| A01 · Câu hỏi | 27,6 | 34,4 |
| A03 · Nhãn mô hình | 15,2 | 24,4 |

## Đối chiếu bằng hình ảnh

Hai lượt ghi Chromium độc lập ở 1920 × 1080 đi qua phần mở đầu, Mission Control, bốn lối vào nhiệm vụ và Final Economic Verdict. Video ghép đặt hai lượt cạnh nhau, giữ khung cuối của lượt ngắn hơn đến đầu chương tiếp theo. Video không thu âm. [Video so sánh](before-after.mp4) · [Bản trước 1080p](before-1080p.mp4) · [Bản sau 1080p](after-1080p.mp4) · [Mốc thời gian](recording.json)

Ảnh đối chiếu theo phân cảnh tại cùng kích thước. [01–07](scenes-01-07.jpg) · [08–14](scenes-08-14.jpg) · [15–21](scenes-15-21.jpg) · [22–28](scenes-22-28.jpg) · [Bảy cảnh chuyển](seven-moments.jpg)

## Phạm vi kiểm tra

- Build production và 11 kiểm thử đơn vị đạt. Chromium chạy bản dist đã đóng gói. 62/62 kiểm tra chức năng đạt, bao gồm luồng mở đầu, chọn MP4 cục bộ, trình chiếu, điều hướng, mô hình và trò chơi. Bộ kiểm thử chụp 28 cảnh ở mỗi kích thước 1920 × 1080, 1366 × 768 và 820 × 1180. [Kết quả](report.json)
- Mười kiểm tra bổ sung đạt cho fullscreen, chuyển cảnh nhiệm vụ, giảm chuyển động, chọn mô hình bằng bàn phím và phương án dự phòng khi thiếu tệp GLB. [Chuyển động](interaction.json) · [Mô hình](exhibits.json)
- Sáu GLB dùng hình học và vật liệu tạo bằng mã. Môi trường thiếu công cụ tạo mẫu Tripo có thể gọi, không sử dụng credit. Phiên bản dựng hình bằng phần mềm được kiểm tra trong Chromium. Hiệu năng GPU vật lý, độ sáng phòng học và độ rõ trên máy chiếu thực tế chưa được đo.
- Bản Preview trả HTTP 200 qua Vercel với cùng tên tệp JavaScript và CSS như bản dist kiểm thử. Video The Press Scramble chính thức vẫn chờ người trình bày bổ sung. Có thể chọn tệp MP4 hoặc bỏ qua ngay ở cảnh đầu.
