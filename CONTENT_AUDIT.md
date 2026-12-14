# Báo cáo kiểm tra nội dung — LUẬTLAB v3.0.0

## Tài liệu đối chiếu

- PDF nguồn do người dùng cung cấp: `PHÁP LUẬT ĐẠI CƯƠNG.pdf`.
- Tiêu đề trên tài liệu: *PLĐC-ÔN-TẬP - đáp án ôn tập pháp luật đại cương cuối kì*.
- Độ dài: 43 trang; nội dung câu hỏi nằm ở trang 2–43.
- Dãy câu đánh số liên tục: 1–219.

## Kết quả đối chiếu dữ liệu

| Hạng mục | Kết quả |
|---|---:|
| Câu hỏi trích được | 219/219 |
| Số câu nguồn duy nhất và liên tục | 1–219 |
| Mỗi câu có 4 phương án hiển thị | 219/219 |
| Mỗi câu có một phương án nguồn được đánh dấu | 219/219 |
| Nhãn đáp án nguồn A/B/C/D hợp lệ | 219/219 |
| Trang và số câu nguồn được lưu | 219/219 |
| `answerIndex` trỏ đến đúng `sourceHighlightedAnswer` | 219/219 |
| ID duy nhất | 219/219 |

Cách đối chiếu đáp án: phương án chữ xanh trong PDF được nhận diện từ màu chữ của các đoạn PDF; màu xanh là màu mã `255` trong dữ liệu span PyMuPDF của file nguồn. Nội dung phương án được giữ lại cùng nhãn A/B/C/D gốc, sau đó xáo trộn cố định để phân bố vị trí đáp án trong website gần đều. Việc kiểm tra dữ liệu cũng so khớp từng câu với bản trích xuất theo trang và số câu nguồn.

## Phân bố chủ đề trên website

PDF không chia ngân hàng thành các nhóm này. Nhóm được gán theo phạm vi số câu/nội dung để phục vụ giao diện, không phải tên chương chính thức từ PDF.

| Nhóm | Phạm vi câu nguồn | Số câu |
|---|---:|---:|
| Nhà nước và bộ máy nhà nước | 1–55 | 55 |
| Lý luận chung về pháp luật | 56–119 | 64 |
| Vi phạm và trách nhiệm pháp lý | 120–155, 189 | 37 |
| Hiến pháp và quyền công dân | 156–160, 174–180 | 12 |
| Pháp luật lao động | 161–173, 217–219 | 16 |
| Pháp luật hình sự | 181, 190–201 | 13 |
| Dân sự, hôn nhân và gia đình | 182–188, 202–216 | 22 |
| **Tổng cộng** | | **219** |

## Các điểm bất thường đã xử lý hoặc gắn cảnh báo

- **Câu 16:** PDF có đoạn “Câu 17:” lặp trong phần thân câu. Website bỏ phần nhãn lặp, giữ nội dung câu hỏi “Nhà nước nào dưới đây là nhà nước đơn nhất?”.
- **Câu 148:** PDF có đoạn “Câu 152:” lặp trong phần thân câu. Website bỏ phần nhãn lặp.
- **Câu 188:** PDF không có nhãn D và chỉ hiện phần đầu “Một cá nhân được quyền thành lập nhiều”. Website đặt đoạn còn thấy vào lựa chọn D để bảo toàn cấu trúc 4 phương án và hiển thị cảnh báo rõ rằng lựa chọn bị cắt; phần còn thiếu không được tự suy đoán.
- **Câu 189:** Thân câu và nhãn phương án A nối liền trên cùng một dòng trong PDF; được tách thành hai phần.
- **Câu 216:** Nhãn B và C nối liền trên một dòng; được tách thành hai phương án.
- **Câu 217:** Thân câu nằm cuối trang 42, các phương án tiếp tục ở trang 43; được ghép thành cùng một câu, vị trí nguồn lưu theo trang chứa thân câu.
- **Câu 16, 148 và 188** được đối chiếu trực tiếp với ảnh trang PDF tương ứng; các trang 37, 42 và 43 cũng được xem lại để kiểm tra các trường hợp nối dòng/qua trang.

## Cảnh báo về pháp luật cũ / đáp án có thể không còn phù hợp

Website giữ nguyên đáp án màu xanh của PDF, nhưng gắn `legalWarning` vào 20 câu dưới đây để người học không nhầm đáp án tài liệu cũ với quy định hiện hành. Các ghi chú được lập theo các văn bản pháp luật đã biết đến tháng 12/2025; cần đối chiếu tài liệu giảng viên và văn bản mới nhất trước kỳ thi.

