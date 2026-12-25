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
7. Hình ảnh minh họa ứng dụng

### 8.1. Giao diện danh sách ghi chú

<img width="1920" height="924" alt="image" src="https://github.com/user-attachments/assets/725376d9-98b6-4042-a095-02c500734273" />


### 8.2. Giao diện thêm ghi chú

<img width="1920" height="692" alt="image" src="https://github.com/user-attachments/assets/1cf6493b-012f-4f1a-accd-21dbe4350364" />

### 8.3. giao diện sau khi thêm ghi chú

<img width="1920" height="920" alt="image" src="https://github.com/user-attachments/assets/557a7e02-4e02-4232-898b-2b52d10da54b" />


### 8.4. Giao diện chi tiết ghi chú

<img width="1920" height="904" alt="image" src="https://github.com/user-attachments/assets/cb8feaec-b8db-4426-8cff-ab4868fbfa1d" />


### 8.5. Giao diện sửa ghi chú

<img width="1920" height="706" alt="image" src="https://github.com/user-attachments/assets/8e896d4d-0870-40f1-8052-bf2ae5fdb79a" />


### 8.6. Chức năng xóa ghi chú

<img width="1901" height="950" alt="image" src="https://github.com/user-attachments/assets/78eb4a07-e1ce-4896-993d-c5dbe17230e0" />



