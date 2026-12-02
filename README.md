# Kiến tìm đường: BFS đấu với Random

## Chạy game
1. Cài Python 3.9 trở lên.
2. Mở CMD/Terminal tại thư mục dự án.
3. Chạy `python main.py`.
4. Mở trình duyệt tại http://127.0.0.1:8000

Không cần cài thư viện ngoài.

## Luật
- Kiến xuất phát từ tổ, đến ô thức ăn rồi quay về tổ.
- Bọ ngựa là chướng ngại vật cố định, kiến không được đi vào ô đó.
- BFS dùng tìm kiếm theo chiều rộng để tìm tuyến ít bước nhất.
- Random chọn ô kề chưa thăm một cách ngẫu nhiên; nếu hết ô hợp lệ thì mắc kẹt.
- Mỗi bước tốn 1 lượt; quá giới hạn 95 lượt thì kiến kiệt sức.
- Hoàn thành nhiệm vụ: 100 điểm + thưởng tốc độ tối đa 50 điểm.

Hai kiến chạy trên cùng một bản đồ để so sánh. Đây là mô hình học thuật đơn giản; không phải mô phỏng sinh học.
