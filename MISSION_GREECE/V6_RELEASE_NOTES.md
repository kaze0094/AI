# MISSION GREECE V6 — Thay đổi và trạng thái triển khai

## Phạm vi
V6 nâng cấp lớp nghệ thuật và chuyển động của dự án V5. Registry học thuật, thứ tự 28 cảnh, bảy game, script Anh–Việt và nguồn số liệu được giữ nguyên. Bản V5 được giữ ở main và nhánh mission-greece-v5-preserved; V6 ở nhánh mission-greece-v6.

## Thay đổi có thể quan sát
- Art.tsx có cấu hình riêng cho 28 cảnh và bốn vùng nhiệm vụ. Chủ thể gồm tượng cẩm thạch, euro, cột gãy, cơ quan, tài liệu và cảnh Địa Trung Hải. Acropolis chỉ là chủ thể chính ở A06.
- Hai cutout nguyên gốc được tạo bằng image_gen; ba SVG mới được vẽ riêng. Tất cả được ghi rõ là nghệ thuật biểu tượng, không phải ảnh tư liệu lịch sử. Bản WebP có alpha dùng khi chạy; PNG gốc giữ trong references/art-masters.
- useCinematicMotion.ts tách timeline trình chiếu và timeline cuộn. Từng lớp hình có chuyển động riêng; một số tiêu đề dùng tách từ, mask và sáu họ chuyển cảnh. Đây là bố cục 2D nhiều lớp, không được gọi là dựng 3D.
- Next trong trình chiếu chạy chuyển cảnh rồi dừng ổn định. Skip motion hoàn tất ngay. Khi bấm nhanh, yêu cầu cuối được dùng mà không chồng callback.
- Chỉ ghim bốn đoạn kể chuyện. Game giữ không gian phân tích yên, các chuyển động hữu hạn và tôn trọng reduced motion.
- Điểm cân bằng E2 chạy theo phương trình từng frame. Tỷ lệ nợ/GDP, cột phiếu, phân bổ ưu tiên và vòng phản hồi ngân hàng có chuyển động gắn với cơ chế kinh tế.

## Hosting đích
Người dùng yêu cầu Vercel, khách truy cập không cần đăng nhập. Đã có vercel.json và VERCEL_TIENG_VI.md: Root Directory MISSION_GREECE, Production Branch mission-greece-v6.
Không phát hành lại Sites riêng tư như một bản thay thế cho Vercel. Chỉ ghi URL Vercel sau khi deploy thành công và kiểm tra bằng trình duyệt không đăng nhập. Khi chưa có kết nối, cấu hình sẵn không đồng nghĩa với đã triển khai.

## Giới hạn giữ nguyên
Chưa có audio SYSTEM được phê duyệt, nên dùng briefing chữ. Chưa xác minh đồng bộ voice/caption. Video Press Scramble chưa được cung cấp; vùng 16:9 để trống có chủ ý, không dùng video tham khảo thay thế.
A04/A05/D05 giữ cảnh báo vintage số liệu. Presenter là panel tập dượt trong cùng cửa sổ, bị chặn trong fullscreen; chưa có cửa sổ riêng đồng bộ.
