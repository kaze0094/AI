# V5 — Ma trận yêu cầu và tiêu chí nghiệm thu

Nguồn: toàn bộ Master Implementation Prompt V5.0 được người dùng cung cấp. Mục đích tài liệu: giữ yêu cầu có thể kiểm tra ở phiên sau; trạng thái thực thi lấy từ TEST_RESULTS/report của dự án, không ngầm coi danh sách này đã pass.

## Hợp đồng dữ liệu và học thuật

- Chính xác 28 core scenes H01/H02/H03/A01–A06/B01–B06/C01–C07/D01–D05/END, 4 nhiệm vụ độc lập.
- Một slide registry, một state, một app; đúng 7 game tại A02, A03, B05, C01, C04+C05, C06, D04.
- Nội dung English cho khán giả; complete EN/VI trong Presenter; thao tác game Vietnamese trong Presenter.
- Giữ số liệu/định nghĩa/nguồn; A04/A05/D05 chưa chốt vintage phải giữ warning. Không biến giả định thành lịch sử.
- Tham chiếu V2.1 18 slide cũ chỉ là nguồn học thuật, không thay cấu trúc 28 scene hiện hành.

## V5 mới so với V4

- Trải nghiệm kể chuyện điện ảnh với ảnh/lớp/typography và nhịp sáng–tối. Không website hóa PowerPoint hoặc lặp card dashboard.
- Đọc video tham chiếu bằng khung hình; tạo board nội bộ; không sao chép tài sản thương mại.
- Hai mode chung state/components: cinematic exploration có scroll/scene pinning phù hợp; live presentation vừa viewport, không scroll vô kiểm soát.
- Bốn cảnh gate H01/H03/A03/D04 phải render/screenshot/review trước khi coi visual direction đạt. Sau đó vẫn hoàn thiện đủ 28.
- Mỗi nhiệm vụ có art direction và emotional arc riêng.

## Opening H01, không thêm scene

- Placeholder 16:9 trống `THE PRESS SCRAMBLE / OPENING VIDEO — PENDING`; video tham chiếu creative tuyệt đối không thay opening.
- File picker Load/Replace MP4, Play/Pause/Replay/Fullscreen/Skip. Không video vẫn tiếp tục. Object URL được revoke; không nói chọn MP4 tồn tại sau reload nếu không lưu/test thật.
- Sau video end hoặc skip → exact UplinkLoader → SYSTEM briefing → Start Mission.
- Exact source hashes nếu không khớp thì fallback phải công khai; không gọi fallback là original ThreeUI.
- Chỉ H01 có SYSTEM/audio/progressive caption. Start do user interaction; caption theo timing thật, cleanup khi rời H01. Nếu speech generation unavailable dùng silent fallback và báo rõ.

## Game tests bắt buộc

1. A02: cả bốn evidence mở mọi thứ tự, progress đúng, Reset/Reveal All; synthesis sau 4/4.
2. A03: record prediction; S1→S2 trái, I không đổi, E2 tính từ phương trình; r tăng I giảm, closed-economy assumption; reset/replay/override.
3. B05: AD trái, SRAS không đổi; E2 tính đúng; real GDP/price giảm; reset/replay/override.
4. C01: debt cố định 100, GDP 100/80/120 cho 100/125/83,33%; GDP>0; debt≥0 advanced; hide đến reveal.
5. C04/C05: hai vòng vote cùng state, count/%/grouped comparison đúng kể cả zero votes; reset round/experiment; không coi vote chứng minh Ricardo.
6. C06: anchored sovereign stress → bank weakness → credit contraction/recession → weaker public finances → sovereign stress; DnD/click/keyboard; shuffle/check/retry/reveal/reset; phân biệt capital loss/liquidity.
7. D04: ±5, không âm, tổng≤100, submit chỉ khi=100; comparison 25/30/25/20; không tối ưu hoặc ngân sách thật; reset/show comparison.

## Các scene phân tích đặc biệt

- H02: 15,1% deficit/GDP 2009, 126,7% debt/GDP 2009, 27,5% unemployment 2013; flow≠stock; không ba-card dashboard.
- B02 timeline ba chương trình; B03 proportional 73/153,8/61,9 =288,7 gross, không outstanding debt/grants/commitment; 10,9 returned.
- C02 Δd=pd+[(i−g)/(1+g)]×d previous+sfa; nominal i/g, primary-deficit positive; decomposition 3+20,7+2,1=25,8 **pp**.
- D03 axes capital per worker/output per worker; concave production; tech progress vs capital accumulation.
- END đúng ba lesson V5, status nhiệm vụ, Final Verdict/Q&A/Hub/Restart; không automated narration.

## State, điều khiển, bảo mật Presenter

- Arrow/Space/F/H/P/Escape không cướp input/slider/game key.
- Không tự chuyển mission; kết thúc có Hub/Final Verdict, completion do user xác nhận.
- Persist scene, mission, game state, vote, allocations, quest, achievements, audio, mode; parse corrupt/unavailable storage an toàn.
- New/Resume/Reset Game/Reset Mission/Reset All; destructive resets cần confirm.
- Presenter có đủ script, thời gian, nguồn, Q&A/expected explanation, hướng dẫn, transition; EN/VI/Bilingual, export/print.
- Private second window chỉ được claim nếu reliable/test; nếu không, rehearsal notes ngoài audience fullscreen; không để notes bất ngờ lên màn hình chiếu.
- Extended Quest không thêm core scene. Debt sample 150/4/−6/3/0 → Δ18,96pp/new168,96%; g>−100%.

## Kiểm tra và persistence

- Build/typecheck/unit tests thực; production smoke test; browser functionality.
- 28 scenes ở 1920×1080, 1366×768 và tablet: overflow/chart labels/layout/navigation; reduced motion/focus/contrast.
- Offline test không external requests nếu môi trường cho phép; nếu chưa test phải ghi unverified.
- ZIP cuối chứa source, local assets/audio, dist, package+lock, Vietnamese instructions, tests, academic notes, video replacement. Không node_modules/secrets/caches.
- ZIP tồn tại, test extract; accessible saved download; không chỉ localhost hoặc temporary preview.
- GitHub chỉ lưu đúng repo/branch được ủy quyền, không ghi đè unrelated, không public hóa repo.
- Kết luận chia IMPLEMENTED / TESTED AND PASSED / IMPLEMENTED BUT NOT TESTED / BLOCKED; báo rõ giới hạn.
