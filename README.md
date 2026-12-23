# Thiệp Giáng Sinh — Yêu Em

Trang chúc mừng Giáng Sinh tĩnh, có thể mở trực tiếp trong trình duyệt hoặc chỉnh sửa bằng VS Code. Không cần cài framework hay chạy bước build.

## Mở và chỉnh sửa

1. Mở thư mục `outputs` trong VS Code.
2. Mở `index.html` trong trình duyệt. Có thể dùng tiện ích Live Server để tự tải lại trang khi sửa.
3. Nội dung và hiệu ứng được tách riêng:
- `index.html`: cấu trúc trang và khung lời nhắn Giáng Sinh.
- `style.css`: màu sắc, bố cục responsive, tuyết, hoạt ảnh tuần lộc và khung lời nhắn.
   - `script.js`: nhạc, đổi ảnh và tương tác khi bấm ông già Noel.
   - `assets/`: ảnh của hai bạn.

## Đưa lên GitHub Pages

1. Tạo repository GitHub mới.
2. Đưa toàn bộ nội dung trong thư mục này (`index.html`, `style.css`, `script.js`, `assets/`, `README.md`) lên nhánh `main` ở thư mục gốc repository.
3. Trong repository, mở **Settings → Pages**.
4. Chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, rồi lưu.
5. Mở đường dẫn GitHub Pages được hiển thị trong phần Pages.

## Ghi chú

- Nhạc được tổng hợp bằng Web Audio và bắt đầu sau khi bấm mở thiệp để phù hợp với giới hạn tự phát nhạc của trình duyệt.
- Khi bấm ông già Noel, lời nhắn “anh iu em” hiện cạnh xe và bay theo ông già Noel; quà cũng rơi xuống. Bấm lại để ẩn lời nhắn.
- Google Fonts có font dự phòng nếu thiết bị không có mạng.
