# CSE122 - Phát triển ứng dụng Web cơ bản

## Giới thiệu

Repository này lưu trữ toàn bộ bài tập thực hành môn **Phát triển ứng dụng web cơ bản (CSE122)**, gồm 14 bài thực hành từ cơ bản đến tương tác động bằng JavaScript (`ex01` → `ex14`).

Các bài tập bao quát kiến thức nền tảng về cấu trúc HTML5, định dạng giao diện với CSS3 (bố cục nhiều cột, bảng, biểu mẫu, thư viện ảnh) và xử lý DOM/sự kiện với JavaScript thuần.

## Cấu trúc thư mục

```text
cse122-2351270748/
├── index.html          # Trang portfolio tổng hợp danh sách bài thực hành
├── README.md           # Tài liệu giới thiệu dự án
├── ex01/               # Bài 1  – Trang thơ "Bốn mùa"
├── ex02/               # Bài 2  – Quảng cáo tour "Hành trình Trung Hoa"
├── ex03/               # Bài 3  – Giới thiệu Di sản Vịnh Hạ Long
├── ex04/               # Bài 4  – Giới thiệu thành phố Đà Nẵng
├── ex05/               # Bài 5  – Công ty Hoa tươi Nhân Ái
├── ex06/               # Bài 6  – Các món ngon Hà Nội
├── ex07/               # Bài 7  – Khuyến mãi dầu gội Double Rich
├── ex08/               # Bài 8  – Ai? Cái gì? Ở đâu?
├── ex09/               # Bài 9  – Hồ sơ cá nhân (CV Online)
├── ex10/               # Bài 10 – Liên hệ với chúng tôi (HTML Form)
├── ex11/               # Bài 11 – Thư viện ảnh danh thắng Việt Nam
├── ex12/               # Bài 12 – Ứng dụng In lịch vạn niên
├── ex13/               # Bài 13 – Đồng hồ số điện tử thời gian thực
└── ex14/               # Bài 14 – 6 Kỳ quan thiên nhiên Việt Nam
```

Mỗi thư mục `ex*` thường chứa:
- `index.html`: Nội dung trang web của bài thực hành.
- `css/style.css`: Tệp định dạng giao diện.
- `js/script.js`: Tệp xử lý logic tương tác (với các bài có JavaScript như `ex12`, `ex13`, `ex14`).
- `images/`: Hình ảnh minh họa phục vụ bài tập.

## Cách chạy

### Cách 1: Mở trực tiếp trên trình duyệt
1. Clone repository về máy:
   ```bash
   git clone https://github.com/vWnTai/cse122-2351270748.git
   cd cse122-2351270748
   ```
2. Nhấp đúp vào tệp `index.html` ở thư mục gốc để mở trang tổng hợp, sau đó chọn từng bài thực hành muốn xem.

### Cách 2: Chạy bằng Live Server (khuyến nghị)
1. Mở thư mục dự án bằng **Visual Studio Code**.
2. Cài đặt tiện ích mở rộng **Live Server**.
3. Nhấp chuột phải vào `index.html` → chọn **Open with Live Server**.

### Cách 3: Xem trực tuyến trên GitHub Pages
- Trang chủ Portfolio: [https://vwntai.github.io/cse122-2351270748/](https://vwntai.github.io/cse122-2351270748/)
- Liên kết từng bài thực hành:
  - [Bài 1](https://vwntai.github.io/cse122-2351270748/ex01/) – Trang thơ "Bốn mùa"
  - [Bài 2](https://vwntai.github.io/cse122-2351270748/ex02/) – Quảng cáo tour "Hành trình Trung Hoa"
  - [Bài 3](https://vwntai.github.io/cse122-2351270748/ex03/) – Giới thiệu Di sản Vịnh Hạ Long
  - [Bài 4](https://vwntai.github.io/cse122-2351270748/ex04/) – Giới thiệu thành phố Đà Nẵng
  - [Bài 5](https://vwntai.github.io/cse122-2351270748/ex05/) – Công ty Hoa tươi Nhân Ái
  - [Bài 6](https://vwntai.github.io/cse122-2351270748/ex06/) – Các món ngon Hà Nội
  - [Bài 7](https://vwntai.github.io/cse122-2351270748/ex07/) – Khuyến mãi dầu gội Double Rich
  - [Bài 8](https://vwntai.github.io/cse122-2351270748/ex08/) – Ai? Cái gì? Ở đâu?
  - [Bài 9](https://vwntai.github.io/cse122-2351270748/ex09/) – Hồ sơ cá nhân (CV Online)
  - [Bài 10](https://vwntai.github.io/cse122-2351270748/ex10/) – Liên hệ với chúng tôi
  - [Bài 11](https://vwntai.github.io/cse122-2351270748/ex11/) – Thư viện ảnh danh thắng Việt Nam

## Công nghệ

- **HTML5**: Xây dựng cấu trúc ngữ nghĩa (`header`, `main`, `article`, `section`, `figure`, `table`, `form`).
- **CSS3**: Flexbox, CSS Grid, hiệu ứng chuyển động (`@keyframes`, `transition`), responsive layout.
- **JavaScript (ES6+)**: Thao tác DOM, xử lý sự kiện, `Date` API và render dữ liệu động.
- **Google Fonts**: `Plus Jakarta Sans`, `JetBrains Mono`.

## Tác giả

- **Họ và tên:** Nguyễn Văn Tài
- **Mã sinh viên:** `2351270748`
- **Lớp học phần:** Phát triển ứng dụng web cơ bản-1-26 (67ANM1)
- **GitHub:** [https://github.com/vWnTai/cse122-2351270748](https://github.com/vWnTai/cse122-2351270748)

