TH01 – Ứng dụng quản lý ghi chú (Notes)

1. Giới thiệu

TH01 là ứng dụng quản lý ghi chú được xây dựng bằng React Native và Expo. Ứng dụng giúp người dùng tạo, xem, chỉnh sửa và xóa các ghi chú cá nhân.

2. Chức năng chính

Hiển thị danh sách ghi chú.

Thêm ghi chú mới.

Xem nội dung chi tiết của ghi chú.

Chỉnh sửa ghi chú.

Xóa ghi chú.

Kiểm tra nội dung nhập trước khi lưu.

3. Công nghệ sử dụng

React Native.

Expo.

JavaScript.

React Hooks (useState).

React Native Components (View, Text, TextInput, FlatList, Pressable).

4. Cấu trúc thư mục

th01-notes/

│
├── App.js

├── index.js

├── package.json
├── app.json

├── README.md

├── .gitignore
│
└── src/
    │
    ├── screens/
    
    │   ├── NotesListScreen.js
    
    │   ├── NoteDetailScreen.js
    
    │   └── NoteFormScreen.js
    │
    
    └── components/
    
        └── NoteCard.js

5. Cài đặt và chạy ứng dụng


Bước 1: Di chuyển vào thư mục dự án:

cd th01-notes

Bước 2: Cài đặt thư viện:

npm install

Bước 3: Khởi chạy ứng dụng:

npx expo start

Có thể nhấn w để chạy trên trình duyệt hoặc quét mã QR bằng ứng dụng Expo Go trên điện thoại.

6. Hướng dẫn sử dụng

Mở ứng dụng để xem danh sách ghi chú.

Chọn nút thêm ghi chú để tạo ghi chú mới.

Nhấn vào một ghi chú để xem chi tiết.

Chọn sửa ghi chú để chỉnh sửa nội dung.

Chọn xóa ghi chú để xóa ghi chú khỏi danh sách.
