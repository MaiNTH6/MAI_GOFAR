# Kho Lưu Trữ Hình Ảnh Thực Tế — Chùa Hương

## Cách thêm ảnh chụp thực tế để hiển thị công khai trên website:
1. Chép các tệp ảnh chụp thực tế (`.jpg`, `.webp`, `.png`) vào thư mục này (`f:\MAI_AI\GO_FAR\images\real-chua-huong\`).
2. Mở file `gallery.json` và thêm từng mục vào mảng `"photos"` theo mẫu:

```json
{
  "id": "real-001",
  "src": "images/real-chua-huong/suoi-yen-2026.jpg",
  "title": "Bình minh trên dòng Suối Yến",
  "category": "suoi-yen",
  "location": "Suối Yến",
  "date": "02/2026",
  "author": "Sửu nhi",
  "caption": "Góc chụp thực tế thuyền nan lướt nhẹ trên dòng Suối Yến sáng sớm mùa lễ hội."
}
```

Các giá trị `category` hỗ trợ bộ lọc:
- `suoi-yen`: Suối Yến
- `den-trinh`: Đền Trình
- `thien-tru`: Chùa Thiên Trù
- `huong-tich`: Động Hương Tích
- `le-hoi`: Lễ Hội & Đời Sống
