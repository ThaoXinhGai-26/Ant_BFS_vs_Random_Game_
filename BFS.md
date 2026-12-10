# BFS – Breadth-First Search (Tìm kiếm theo chiều rộng)

> Tài liệu học tập được biên soạn lại từ [VNOI Wiki – BFS](https://wiki.vnoi.info/algo/graph-theory/breadth-first-search).
>
> BFS là thuật toán duyệt đồ thị theo từng lớp khoảng cách. Thuật toán đặc biệt hữu ích khi cần tìm đường đi ngắn nhất trong đồ thị không trọng số.

## 1. BFS là gì?

**Breadth-First Search (BFS)**, hay tìm kiếm theo chiều rộng, là thuật toán duyệt các đỉnh của đồ thị bắt đầu từ một đỉnh nguồn.

BFS ưu tiên thăm các đỉnh gần đỉnh nguồn trước, sau đó mới mở rộng đến các đỉnh xa hơn.

Ví dụ, bắt đầu từ đỉnh `1`:

- Đầu tiên thăm đỉnh `1`.
- Tiếp theo thăm tất cả đỉnh kề với `1`.
- Sau đó thăm các đỉnh kề với những đỉnh vừa được thăm.
- Tiếp tục cho đến khi không còn đỉnh nào có thể đi tới.

Có thể hình dung BFS giống như một làn sóng lan rộng từ vị trí ban đầu.

### Khi nào sử dụng BFS?

BFS thường được sử dụng để:

- Tìm đường đi ngắn nhất trong đồ thị không trọng số.
- Tìm khoảng cách từ một đỉnh nguồn đến các đỉnh còn lại.
- Đếm số thành phần liên thông.
- Tìm các vùng liên thông trên ma trận (Flood Fill).
- Kiểm tra một đồ thị có phải đồ thị hai phía hay không.
- Tìm kiếm trong các trạng thái của một bài toán.

> **Lưu ý:** BFS bảo đảm tìm được đường đi ít cạnh nhất khi các cạnh có cùng trọng số (đặc biệt là đồ thị không trọng số). Không dùng BFS thông thường để giải bài toán đường đi ngắn nhất với trọng số cạnh tùy ý.

## 2. Cấu trúc dữ liệu: Queue

BFS sử dụng **Queue (hàng đợi)** để quản lý các đỉnh đang chờ được duyệt.

Queue hoạt động theo nguyên tắc:

**FIFO – First In, First Out:** phần tử được đưa vào trước sẽ được lấy ra trước.

Hai thao tác quan trọng:

| Thao tác | Ý nghĩa |
|---|---|
| `push(x)` | Thêm `x` vào cuối hàng đợi |
| `front()` | Xem phần tử ở đầu hàng đợi |
| `pop()` | Loại bỏ phần tử ở đầu hàng đợi |
| `empty()` | Kiểm tra hàng đợi có rỗng không |

Chính nguyên tắc FIFO giúp BFS xử lý các đỉnh theo từng lớp khoảng cách.

## 3. Nguyên lý hoạt động

Giả sử đồ thị có đỉnh nguồn là `s`.

BFS thực hiện như sau:

1. Đánh dấu tất cả các đỉnh là chưa thăm.
2. Đánh dấu đỉnh nguồn `s` đã thăm và đưa `s` vào Queue.
3. Khi Queue chưa rỗng:
   - Lấy đỉnh đầu hàng đợi ra, gọi là `u`.
   - Duyệt tất cả đỉnh `v` kề với `u`.
   - Nếu `v` chưa được thăm:
     - Đánh dấu `v` đã thăm.
     - Ghi nhận khoảng cách `dist[v] = dist[u] + 1`.
     - Lưu đỉnh cha `parent[v] = u` nếu cần truy vết đường đi.
     - Đưa `v` vào cuối Queue.
4. Kết thúc khi Queue rỗng.

### Vì sao phải đánh dấu khi đưa đỉnh vào Queue?

Một đỉnh có thể được kết nối với nhiều đỉnh khác nhau. Nếu chỉ đánh dấu khi lấy đỉnh ra khỏi Queue, cùng một đỉnh có thể bị thêm vào hàng đợi nhiều lần.

Vì vậy, ta nên đánh dấu ngay khi phát hiện và đưa đỉnh đó vào Queue. Cách này giúp mỗi đỉnh chỉ được thêm vào hàng đợi tối đa một lần trong một lượt BFS.

## 4. Minh họa BFS

Xét đồ thị vô hướng sau:

```text
        1
       / \
      2   3
     / \   \
    4   5   6
```

Bắt đầu BFS từ đỉnh `1`.

| Bước | Đỉnh lấy ra | Các đỉnh mới được thêm | Queue sau bước |
|---|---:|---|---|
| Khởi tạo | – | `1` | `[1]` |
| 1 | `1` | `2, 3` | `[2, 3]` |
| 2 | `2` | `4, 5` | `[3, 4, 5]` |
| 3 | `3` | `6` | `[4, 5, 6]` |
| 4 | `4` | Không có | `[5, 6]` |
| 5 | `5` | Không có | `[6]` |
| 6 | `6` | Không có | `[]` |

Thứ tự duyệt là:

```text
1 → 2 → 3 → 4 → 5 → 6
```

Các đỉnh được duyệt theo từng lớp:

- Lớp 0: `1`
- Lớp 1: `2, 3`
- Lớp 2: `4, 5, 6`

Thứ tự giữa các đỉnh cùng một lớp có thể thay đổi tùy theo thứ tự lưu các đỉnh trong danh sách kề.

## 5. Biểu diễn đồ thị

Có hai cách biểu diễn đồ thị thường gặp.

### 5.1. Danh sách kề (Adjacency List)

Với mỗi đỉnh, lưu danh sách những đỉnh có cạnh nối trực tiếp với nó.

Ví dụ:

```text
1: 2, 3
2: 1, 4, 5
3: 1, 6
4: 2
5: 2
6: 3
```

Đây là cách biểu diễn phổ biến khi cài đặt BFS vì có thể duyệt trực tiếp các đỉnh kề.

### 5.2. Ma trận kề (Adjacency Matrix)

Sử dụng ma trận `n × n`, trong đó:

- `a[u][v] = 1` nếu có cạnh từ `u` đến `v`.
- `a[u][v] = 0` nếu không có cạnh.

Cách này dễ kiểm tra hai đỉnh có nối trực tiếp hay không, nhưng việc tìm tất cả đỉnh kề của một đỉnh cần duyệt cả một hàng của ma trận.

## 6. Cài đặt BFS bằng C++

```cpp
#include <bits/stdc++.h>
using namespace std;

const int MAXN = 100005;

int n, m;
vector<int> adj[MAXN];
int dist[MAXN];
int parentNode[MAXN];
bool visited[MAXN];

void bfs(int start) {
    fill(dist, dist + n + 1, -1);
    fill(parentNode, parentNode + n + 1, -1);
    fill(visited, visited + n + 1, false);

    queue<int> q;

    visited[start] = true;
    dist[start] = 0;
    q.push(start);

    while (!q.empty()) {
        int u = q.front();
        q.pop();

        for (int v : adj[u]) {
            if (!visited[v]) {
                visited[v] = true;
                dist[v] = dist[u] + 1;
                parentNode[v] = u;
                q.push(v);
            }
        }
    }
}

int main() {
    cin >> n >> m;

    for (int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;

        // Đồ thị vô hướng
        adj[u].push_back(v);
        adj[v].push_back(u);
    }

    int start;
    cin >> start;

    bfs(start);

    for (int i = 1; i <= n; i++) {
        cout << "Distance to " << i << ": " << dist[i] << '\n';
    }

    return 0;
}
```

Trong đoạn code:

| Biến | Chức năng |
|---|---|
| `adj[u]` | Danh sách các đỉnh kề với `u` |
| `visited[u]` | Kiểm tra đỉnh `u` đã được thăm chưa |
| `dist[u]` | Khoảng cách từ đỉnh nguồn đến `u` |
| `parentNode[u]` | Đỉnh đứng trước `u` trên đường đi được tìm thấy |
| `q` | Hàng đợi lưu các đỉnh chờ duyệt |

Nếu đồ thị có hướng, chỉ thêm cạnh `u -> v`, không thêm chiều ngược lại.

## 7. Cài đặt BFS bằng Python

```python
from collections import deque

def bfs(graph, start):
    visited = set()
    dist = {start: 0}
    parent = {start: None}

    q = deque([start])
    visited.add(start)

    while q:
        u = q.popleft()

        for v in graph[u]:
            if v not in visited:
                visited.add(v)
                dist[v] = dist[u] + 1
                parent[v] = u
                q.append(v)

    return dist, parent


graph = {
    1: [2, 3],
    2: [1, 4, 5],
    3: [1, 6],
    4: [2],
    5: [2],
    6: [3]
}

dist, parent = bfs(graph, 1)

for node in sorted(graph):
    print(node, dist.get(node, -1))
```

Python sử dụng `collections.deque` để triển khai hàng đợi. `popleft()` lấy phần tử đầu hàng đợi hiệu quả hơn việc dùng `list.pop(0)`.

## 8. Tìm đường đi ngắn nhất bằng BFS

Trong đồ thị không trọng số, mỗi cạnh được xem như có chi phí bằng `1`.

Do BFS duyệt theo từng lớp khoảng cách, lần đầu tiên một đỉnh được phát hiện chính là lúc ta tìm được đường đi có ít cạnh nhất từ nguồn đến đỉnh đó.

### 8.1. Lưu đỉnh cha

Khi phát hiện đỉnh `v` từ đỉnh `u`, lưu:

```cpp
parentNode[v] = u;
```

Như vậy, ta biết đỉnh đứng ngay trước `v` trên đường đi tìm được.

### 8.2. Truy vết đường đi

Giả sử cần tìm đường đi từ `s` đến `t`:

```cpp
if (!visited[t]) {
    cout << "No path";
} else {
    vector<int> path;

    for (int v = t; v != -1; v = parentNode[v]) {
        path.push_back(v);
    }

    reverse(path.begin(), path.end());

    for (int v : path) {
        cout << v << " ";
    }
}
```

Ta bắt đầu từ đích `t`, lần lượt đi ngược về đỉnh cha cho đến nguồn. Sau đó đảo ngược danh sách để thu được đường đi từ nguồn đến đích.

### 8.3. Độ dài đường đi

Nếu `dist[t]` khác `-1`, độ dài đường đi ngắn nhất tính theo số cạnh chính là:

```cpp
dist[t]
```

Nếu `dist[t] = -1`, không tồn tại đường đi từ nguồn đến `t`.

## 9. Các ứng dụng quan trọng của BFS

### 9.1. Đếm thành phần liên thông

Một thành phần liên thông là một tập hợp các đỉnh mà giữa hai đỉnh bất kỳ trong tập hợp luôn tồn tại một đường đi (đối với đồ thị vô hướng).

Ý tưởng:

1. Khởi tạo tất cả đỉnh là chưa thăm.
2. Duyệt lần lượt các đỉnh từ `1` đến `n`.
3. Nếu gặp một đỉnh chưa thăm:
   - Tăng số thành phần liên thông lên `1`.
   - Chạy BFS từ đỉnh đó để thăm toàn bộ thành phần chứa nó.
4. Tiếp tục cho đến khi xét hết các đỉnh.

Code minh họa:

```cpp
int countComponents() {
    fill(visited, visited + n + 1, false);

    int components = 0;

    for (int i = 1; i <= n; i++) {
        if (!visited[i]) {
            components++;

            queue<int> q;
            q.push(i);
            visited[i] = true;

            while (!q.empty()) {
                int u = q.front();
                q.pop();

                for (int v : adj[u]) {
                    if (!visited[v]) {
                        visited[v] = true;
                        q.push(v);
                    }
                }
            }
        }
    }

    return components;
}
```

Mỗi lần BFS được khởi chạy từ một đỉnh chưa thăm tương ứng với một thành phần liên thông mới.

### 9.2. Flood Fill – Thuật toán loang

Flood Fill là kỹ thuật tìm tất cả ô có thể đi tới từ một ô bắt đầu, thường được sử dụng trên ma trận.

Ví dụ, ma trận gồm:

- `1`: ô có thể đi qua.
- `0`: ô không thể đi qua.

Nếu hai ô `1` kề cạnh nhau, ta xem chúng thuộc cùng một vùng.

Các bước:

1. Duyệt toàn bộ ma trận.
2. Nếu gặp ô `1` chưa thăm, tăng số vùng lên `1`.
3. Chạy BFS từ ô đó để thăm tất cả ô `1` có thể đi tới.
4. Tiếp tục tìm vùng tiếp theo.

Với cách xét 4 hướng:

```cpp
int dx[] = {-1, 1, 0, 0};
int dy[] = {0, 0, -1, 1};
```

Khi xét ô `(x, y)`, các ô lân cận là:

```text
(x - 1, y)
(x + 1, y)
(x, y - 1)
(x, y + 1)
```

Cần kiểm tra tọa độ nằm trong giới hạn ma trận, ô đó có thể đi qua và chưa được thăm trước khi đưa vào Queue.

Flood Fill được ứng dụng trong:

- Đếm số vùng đất hoặc vùng nước.
- Tìm kích thước một vùng liên thông.
- Các bài toán mê cung.
- Công cụ tô màu vùng trong phần mềm chỉnh sửa ảnh.

### 9.3. Kiểm tra đồ thị hai phía (Bipartite Graph)

Một đồ thị hai phía là đồ thị có thể chia các đỉnh thành hai tập sao cho mọi cạnh đều nối một đỉnh ở tập thứ nhất với một đỉnh ở tập thứ hai.

Có thể kiểm tra bằng cách tô hai màu:

- Chọn một đỉnh và tô màu `0`.
- Các đỉnh kề nó phải được tô màu `1`.
- Các đỉnh kề những đỉnh màu `1` phải được tô màu `0`.
- Tiếp tục xen kẽ hai màu.

Nếu phát hiện hai đỉnh kề nhau có cùng màu thì đồ thị không phải đồ thị hai phía.

Ý tưởng code:

```cpp
bool isBipartite() {
    vector<int> color(n + 1, -1);

    for (int start = 1; start <= n; start++) {
        if (color[start] != -1) continue;

        queue<int> q;
        q.push(start);
        color[start] = 0;

        while (!q.empty()) {
            int u = q.front();
            q.pop();

            for (int v : adj[u]) {
                if (color[v] == -1) {
                    color[v] = 1 - color[u];
                    q.push(v);
                } else if (color[v] == color[u]) {
                    return false;
                }
            }
        }
    }

    return true;
}
```

Vòng lặp bên ngoài rất quan trọng: đồ thị có thể không liên thông, vì vậy cần kiểm tra từng thành phần liên thông.

## 10. Đường đi có thứ tự từ điển nhỏ nhất

Trong một số bài toán, có nhiều đường đi ngắn nhất từ `s` đến `t`, nhưng đề bài yêu cầu chọn đường đi có thứ tự từ điển nhỏ nhất.

Một cách thực hiện:

1. Sắp xếp danh sách kề của mỗi đỉnh theo thứ tự tăng dần.
2. Chạy BFS từ đỉnh nguồn.
3. Khi phát hiện một đỉnh lần đầu, lưu đỉnh cha.
4. Truy vết từ đích về nguồn.

Việc duyệt các đỉnh kề theo thứ tự tăng dần giúp BFS ưu tiên các lựa chọn nhỏ hơn ở những vị trí khác nhau của đường đi. Với cách đánh dấu khi đưa vào Queue và lưu cha ở lần phát hiện đầu tiên, ta thu được đường đi ngắn nhất có thứ tự từ điển nhỏ nhất.

```cpp
for (int i = 1; i <= n; i++) {
    sort(adj[i].begin(), adj[i].end());
}
```

## 11. Độ phức tạp

Với đồ thị được biểu diễn bằng danh sách kề:

- `V`: số lượng đỉnh.
- `E`: số lượng cạnh.

Mỗi đỉnh được đưa vào Queue tối đa một lần. Mỗi danh sách kề được duyệt một lần.

Do đó:

| Thành phần | Độ phức tạp |
|---|---|
| Khởi tạo mảng | `O(V)` |
| Duyệt các đỉnh | `O(V)` |
| Duyệt các cạnh | `O(E)` |
| Tổng thời gian | **`O(V + E)`** |
| Bộ nhớ phụ | **`O(V)`** (chưa tính phần lưu đồ thị) |

Nếu dùng ma trận kề, việc tìm các đỉnh kề của mỗi đỉnh cần quét `V` vị trí. Độ phức tạp thời gian của BFS khi đó là `O(V²)`.

## 12. BFS và DFS khác nhau như thế nào?

| Tiêu chí | BFS | DFS |
|---|---|---|
| Tên đầy đủ | Breadth-First Search | Depth-First Search |
| Cách duyệt | Theo chiều rộng | Theo chiều sâu |
| Cấu trúc dữ liệu | Queue | Stack hoặc đệ quy |
| Thứ tự ưu tiên | Đỉnh gần nguồn trước | Đi sâu trước |
| Đường đi ngắn nhất trong đồ thị không trọng số | Có | Không bảo đảm |
| Ứng dụng | Khoảng cách, đường đi ngắn nhất, Flood Fill | Thành phần liên thông, phát hiện chu trình, duyệt sâu |

## 13. Những lỗi thường gặp khi cài đặt BFS

1. **Quên đánh dấu đỉnh nguồn:** có thể khiến thuật toán quay lại nguồn và thêm nó vào Queue.
2. **Đánh dấu quá muộn:** một đỉnh có thể bị thêm vào Queue nhiều lần.
3. **Quên kiểm tra đỉnh đã thăm:** có thể gây lặp vô hạn khi đồ thị có chu trình.
4. **Không khởi tạo lại mảng:** kết quả sai khi chạy nhiều bộ test hoặc nhiều lần BFS.
5. **Dùng BFS cho đồ thị có trọng số tùy ý:** BFS không bảo đảm tìm được đường đi có tổng trọng số nhỏ nhất.
6. **Quên xét các thành phần khác:** một lần BFS chỉ duyệt được các đỉnh có thể đi tới từ nguồn.
7. **Truy vết khi không có đường đi:** cần kiểm tra đích đã được thăm trước khi truy vết.

## 14. Mở rộng: 0-1 BFS

BFS thông thường phù hợp với đồ thị mà mọi cạnh có cùng trọng số.

Nếu trọng số mỗi cạnh chỉ có thể là `0` hoặc `1`, có thể sử dụng kỹ thuật **0-1 BFS**.

Ý tưởng:

- Dùng `deque` (hàng đợi hai đầu) thay cho Queue.
- Khi đi qua cạnh trọng số `0`, đưa đỉnh mới vào đầu deque.
- Khi đi qua cạnh trọng số `1`, đưa đỉnh mới vào cuối deque.
- Chỉ cập nhật khi tìm được khoảng cách tốt hơn.

Đây là kỹ thuật chuyên biệt cho đồ thị có trọng số `0` và `1`, không phải BFS thông thường.

## 15. Bài tập luyện tập

Một số bài tập có thể dùng để thực hành BFS:

| Bài tập | Nội dung |
|---|---|
| [CSES – Labyrinth](https://cses.fi/problemset/task/1193) | Tìm đường đi trong mê cung |
| [CSES – Message Route](https://cses.fi/problemset/task/1667) | Tìm đường đi ngắn nhất giữa hai đỉnh |
| [CSES – Monsters](https://cses.fi/problemset/task/1194) | BFS nhiều nguồn và tìm đường thoát |
| [CSES – Counting Rooms](https://cses.fi/problemset/task/1192) | Đếm vùng liên thông trên ma trận |
| [CSES – Building Teams](https://cses.fi/problemset/task/1668) | Kiểm tra và tô màu đồ thị hai phía |

## 16. Tổng kết

Những điều quan trọng cần nhớ:

- BFS là thuật toán duyệt đồ thị theo từng lớp khoảng cách.
- BFS sử dụng Queue với nguyên tắc FIFO.
- Đánh dấu đỉnh ngay khi đưa vào Queue.
- `dist[v] = dist[u] + 1` dùng để tính khoảng cách theo số cạnh.
- `parent[v] = u` dùng để truy vết đường đi.
- BFS tìm được đường đi ngắn nhất trong đồ thị không trọng số.
- Độ phức tạp với danh sách kề là `O(V + E)`.
- BFS có thể ứng dụng vào tìm đường, đếm thành phần liên thông, Flood Fill và kiểm tra đồ thị hai phía.

**Mô hình tư duy cốt lõi:**

```text
Chọn đỉnh nguồn
       |
       v
Đánh dấu và đưa vào Queue
       |
       v
Queue còn phần tử?
       |
       +---- Không ----> Kết thúc
       |
      Có
       |
       v
Lấy đỉnh đầu Queue
       |
       v
Duyệt các đỉnh kề chưa thăm
       |
       v
Đánh dấu + cập nhật thông tin
       |
       v
Đưa các đỉnh mới vào cuối Queue
       |
       +----------> Quay lại kiểm tra Queue
```

---
**Nguồn tham khảo:** [VNOI Wiki – BFS (Breadth-first search)](https://wiki.vnoi.info/algo/graph-theory/breadth-first-search).
