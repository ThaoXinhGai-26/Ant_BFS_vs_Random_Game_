# Áp dụng BFS vào game kiến tìm thức ăn

### Mô hình hóa bản đồ thành đồ thị

Trong game, mỗi ô có thể đi qua trên bản đồ 30 × 24 là một đỉnh. Hai đỉnh nối với nhau nếu hai ô nằm cạnh nhau theo chiều ngang hoặc chiều dọc. Mỗi lần kiến đi sang ô kế bên có chi phí 1, nên đây là đồ thị không trọng số và BFS phù hợp để tìm đường ít bước nhất.

Các ô nằm ngoài bản đồ, có tường, thuộc vùng nguy hiểm hoặc đang có kiến khác sẽ không được đưa vào đường đi. Vì vậy, BFS tìm đường ngắn nhất trong **các ô hiện đang đi được**. Nếu không tìm thấy đường, kiến đứng yên trong lượt đó.

### Từ tổ đến mồi

Giả sử chỉ có một kiến, không có vật cản và bản đồ con là lưới 3 × 3 sau. Tọa độ `(0,0)` ở góc trên trái; trục `x` tăng sang phải và trục `y` tăng xuống dưới.

```text
. . F   y = 0
. . .   y = 1
A . .   y = 2
x 0 1 2
```

Kiến bắt đầu tại `A = (0,2)`, mồi ở `F = (2,0)`. Mỗi lần lấy ô đầu hàng đợi ra, BFS thêm các ô hợp lệ chưa thăm vào cuối hàng đợi. Trong `ant.js`, thứ tự xét ô kế bên là phải, trái, xuống, lên.

| Khoảng cách từ A | Các ô được đưa vào hàng đợi ở lớp đó |
|---:|---|
| 0 | `(0,2)` |
| 1 | `(1,2)`, `(0,1)` |
| 2 | `(2,2)`, `(1,1)`, `(0,0)` |
| 3 | `(2,1)`, `(1,0)` |
| 4 | `(2,0)` — mồi |

Mỗi ô chỉ được thêm một lần. Khi phát hiện ô mới, BFS lưu ô cha của nó. Nhờ vậy, khi tìm được mồi, chương trình lần ngược từ mồi qua các ô cha rồi đảo danh sách để lấy đường đi. Với thứ tự xét ô hiện tại, đường được chọn là:

```text
(0,2) → (1,2) → (2,2) → (2,1) → (2,0)
```

Nhìn trên lưới, chặng đi là:

```text
. . F
. . ↑
A → →
```

Đường dài 4 bước, bằng khoảng cách Manhattan giữa hai ô nên không thể có đường nào ngắn hơn trong lưới trống này.

### Từ mồi quay về tổ: một lượt BFS mới

Sau khi kiến nhặt mồi, trạng thái `carrying` chuyển thành `true`. Ở lượt sau, BFS đặt tổ của kiến làm đích và tìm đường từ vị trí hiện tại về tổ. Hàng đợi và bản ghi các ô đã thăm được tạo mới; các ô kiến đã đi trên chặng tới mồi vẫn được phép dùng.

Trong ví dụ trên, lượt tìm đường về chọn:

```text
(2,0) → (1,0) → (0,0) → (0,1) → (0,2)
```

Chặng về trên lưới là:

```text
← ← F
↓ . .
A . .
```

Ghép hai chặng lại, kiến đi một vòng khứ hồi dài 8 bước:

```text
A → → ↑ ↑ F ← ← ↓ ↓ A
```

Vòng khứ hồi được tạo bởi **hai lần tìm đường ngắn nhất riêng biệt**: một lần từ tổ tới mồi, một lần từ mồi về tổ. BFS không giữ một hàng đợi duy nhất cho cả chuyến đi và cũng không loại các ô đã dùng ở chặng đầu khỏi chặng về. Với bản đồ thực, tường, quái vật và vị trí kiến khác có thể làm đường về thay đổi so với ví dụ.

### Phần nào trong code thực hiện BFS?

- [`findNearestPath(from, targets, blocked)`](Ants/ant.js) tìm mồi gần nhất theo số bước. Hàm dùng một mảng làm hàng đợi FIFO; chỉ số `i` lần lượt lấy phần tử đầu hàng đợi. `parent` vừa ghi ô cha vừa đánh dấu ô đã được thêm vào hàng đợi.
- `findPath(from, to, blocked)` tìm đường tới một tổ cụ thể, được dùng khi kiến đang mang mồi.
- `bfsNext` lấy ô thứ hai trên đường tìm được làm bước kế tiếp của kiến.
- `moveAnt` cập nhật vị trí và trạng thái nhặt/giao mồi. Các ô bị chặn được cập nhật theo vị trí vật cản và những kiến đang hoạt động.

Kiến BFS thực hiện đường ngắn nhất mà hàm tìm được. Kiến Random cũng dùng đường BFS để biết mục tiêu và hướng đi có lợi, nhưng sau đó bốc thăm một ô kế bên theo trọng số nên không đảm bảo đi đường ngắn nhất.

Trên bản đồ 30 × 24 có tối đa 720 ô. Mỗi ô có nhiều nhất 4 ô kề, vì vậy một lượt tìm đường có thời gian `O(V + E)` và bộ nhớ `O(V)`, trong đó `V` là số ô có thể xét và `E` là số kết nối giữa các ô.
