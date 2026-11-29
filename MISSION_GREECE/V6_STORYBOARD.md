# V6 — Storyboard chuyển động và đối chiếu tham chiếu

## Dữ liệu đã xem

Đã đọc toàn bộ Master V6.0 cùng kiến trúc V5 hiện có (`main.tsx`, `Art.tsx`, các CSS cinema/art, `SceneContent.tsx`, `Opening.tsx`). Giữ nội dung học thuật và game state; chỉ thay lớp mỹ thuật và orchestration.

Video tham chiếu được phân tích bằng ffprobe: **576×1024, dài 34,666667 giây**. Đã trích và xem:

- `review/v6/reference-12frames.jpg`: khoảng 0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33 giây.
- `review/v6/reference-transition-09-15.jpg`: 12 khung cách nhau khoảng 0,5 giây quanh đoạn chuyển quan trọng 9–15 giây.

Video là cảnh quay laptop/website từ camera bên ngoài. Chuyển động camera và động tác cuộn có thể ảnh hưởng cảm nhận; không khẳng định website gốc dùng GSAP, WebGL, Lenis hay thư viện cụ thể. Các timestamp là mốc lấy mẫu gần đúng, không phải timestamp đo sự kiện bằng motion tracking.

## Storyboard quan sát → thích ứng → kiểm tra

| Mốc | Hành vi nhìn thấy trong tham chiếu | Tương đương Mission Greece | Kỹ thuật triển khai | Cách xác minh trình duyệt |
|---|---|---|---|---|
| 0s | Collage nhân vật cổ điển/mây, vật nhỏ ở tiền cảnh và nhiều lớp hình | Opening marble + tài liệu, chữ quốc gia nằm giữa các lớp | Các `.art-layer[data-depth]` độc lập, che khuất bằng z-index; entry marble | Quay H01 sau Skip, xem transform khác nhau ở foreground/background |
| 3s | Bố cục collage tiếp tục nhưng crop/tỷ lệ thay đổi khi cuộn | Investigation A01 giữ chủ thể, tài liệu chuyển hướng riêng | Layer scrub có độ sâu và chiều khác nhau; anchor ngắn có chọn lọc | Cuộn A01 và kiểm tra từng lớp, không chỉ container |
| 6s | Nền tối, chữ Sidekick rất lớn trước nhân vật cắt nền; điểm sáng tập trung | H03 và B01 chữ khổ lớn cùng foreground tách nền | Word-mask GSAP; layer reveal độc lập, pointer depth nhẹ | Focus/hover mission; quay chữ và vật thể kết thúc ở trạng thái đọc được |
| 9s | Chủ thể/khung phòng thay đổi; typography Agentic làm điểm nhấn | Đổi nhiệm vụ có ngắt nhịp và thay thế giới thị giác | Curtain wipe theo family, entry riêng theo scene ID | Next/Back mission trong Live, quan sát midpoint che scene switch |
| 12s | Đồ vật/ảnh xuất hiện ở tiền cảnh; phần nền sáng bắt đầu thay thế tối | B03 tài liệu và con số €288,7bn; dải tiền đúng tỷ lệ | Directional image reveal + financial flow tween của game/content | Quay B03 và đối chiếu dải 73/153,8/61,9 |
| 15s | Bố cục sáng giấy với danh sách, nhịp nghỉ thị giác rõ | C02 công thức và số liệu dễ đọc; scene phân tích tĩnh | Entry ngắn, không pointer/ambient trong game; nội dung không loop | Dừng ≥3s kiểm tra không có background gây xao lãng |
| 18s | Không gian kiến trúc lớn, vật thể như nổi khỏi nền | C03 symbolic risk + foreground rõ | Fracture entry x/rotation nhỏ, reveal phân tầng | Quay C03 và kiểm tra chỉ vật thể chuyển, nhãn không xoay liên tục |
| 21s | Các khung hình/giao diện biên tập trên nền sáng xen tối | B06 achievements/limitations đối lập | Editorial vertical wipe và finite reveal | Từ B05 sang B06, đo transition<1,2s và đọc hai phía |
| 24s | Nhân vật/ảnh cắt nền với chữ Checkout lớn | D01 chuyển từ khủng hoảng sang tái thiết, một chủ thể rõ | Horizon y/scale rất nhẹ; typography riêng | Quay entry D01, chụp cuối timeline không che question |
| 27s | Tổ hợp chân dung/động vật/canvas thay thế, thay silhouette rõ | D02 bốn phương án không dùng lặp Acropolis | Thay tài sản/shape, chuyển composition; layer x riêng | So sánh A01/C03/D02 screenshot và recording |
| 30s | Chữ Finance cỡ lớn cắt qua figure, nền gần đen | C07 kết luận rủi ro, chữ ngắn mạnh | Fracture word reveal chọn lọc, không animate mọi paragraph | Scene C07 stable sau ~0,9s; completed chỉ khi xác nhận |
| 33s | Chuyển sang nền giấy, chữ Developer và chủ thể bên phải | END golden recovery và ba bài học | Horizon wipe sáng, serif lesson giữ tĩnh | Quay END, kiểm tra ba lesson và trạng thái nhiệm vụ |

