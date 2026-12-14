# LUẬTLAB — Ôn tập cuối kỳ Pháp luật đại cương (TDTU)

Website trắc nghiệm tiếng Việt để tự ôn môn **Pháp luật đại cương**. Dự án là static site: HTML, CSS và JavaScript thuần; không cần backend, Python, biến môi trường hay thư viện runtime bên ngoài. Có thể triển khai trực tiếp trên **Vercel**.

## Deploy lên Vercel

### 1. Đưa mã nguồn lên GitHub

1. Giải nén `LuatLab_OnTap_CuoiKy.zip`.
2. Mở thư mục `LuatLab_OnTap_CuoiKy`.
3. Đưa **các file bên trong thư mục này** lên repository GitHub sao cho `index.html` nằm ngay ở thư mục gốc của repository.

Cấu trúc ở thư mục gốc cần có tối thiểu:

```text
index.html
app.js
questions.js
styles.css
vercel.json
package.json
```

Nếu bạn giữ nguyên thư mục `LuatLab_OnTap_CuoiKy` ở bên trong repository thay vì đưa nội dung của nó lên thư mục gốc, hãy đặt **Root Directory** của Vercel thành `LuatLab_OnTap_CuoiKy`.

### 2. Import repository vào Vercel

1. Mở Vercel và chọn **Add New → Project**.
2. Import repository GitHub vừa tải lên.
3. Chọn cấu hình:

| Thiết lập | Giá trị |
|---|---|
| Framework Preset | `Other` |
| Root Directory | Thư mục chứa `index.html` |
| Build Command | Để trống / không bật Override |
| Output Directory | `.` |
| Install Command | Để trống / không bật Override |

4. Nhấn **Deploy**.

Đây là static site nên Vercel chỉ cần phục vụ các file tĩnh. Không tạo API route, không cấu hình serverless function và không cần thêm environment variables. File `vercel.json` hiện tại chỉ thiết lập URL sạch và không ép dấu `/` ở cuối đường dẫn.

### 3. Cập nhật website sau này

Mỗi lần cập nhật mã nguồn, commit và push lên nhánh GitHub đang kết nối với Vercel. Vercel sẽ tự tạo deployment mới. Nếu deploy báo không tìm thấy `index.html`, hãy kiểm tra lại **Root Directory**.

## Ngân hàng câu hỏi v3.0.0

- **219 câu hỏi** được trích từ PDF 43 trang do người dùng cung cấp: *PLĐC-ÔN-TẬP - đáp án ôn tập pháp luật đại cương cuối kì*.
- Các câu được chia thành 7 nhóm chủ đề để tiện luyện tập. PDF nguồn đánh số liên tục 1–219 nhưng không chia sẵn thành 7 nhóm này.
- Mỗi câu có 4 lựa chọn. Thứ tự phương án trong website được xáo trộn cố định; vị trí đáp án đúng được ánh xạ lại.
- `sourceAnswerLetter` lưu nhãn A/B/C/D gốc trong PDF; `sourceHighlightedAnswer` lưu nguyên văn phương án được tô xanh trong PDF.
- Có 3 cách ôn: đề ngẫu nhiên 50 câu; ôn toàn bộ 219 câu; hoặc luyện riêng từng nhóm chủ đề.
- Đề ngẫu nhiên hỗ trợ giới hạn 60 phút hoặc không giới hạn; ôn toàn bộ và ôn theo chủ đề không giới hạn thời gian.
- Có phản hồi đúng/sai sau khi chọn, xác nhận trước khi nộp, thống kê điểm, câu đúng/sai/chưa làm và phần xem lại câu cần ôn.
- **20 câu có cảnh báo cập nhật pháp luật** ngay trong giao diện; đáp án PDF được giữ nguyên để không làm sai lệch tài liệu nguồn.

### Phân bố chủ đề

| Nhóm chủ đề | Số câu |
|---|---:|
| Nhà nước và bộ máy nhà nước | 55 |
| Lý luận chung về pháp luật | 64 |
| Vi phạm và trách nhiệm pháp lý | 37 |
| Hiến pháp và quyền công dân | 12 |
| Pháp luật lao động | 16 |
| Pháp luật hình sự | 13 |
| Dân sự, hôn nhân và gia đình | 22 |
| **Tổng cộng** | **219** |

### Lưu ý về độ chính xác nguồn

- Đáp án trên web được lấy theo phương án tô màu xanh trong PDF. Đây là đáp án theo dấu đánh dấu của tài liệu ôn tập, **không phải khóa đáp án chính thức do TDTU xác nhận** và chưa được giảng viên xác nhận độc lập.
- Validator kiểm tra cấu trúc dữ liệu và việc `answerIndex` trỏ đúng vào phương án được lưu làm đáp án nguồn; đồng thời bảo đảm 20 cảnh báo pháp lý được gắn đúng số câu. Validator không tự kiểm tra nội dung pháp luật hay chứng minh đáp án đúng về mặt học thuật.
- PDF không có lời giải diễn giải cho từng câu. Phần “Đối chiếu PDF” chỉ nêu phương án được đánh dấu và vị trí câu trong tài liệu.
- **Câu 188:** PDF thiếu nhãn D và phần cuối lựa chọn D không xuất hiện. Website giữ phần văn bản còn nhìn thấy và hiển thị cảnh báo; không tự viết tiếp phần bị mất.
- **Câu 16 và 148:** PDF có số câu lặp trong thân câu (“Câu 17” ở câu 16, “Câu 152” ở câu 148). Website bỏ nhãn lặp để tránh hiển thị sai số câu.
- Tài liệu có dẫn chiếu văn bản cũ, ví dụ Bộ luật Hình sự 1999 và Bộ luật Dân sự 2005; một số câu về hợp đồng lao động, tiền lương thử việc, nghỉ lễ và Hiến pháp cũng đã lỗi thời. Website đã gắn cảnh báo tại các câu cần rà soát nhưng không thay đáp án PDF. Hãy đối chiếu giáo trình, slide và hướng dẫn của giảng viên cho học kỳ hiện tại.
- Website chỉ phục vụ tự học, không phải tư vấn pháp lý.

## Kiểm tra dữ liệu

Yêu cầu Node.js 18+ (không cần cài package):

```bash
npm run check
```

Validator kiểm tra 219 ID duy nhất; dãy câu nguồn 1–219; phân bố 7 nhóm chủ đề; mỗi câu có 4 lựa chọn không rỗng; `answerIndex` hợp lệ và trỏ đúng vào `sourceHighlightedAnswer`; nhãn đáp án gốc A/B/C/D; trang và số câu nguồn; phân bố vị trí đáp án A/B/C/D; 100 lượt mô phỏng đề trộn 50 câu không trùng; đồng thời xác nhận ghi chú lỗi nguồn ở câu 188.

## Chạy local (không cần để deploy Vercel)

Có thể mở `index.html` qua một máy chủ tĩnh. Trên Windows có thể nhấp đúp `CHAY_WEB.bat` (máy cần có Python), hoặc chạy:

```bash
py -m http.server 8000
```

Sau đó mở `http://localhost:8000`. Giữ cửa sổ terminal mở trong lúc sử dụng; nhấn `Ctrl + C` để tắt máy chủ.

## Cấu trúc dự án

```text
.
├── index.html
├── styles.css
├── app.js
├── questions.js
├── vercel.json
├── package.json
├── README.md
├── SOURCES.md
├── CONTENT_AUDIT.md
├── CHAY_WEB.bat
└── scripts/
    └── validate-questions.mjs
```
