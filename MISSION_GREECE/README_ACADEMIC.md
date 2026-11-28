# Hồ sơ nội dung và nguồn học thuật

## Tài liệu đã sử dụng

Dự án đọc đủ năm tài liệu tham chiếu cùng Master Prompt V4.0. Bản gốc được giữ trong `references/`; `reference-manifest.json` ghi SHA-256 để phiên sau đối chiếu. `src/slides.json` là sổ đăng ký duy nhất cho 28 màn hình cốt lõi, bao gồm nội dung HTML, chữ gốc PPTX, câu hỏi, đáp án, nguồn, thời lượng và kịch bản DOCX song ngữ đầy đủ.

- PPTX `MISSION_GREECE_CANVA_DANH_DAU_GAME.pptx`: thứ tự, nội dung trình chiếu và vị trí game.
- HTML `MISSION_GREECE_GAME.html`: dữ liệu 28 màn hình, câu hỏi và lời giải; không được nhúng toàn bộ ứng dụng cũ làm sản phẩm mới.
- DOCX `MISSION_GREECE_SPEAKER_SCRIPT_EN_VI.docx`: kịch bản tiếng Anh/Việt và lời giao nhiệm vụ SYSTEM.
- PDF `05_ACADEMIC_SOURCE_REGISTER.pdf`: hồ sơ định nghĩa, tổ chức, nguồn và những số chưa chốt phiên bản.
- TXT `Văn bản đã dán (1)(4).txt`: kịch bản V2.1 cũ, dùng làm ngữ cảnh và kiểm tra giới hạn của mô hình.
- Master Prompt V4.0: cấu trúc và yêu cầu sản phẩm hiện hành.

## Quy tắc giải quyết khác biệt

1. TXT V2.1 dùng 18 slide và hai tuyến 30 phút; Master V4.0 cùng PPTX/DOCX/HTML hiện hành dùng 28 slide và bốn nhiệm vụ độc lập. Sản phẩm dùng **28 slide**; không áp đặt thời lượng tuyến 18 slide lên phiên bản mới.
2. Các đoạn chuyển tuyến, tiêu đề cũ và yêu cầu `không video` ở phần nhiệm vụ D trong TXT là ngữ cảnh biên tập cũ. Không tạo video hoặc đóng vai trong nhiệm vụ D. Cập nhật mới nhất của người dùng dành một vùng video trống **trong Slide 01** cho The Press Scramble.
3. HTML có một video base64 cũ. Video đó **không** được dùng thay cho video Press Scramble chưa hoàn tất. Không tạo người dẫn tin, Thủ tướng hay cảnh quay thay thế. Các tệp tham chiếu nguyên bản vẫn được lưu để kiểm toán.
4. DOCX từng ghi video SYSTEM 32 giây. Cập nhật người dùng mới nhất và Master V4.0 điều khiển chuỗi Slide 01: video chờ → ThreeUI/hoặc fallback công khai → SYSTEM. Thời lượng 155 giây là gợi ý diễn tập; không giới hạn video chưa có hoặc tự động chuyển slide.
5. H01 được đặt tên `SYSTEM ACTIVATION` theo Master; `originalTitle` giữ tên MISSION GREECE. Nội dung học thuật không đổi.
6. Kết thúc nhiệm vụ A06/B06/C07/D05 đi về Mission Control, không tự động bắt đầu nhiệm vụ tiếp theo. Việc xác nhận hoàn thành do người thuyết trình điều khiển.

## Số liệu và những giới hạn chưa giải quyết

Mức “confirmed” dưới đây là trạng thái **được tài liệu nguồn PDF cung cấp**, không có nghĩa dự án đã tải và kiểm chứng độc lập toàn bộ nguồn bên ngoài lần nữa.