## Kiểm tra khung liền kề 9–15s

Contact sheet chuyển tiếp cho thấy các kỹ thuật có thể quan sát trực tiếp:

1. Từ Sidekick sang cảnh tiếp theo, một vùng giấy sáng có biên không phẳng đi qua theo chiều dọc, che và mở bố cục mới. Mission Greece chuyển ý tưởng **thay mặt phẳng cảnh tại midpoint**; không sao chép artwork/texture thương mại.
2. Cảnh Agentic giữ nền kiến trúc trong khi chữ lớn thay đổi vị trí và các đối tượng (tay/thiết bị) đi vào tiền cảnh, tạo depth rõ. Mission Greece dùng **từng layer x/y/scale khác nhau**, không tween toàn `.cinematic-art` cùng một transform.
3. Cuối đoạn, bố cục có red-drapery/figure chuyển sang layout giấy với một hình ảnh nằm giữa. Mission Greece dùng nhịp **image-led → calm analytical** và family editorial/horizon thay vì fade lặp lại.

Khung mẫu không đủ để chứng nhận exact easing hay tốc độ website gốc. Không dùng phần trăm “giống tham chiếu”.

## Orchestration V6 đã viết

File `src/useCinematicMotion.ts`, `src/v6-motion.css`.

### Live Presentation

- Entry do scene ID thay đổi, **không phụ thuộc scroll**.
- Sáu families: marble, editorial, flow, fracture, horizon, laboratory. Các scene chính được map riêng; laboratory yên để game chính xác.
- Standard entry khoảng 0,55–1,1s; scene nhiệm vụ tối đa khoảng 1,5s tùy số layer. Exit mask 0,3s + reveal 0,38s, thay scene tại midpoint.
- `.art-layer[data-depth]` có GSAP translation/mask/scale/rotation độc lập. Pointer depth dùng CSS `translate` độc lập với transform entry, chỉ non-game, không requestAnimationFrame liên tục khi con trỏ đứng yên.
- Kinetic word masks chỉ ở một tập scene cần nhấn mạnh; không animate speaker notes hoặc mọi đoạn văn.
- Timeline kết thúc ở trạng thái ổn định; không tự sang scene. `finishMotion()` hoàn tất ngay timeline, đóng curtain và thực thi pending destination một lần.
- Rapid navigation khi mask đang vào: **latest request wins**; không giữ nhiều callback chồng. Không để các timer cũ đưa người dùng về scene sai.

### Exploration

- Cùng nội dung, cùng art và game state.
- ScrollTrigger chỉ scrub từng lớp thật. Games không có ambient parallax.
- Chỉ H03/A01/B02/D01 được anchor/pin. Nếu CSS đã `position:sticky`, hook **không thêm JS pin** để tránh pin chồng.
- Nếu không có sticky, JS pin giới hạn thêm 0,30 viewport; không pin game; không tạo nhiều trang/cuộn vô hạn.

### Reliability

- Giữ GSAP context theo scene set; revert toàn bộ khi mode/scene set đổi.
- Listener và requestAnimationFrame được hủy; các heading DOM split tạm được phục hồi.
- `prefers-reduced-motion`: entry/exit ngay, không pin/scrub/pointer; content đọc được.
- Không sửa registry/slides hay logic đáp án.

## So sánh V5 và V6 bằng bằng chứng

V5 source có một tween `.cinematic-art` chung yPercent/scale cho phần lớn scene và một `.scene-heading` reveal chung theo scroll; Live không có timeline entry/exit riêng. V6 thay bằng per-layer choreography, nhiều transition families, selected word motion, mode orchestration độc lập.

Đây là đối chiếu **mã nguồn và storyboard**. Trạng thái actual browser recordings/six-scene gate/regression phải ghi từ quá trình kiểm thử của project. Tài liệu này không tự tuyên bố đã xác minh chất lượng chuyển động hoặc đạt tương đương tham chiếu chỉ từ screenshot.

## Motion QA phải giữ cùng bản phát hành

- Video H01/mission focus/exploration scroll/live Next/Back/evidence/loanable funds/banking/policy allocation.
- 6-scene gate H01/H03/A02/A03/C06/D04 ở browser thật.
- Rapid navigation và animation interruption; kết quả cuối đúng destination, essential content alpha=1.
- Reduced-motion không tạo ScrollTriggers/pins; Skip Motion có hiệu lực.
- Toàn 28 scene ở desktop/laptop/tablet; graph axes/content không clip.
- Không SYSTEM sau H01, audio cleanup, notes không xuất hiện trên audience khi fullscreen.
