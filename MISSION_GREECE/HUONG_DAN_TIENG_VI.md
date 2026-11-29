# MISSION GREECE V6 — Hướng dẫn tiếng Việt

## Mở lại mà không phụ thuộc phiên ChatGPT
Giải nén MISSION_GREECE_V6_FINAL.zip. Giữ nguyên toàn bộ thư mục MISSION_GREECE.
Windows: cài Python 3, chạy START_WINDOWS.bat. macOS/Linux: chạy `python3 serve.py` tại thư mục dự án. Mở http://localhost:4173.
Không mở dist/index.html trực tiếp bằng file://. Bản dist đã build, không cần npm hoặc Internet khi chạy bằng Python. Riêng font Geist Mono trong iframe ThreeUI gốc có URL Google Fonts; khi offline sử dụng font monospace dự phòng của mã gốc.
Nguồn được lưu tại GitHub kaze0094/AI, thư mục MISSION_GREECE; dùng thư mục này trong phiên tương lai để tiếp tục sửa. ZIP cũng chứa toàn bộ nguồn và các tài liệu gốc.

## Hai chế độ, cùng một dữ liệu
Cinematic exploration: cuộn để khám phá. Các cảnh được ghim trong viewport và hình/chữ chuyển theo cuộn; màn hình nhỏ dùng cuộn tự nhiên để đọc đủ nội dung. Ban đầu có opening, first warning và Mission Control. Chọn A/B/C/D để chỉ khám phá nhiệm vụ đó, không tự chạy cả bốn. Kết thúc chọn nhiệm vụ khác hoặc Final Verdict.
Live presentation: nút ở đầu trang chuyển sang trình chiếu. Sân khấu 1500×850 được co theo màn hình; giữ nội dung trong một viewport. Phần giải thích dài có khung đọc riêng, không cuộn toàn trang. Chuyển chế độ giữ nguyên trạng thái game và cảnh.
F: bật/tắt fullscreen. H: Mission Control. Trái/phải: cảnh trước/sau hợp lệ. Space: reveal rồi bước tiếp theo. Esc: đóng overlay. Shortcut không can thiệp khi đang nhập hoặc chọn game.
Index: chọn trực tiếp bất kỳ cảnh nào trong 28 cảnh, tải ZIP. Next tại Mission Control không tự chọn nhiệm vụ. Back tại cảnh đầu nhiệm vụ và Next tại cảnh cuối quay về hub. Confirm mission completed đánh dấu hoàn thành; chỉ mở cảnh cuối không tự đánh dấu.

## Game và Presenter
Bảy game nằm tại A02, A03, B05, C01, C04/C05, C06, D04. C04/C05 chia sẻ phiếu hai vòng. Chọn trước khi Reveal, dùng Reset để thử lại. Các điểm chiến lược là ưu tiên giả định, không phải tỷ trọng chi ngân sách thực hoặc điểm phục hồi GDP.
P/Presenter: mở panel tập dượt Anh, Việt hoặc song ngữ, đầy đủ script DOCX, câu hỏi/đáp án, thao tác và nguồn. Panel hiện trên cùng màn hình: KHÔNG mở khi đang chia sẻ cửa sổ cho khán giả. Ứng dụng chặn panel trong fullscreen. Chưa có cửa sổ diễn giả thứ hai đồng bộ. Có xuất script txt tùy chọn.
Presenter có reset game/nhiệm vụ và toàn phiên. Reset toàn phiên và reset qua panel cần xác nhận; nút Reset bên trong từng game đặt lại game ngay. Lưu tiến độ ở localStorage theo trình duyệt và địa chỉ phục vụ; xóa dữ liệu trình duyệt sẽ xóa tiến độ, không xóa mã nguồn. Reveal và chế độ cũng được lưu. Không coi localStorage là sao lưu dự án.

