# MISSION GREECE — kiểm thử V7

[Báo cáo bản Preview hiện tại](release/README.md) · [Nghiên cứu hai video theo mốc thời gian](REFERENCE_STUDY.md)

## Lần kiểm thử baseline trước nâng cấp

Mã ứng dụng được kiểm thử tại commit `d669338c69f2ad4d79280ccaa2d782bf6d1ba7ca` trên nhánh `mission-greece-final`.

- `npm run build` thành công cục bộ và trên Vercel. Vite cảnh báo chunk Three.js được tải theo nhu cầu có kích thước 526,24 kB trước gzip.
- `npm test` đạt 11/11. Dữ liệu 28 phân cảnh, kịch bản song ngữ, trò chơi và mô hình kinh tế được giữ nguyên từ đầu nhánh V7.
- Playwright chạy trên Chromium 154, bản build production cục bộ. Ba kích thước chụp đủ 28 phân cảnh là 1920×1080, 1366×768 và 820×1180. Điện thoại giả lập 390×844 kiểm tra luồng mở đầu. Lượt toàn bộ đạt 55/56 vì bước lấy mẫu lời chào đọc giao diện sau khi dòng chữ đã gõ xong. Lượt xác minh mở đầu đạt 17/17 sau khi sửa bài kiểm thử để ghi nhận từng ký tự qua MutationObserver. Cả hai lượt ghi nhận 0 lỗi JavaScript.
- Playwright dùng tệp MP4 thử nghiệm tổng hợp để kiểm tra phát, tạm dừng, phát lại và tự chuyển cảnh. Preview trả HTTP 404 cho MP4 chính thức. Giao diện cho phép tải tệp cục bộ hoặc tiếp tục.
- Trình duyệt bật và thoát toàn màn hình, chuyển qua bốn nhiệm vụ bằng Mission Control, chạy hiệu ứng GSAP, và giữ khung WebGL2 tĩnh khi bật chế độ giảm chuyển động.
- Vercel Preview trả HTTP 200 cho HTML, JavaScript, CSS và chunk Three.js. Nội dung ba tệp JS/CSS khớp chính xác với `dist` của commit đã kiểm thử. [Preview V7](https://mission-greece-v6-p1otfzn9a-vnu-life-map.vercel.app/) · [Build trên Vercel](https://vercel.com/vnu-life-map/mission-greece-v6/5MbWVcW7vShPdUhDYwo8KACXZRLE)
- Production trả HTTP 200 và trỏ tới V6 tại commit `088b4f7bb44486fa678bf8ba036779751d004898`. [Production V6](https://mission-greece-v6.vercel.app/)

[Ảnh mở đầu và bốn nhiệm vụ](opening-and-missions.jpg) · [Ảnh tổng hợp 28 phân cảnh](all-28-desktop-scenes.jpg) · [Báo cáo Playwright toàn bộ](playwright.json) · [Lượt xác minh mở đầu](opening-playwright.json) · [Kiểm tra chuyển cảnh và 3D](interaction.json)