| Câu | Nội dung cần rà soát |
|---:|---|
| 157, 160 | Dẫn Điều 54 Hiến pháp cũ; Hiến pháp 2013 quy định quyền ứng cử tại Điều 27. |
| 162 | PDF ghi 3 loại hợp đồng; Bộ luật Lao động 2019 Điều 20 quy định 2 loại. |
| 163 | Đáp án 2 chế độ thuộc tài liệu cũ; Luật Bảo hiểm xã hội 2024 bổ sung trợ cấp thai sản cho người tham gia BHXH tự nguyện. |
| 166 | PDF ghi 70% tiền lương thử việc; Bộ luật Lao động 2019 Điều 26 quy định ít nhất 85%. |
| 168, 170 | Dẫn điều khoản của Bộ luật Lao động cũ; cần đối chiếu lại với Bộ luật Lao động 2019. |
| 169 | PDF ghi 9 ngày nghỉ lễ, Tết; Bộ luật Lao động 2019 Điều 112 quy định 11 ngày. |
| 174, 175 | Danh sách Hiến pháp bỏ sót bản 2013; câu 175 đánh dấu năm 1992 là Hiến pháp hiện hành. |
| 182 | Dẫn Bộ luật Dân sự 2005; cần đối chiếu Bộ luật Dân sự 2015. |
| 192 | Đáp án nói chủ thể tội phạm chỉ có thể là cá nhân; Bộ luật Hình sự 2015 còn quy định trách nhiệm hình sự của pháp nhân thương mại đối với một số tội. |
| 193 | Dẫn Bộ luật Hình sự 1999; cần đối chiếu Bộ luật Hình sự 2015, sửa đổi năm 2017. |
| 198 | Mốc từ đủ 14 tuổi cần hiểu theo các trường hợp luật định; không đồng nghĩa người từ 14 tuổi chịu trách nhiệm về mọi tội. |
| 200 | Danh sách cơ quan tiến hành tố tụng có thể chưa nêu cơ quan được giao nhiệm vụ tiến hành một số hoạt động điều tra. |
| 202 | Đáp án ghi Bộ luật Dân sự 2005 là hiện hành; Bộ luật Dân sự 2015 có hiệu lực từ 01/01/2017. |
| 208, 209 | Dẫn Điều 676 và Bộ luật Dân sự 2005; cần đối chiếu quy định tương ứng của Bộ luật Dân sự 2015, trong đó hàng thừa kế được quy định tại Điều 651. |
| 212 | PDF dùng cụm “nơi thường trú”; cần đối chiếu thuật ngữ “nơi cư trú” và thẩm quyền đăng ký kết hôn theo quy định hiện hành. |
| 218 | Đáp án dùng từ tuyệt đối “căn cứ duy nhất”; cần xác nhận cách hiểu theo giáo trình/giảng viên. |

**Nguyên tắc xử lý:** không âm thầm sửa câu hỏi hoặc đáp án trong PDF. Cảnh báo chỉ là ghi chú để đối chiếu; nếu giảng viên yêu cầu học theo tài liệu này, người học cần xác nhận phạm vi kiến thức được dùng khi thi.

## Kiểm tra cấu trúc và ứng dụng

- `npm run check`: PASS.
- `node --check app.js`: PASS.
- `node --check questions.js`: PASS.
- Mô phỏng 100 lượt tạo đề ngẫu nhiên: mỗi lượt có đủ 50 câu, không lặp câu.
- Kiểm tra HTTP tĩnh: `index.html`, `styles.css`, `app.js`, `questions.js` và `vercel.json` đều được phục vụ với mã trạng thái 200 trên máy chủ tĩnh thử nghiệm; MIME type của CSS/JS/HTML được nhận diện phù hợp.
- Ứng dụng không dùng API, backend, biến môi trường hoặc thư viện runtime; cấu trúc phù hợp triển khai static trên Vercel với Root Directory trỏ tới thư mục chứa `index.html`.
- Chưa xác minh bằng deployment thực tế trên tài khoản Vercel của người dùng. Môi trường kiểm thử hiện tại cũng chặn điều hướng Chromium tự động, vì vậy không tuyên bố đã hoàn tất kiểm thử giao diện end-to-end trên trình duyệt thật.

## Giới hạn về tính đúng của kiến thức pháp luật

- Đáp án trên website phản ánh **phương án được tô xanh trong PDF**, không phải đáp án được TDTU/giảng viên xác nhận.
- Validator kiểm tra cấu trúc và ánh xạ của ngân hàng, không xác nhận một mệnh đề pháp luật đúng về nội dung.
- PDF có dẫn chiếu văn bản cũ, trong đó có Bộ luật Hình sự 1999 và Bộ luật Dân sự 2005. Do vậy không nên dùng website này như nguồn xác nhận pháp luật hiện hành nếu chưa đối chiếu slide/giáo trình và yêu cầu của giảng viên ở học kỳ hiện tại.
- PDF không cung cấp giải thích cho từng đáp án; website không tự tạo lời giải chuyên môn để tránh gán thêm thông tin không có trong nguồn.
