ĐẤU TRƯỜNG LỚP HỌC — BẢN 3D CHIBI OFFLINE
=============================================

1. CÁCH CHẠY TRỰC TIẾP (KHÔNG CẦN CÀI ĐẶT / KHÔNG CẦN MẠNG)
   - Giải nén toàn bộ file ZIP này ra một thư mục (giữ nguyên cấu trúc).
   - Mở tệp "index.html" bằng trình duyệt Chrome, Edge hoặc Cốc Cốc.
   - Bấm F11 để trình chiếu toàn màn hình trên lớp học (hoặc nút ⛶ góc phải).

2. CẤU TRÚC THƯ MỤC
   - index.html             : Giao diện chính & logic 5 trò chơi (Câu cá, Đường đua, UFO, Ma thuật, Túi mù)
   - theme.css              : Toàn bộ CSS, font chữ thống nhất, hoạt ảnh GPU mượt mà
   - visual-assets.js       : Bộ kết nối tự động ảnh 3D Chibi (ưu tiên ảnh tải lên riêng -> ảnh PNG sẵn có -> SVG)
   - assets/sprites/        : 29 ảnh nhân vật & đạo cụ 3D Chibi tách nền trong suốt (RGBA PNG)
       * fisher.png         : Bé câu cá & thuyền
       * fish-0..5.png      : 6 chú cá đại dương 3D nhiều màu
       * car-0..7.png       : 8 xe đua đánh số 1 -> 8
       * ufo.png            : Đĩa bay UFO
       * student-0..5.png   : 6 nhân vật học sinh chibi
       * teacher.png        : Cô giáo áo dài hồng & đũa phép
       * hat.png            : Mũ ảo thuật
       * bag-0..6.png       : 7 túi mù pastel
   - assets/backgrounds/    : 5 phông nền 1280x661 (magic.png & racing.png được gắn trực tiếp trong game;
                              fishing.png, ufo.png, blindbag.png kèm sẵn trong gói để bạn tùy biến)

3. TÙY CHỈNH ẢNH
   - Trong ứng dụng, bấm "🎨 Tùy chỉnh ảnh 3D Chibi" để thay thế từng nhân vật bằng ảnh riêng
     (tự lưu offline trong IndexedDB của trình duyệt).
   - Hoặc chép đè trực tiếp file PNG cùng tên trong thư mục assets/sprites/.

4. DỮ LIỆU HỌC SINH & CÂU HỎI
   - Tự động lưu offline bằng LocalStorage trên trình duyệt của bạn.