- H02: thâm hụt/GDP 15,1% và nợ/GDP 126,7%, **năm 2009** (EC 2017); thất nghiệp 27,5%, **năm 2013** (ECA 2017). Không trộn năm, không nhầm dòng và tồn lượng.
- A02: CA thâm hụt xấp xỉ 11% GDP năm 2009; chi phí lao động đơn vị danh nghĩa +50% Hy Lạp so với +20% khu vực euro, **2001–2009** (IMF 2019).
- A04: tổng vốn hình thành 26,7% GDP (2007), 12,1% (2013), WDI `NE.GDI.TOTL.ZS` **chưa chốt phiên bản**. Không gọi đây là đầu tư tư nhân; mức giảm không chứng minh quan hệ nhân quả lấn át.
- A05: xuất khẩu 18,7%, nhập khẩu 27,6% GDP năm 2009 **chưa chốt phiên bản**. Chỉ dùng làm bài tính được gắn cảnh báo: NX = −8,9% GDP. NX khác CA; CA còn có thu nhập sơ cấp/thứ cấp ròng. Trong hạch toán đầy đủ CA = S − I.
- Ba chương trình cứu trợ: 73,0 + 153,8 + 61,9 = **288,7 tỷ euro giải ngân gộp**, không phải dư nợ, viện trợ hay cam kết. 10,9 tỷ EFSF chưa sử dụng đã trả lại. Gói ESM cam kết tối đa 86 tỷ; thực giải ngân 61,9 tỷ, trong đó 36,3 tỷ trả nợ và 5,4 tỷ tái cấp vốn ngân hàng. Kết thúc ngày 20/08/2018.
- C02: phân rã năm 2011 = 3,0 + 20,7 + 2,1 = **25,8 điểm phần trăm**. 20,7 là hiệu ứng lãi suất–tăng trưởng, không chỉ lãi vay. Công thức dùng lãi suất/tăng trưởng danh nghĩa; thâm hụt sơ cấp dương, thặng dư âm.
- C06: khoảng 38 tỷ euro tổn thất liên quan PSI, tiền gửi giảm 117 tỷ (44%), **09/2009–12/2015**. Mức giảm phản ánh cả bất định và tăng trưởng tín dụng âm; không gọi toàn bộ là tiền rút khỏi ngân hàng.
- D05: nợ 2018 181,2%, thặng dư sơ cấp 4,3% ESA / 4,16% theo chương trình trong bản ghi cũ có định nghĩa/phiên bản cạnh tranh. Không trích lại các số này như dữ liệu đã chốt; kết luận định tính theo DOCX hiện hành.
- Thâm hụt 2008 10,2% trong TXT cũ chưa chốt phiên bản; không thêm vào nội dung màn hình hiện hành như số đã xác minh.

## Mô hình và giả định

- Loanable funds: mô hình kinh tế đóng, S thẳng đứng dịch trái khi tiết kiệm quốc gia giảm; cầu đầu tư không đổi; r thực tăng, I giảm. Không phải ước lượng thực nghiệm Hy Lạp.
- AD–AS: giảm G dịch AD trái, SRAS không đổi, giữ yếu tố khác cố định; sản lượng thực và mức giá ngắn hạn giảm.
- Tỷ lệ nợ dùng **GDP danh nghĩa**. Các bài 100/100, 100/80, 100/120 là số giả định.
- IS–LM–BP là khung giải thích, không mô tả đầy đủ một quốc gia thành viên euro. Hy Lạp không có quyền độc lập phá giá hoặc đặt chính sách tiền tệ quốc gia.
- Bỏ phiếu Traditional/Ricardian không chứng minh lý thuyết. Tương đương Ricardo cần các giả định mạnh về thuế tương lai, tầm nhìn và khả năng tiếp cận tín dụng.
- Solow: vốn có lợi suất giảm dần; tích lũy vốn nâng mức sản lượng bình quân và tăng trưởng chuyển tiếp, tiến bộ công nghệ tạo tăng trưởng bình quân bền vững trong mô hình chuẩn.
- D04: 25/30/25/20 là so sánh minh họa ưu tiên, không phải tỷ trọng ngân sách hoặc tối ưu được chứng minh.
- Extended Quest: d=150%, i=4%, g=−6%, pd=3%, sfa=0 ⇒ Δd≈18,96 điểm phần trăm, d mới≈168,96%.

## Kiểm tra trích xuất đã chạy

- Đúng 28 ID duy nhất và 28 mục DOCX tương ứng.
- Cả 28 kịch bản Anh/Việt đều không rỗng; giữ đầy đủ câu hỏi và nhắc chờ phản hồi.
- Đúng bảy game tại tám vị trí: A02, A03, B05, C01, C04/C05, C06, D04.
- Đủ năm tài liệu tham chiếu cộng Master được lưu và có SHA-256.
- Văn bản PPTX nguyên gốc từng slide được lưu trong `pptText` để so sánh ở phiên chỉnh sửa sau.