## Video The Press Scramble
Vùng 16:9 để trống có chủ ý. Video tham khảo thiết kế KHÔNG dùng làm video opening.
Chép video MP4 thật vào `dist/media/opening.mp4` để dùng ngay, không build lại; thay cùng tên để cập nhật. Để giữ qua build sau, chép thêm vào `public/media/opening.mp4`.
Hoặc chọn Insert/replace MP4 trên Scene01: chỉ đọc file tại máy, không upload; object URL chỉ tồn tại trong phiên, không lưu video qua reload.
Có Play, Pause, Replay, Fullscreen, Mute và Skip. Không có video vẫn tiếp tục được. Video kết thúc hoặc Skip đi tới UplinkLoader gốc, sau đó presenter chọn Start briefing để xem lời dẫn, Start mission để tới H02. Không tự nhảy cảnh học thuật.

## Cài đặt và chỉnh sửa
Cần Node 20.19+ hoặc 22.12+. Chạy `npm ci`, `npm run dev`. Sửa `src/slides.json` cho nội dung/nguồn/script, `src/main.tsx` cho engine hai chế độ, `src/SceneContent.tsx` cho bố cục, `src/Art.tsx` và public/art cho minh họa, `src/Games.tsx` cho game. Giữ nguyên các file ThreeUI đã xác minh nếu muốn giữ SHA.
`npm run build`: type check và production build. `npm test`: test kinh tế và registry.
`npm run test:browser`: kiểm thử V5, cần server production cổng4173 và Chromium. Có thể cài trước bằng `npx playwright install chromium`; hoặc đặt CHROMIUM_PATH tới trình duyệt đã cài.
`npm run preview`: xem production bằng Vite. Sau khi build lại, đóng gói ZIP từ nguồn+dist, bỏ node_modules, .git, cache và secrets. ZIP đang phát hành là snapshot độc lập không phụ thuộc tab preview.
Triển khai static: dùng toàn bộ dist lên host hỗ trợ đường dẫn gốc. Trên Sites tái dùng project_id trong .openai/hosting.json, không tạo Site mới chỉ để sửa.

## Giới hạn phải biết
Chưa có audio SYSTEM được phê duyệt; dùng briefing chữ điều khiển tay, không tuyên bố caption đã đồng bộ âm thanh. Không sinh video/footage thay thế.
Minh họa Acropolis, bản đồ và tài liệu là minh họa tự tạo, không phải ảnh tư liệu lịch sử. Xem public/art/ASSET_CREDITS.md.
Cảnh A04/A05/D05 giữ cảnh báo vintage số liệu chưa chốt; không âm thầm thay giá trị. Xem README_ACADEMIC.md.
Xem QA_REPORT.md và tests/v5/ để phân biệt đã thử, chưa thử và giới hạn thiết bị thật.


## V6: Motion và Vercel
Skip motion hoàn tất chuyển cảnh ngay. Live Next chạy timeline hữu hạn, không phụ thuộc cuộn. Nội dung các game không đổi. Nguồn V6 ở branch mission-greece-v6; main/V5 được giữ nguyên.
Xem VERCEL_TIENG_VI.md: root MISSION_GREECE, Production Branch mission-greece-v6, không cần biến môi trường. Trang dành cho người xem phải tắt Vercel Authentication/Deployment Protection và được kiểm thử bằng cửa sổ không đăng nhập. Chưa có triển khai Vercel xác minh khi kết nối chưa được cấp. Không coi link Sites riêng tư là sản phẩm Vercel công khai.

## Lấy đúng nguồn V6 từ GitHub
Clone repository kaze0094/AI ở branch `mission-greece-v6`, rồi mở thư mục `MISSION_GREECE`. Branch main vẫn giữ V5. Gói tải đúng tên là MISSION_GREECE_V6_FINAL.zip.
Bộ kiểm thử chính V6: `npm run test:browser`; kiểm tra bản ghi: `npm run test:motion`. Xem QA_REPORT.md cho 39 kiểm tra hồi quy, 5 kiểm tra lớp hình và các giới hạn chưa xác minh.
