# Nguồn và phạm vi ngân hàng câu hỏi — LUẬTLAB v3.0.0

## Tài liệu nguồn do người học cung cấp

- **Tên file:** `PHÁP LUẬT ĐẠI CƯƠNG.pdf`
- **Tiêu đề trong PDF:** *PLĐC-ÔN-TẬP - đáp án ôn tập pháp luật đại cương cuối kì*
- **Học phần:** Pháp luật đại cương — tài liệu có ghi Đại học Tôn Đức Thắng.
- **Độ dài:** 43 trang. Trang 1 là bìa; ngân hàng câu hỏi nằm từ trang 2 đến trang 43.
- **Phạm vi:** 219 câu đánh số liên tục từ 1 đến 219.
- **Đáp án nguồn:** Phương án hiển thị bằng màu xanh trong PDF.

## Cách trích xuất và ánh xạ đáp án

- Nội dung PDF được đọc theo trang và các đoạn văn bản (spans), giữ thông tin màu chữ để nhận diện phương án tô xanh.
- `sourceAnswerLetter` lưu nhãn gốc A/B/C/D của phương án màu xanh.
- `sourceHighlightedAnswer` lưu nội dung phương án được tô xanh.
- Website xáo trộn cố định thứ tự các phương án để đáp án không luôn nằm ở vị trí theo PDF; `answerIndex` trỏ đến phương án đúng sau khi xáo trộn.
- `sourcePage` và `sourceNumber` cho phép tra lại trang và số câu trong PDF.
- Nội dung được nối lại qua ngắt dòng; chỉ sửa các nhãn số câu lặp đã xác định rõ ở câu 16 và 148. Không tự thêm giải thích chuyên môn.

## Phân nhóm nội dung trên website

PDF giữ một dãy câu liên tục và không chia sẵn thành 7 chương tương ứng. Website gom câu theo chủ đề để có thể luyện riêng:

| Nhóm trên website | Phạm vi câu nguồn | Số câu |
|---|---:|---:|
| Nhà nước và bộ máy nhà nước | 1–55 | 55 |
| Lý luận chung về pháp luật | 56–119 | 64 |
| Vi phạm và trách nhiệm pháp lý | 120–155, 189 | 37 |
| Hiến pháp và quyền công dân | 156–160, 174–180 | 12 |
| Pháp luật lao động | 161–173, 217–219 | 16 |
| Pháp luật hình sự | 181, 190–201 | 13 |
| Dân sự, hôn nhân và gia đình | 182–188, 202–216 | 22 |

Đây là cách phân nhóm phục vụ giao diện, không phải tên chương được trích từ PDF.

## Các trường hợp bất thường

- **Câu 16:** PDF lặp chuỗi “Câu 17:” trong thân câu. Website bỏ chuỗi nhãn lặp.
- **Câu 148:** PDF lặp chuỗi “Câu 152:” trong thân câu. Website bỏ chuỗi nhãn lặp.
- **Câu 188:** PDF hiển thị ba nhãn A/B/C và phần văn bản “Một cá nhân được quyền thành lập nhiều” không có nhãn D, bị cắt trước khi kết thúc. Website gắn phần còn thấy vào D và đưa cảnh báo; phần còn thiếu không được tự hoàn thành.
- Một số nhãn phương án bị dính liền vào cuối dòng trước (ví dụ câu 189, câu 216); được tách theo nhãn nhìn thấy.
- Câu 217 bắt đầu ở cuối trang 42, phần phương án tiếp tục ở trang 43.

## Cảnh báo cập nhật pháp luật

Website có 20 ghi chú `legalWarning` cho các câu 157, 160, 162, 163, 166, 168, 169, 170, 174, 175, 182, 192, 193, 198, 200, 202, 208, 209, 212 và 218. Các ghi chú nhắc người học về điều khoản/văn bản cũ hoặc đáp án cần kiểm tra lại theo pháp luật mới hơn. Chúng không thay thế đáp án tô xanh của PDF.

## Giới hạn

- Đáp án tô xanh là đáp án theo tài liệu học tập do người dùng cung cấp, không thể khẳng định là khóa đáp án chính thức của TDTU hoặc đã được giảng viên xác nhận.
- Tài liệu có viện dẫn văn bản cũ như Bộ luật Hình sự 1999 và Bộ luật Dân sự 2005. Cần đối chiếu giáo trình/slide và yêu cầu của giảng viên cho học kỳ hiện tại.
- PDF không có lời giải diễn giải riêng; website không tự thêm lời giải.
- Website là công cụ tự học, không phải tư vấn pháp lý.
