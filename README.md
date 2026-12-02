# Kien tim thuc an: BFS vs Random

## Chay game
1. Cai Python 3.9 tro len.
2. Chay `python main.py` trong thu muc du an.
3. Mo http://127.0.0.1:8000.

## Mo phong
- Hai nhom dung chung mot ban do 30 x 24 o; hai to nam o hai goc doi dien (0,0) va (29,23).
- Moi ngay moi nhom cu 3 kien, 100 luot/ngay trong 30 ngay.
- Food/food.js sinh 4 phan moi 15 luot; moi phan nam yen va tu bien mat sau 60 luot neu chua duoc kien nhat.
- Kien tim moi gan nhat; khi nhat duoc, muc tieu chuyen thanh duong ve to.
- Ants/ant.js chua Random (chon buoc ngau nhien co trong so theo huong dich va vet dan) va BFS (tim duong ngan an toan).
- Vet Random mau cam, vet BFS mau xanh duoc ve thanh duong noi cac buoc di tren mot canvas chung.
- Monters/monsters.js chua quy tac cho moi, bo ngo ngua, nhen va bay.
- Moi lan di chuyen duoc ghi vao CSV; ket qua theo ngay va tong ket duoc xuat thanh JSON. Ket qua cuoi duoc luu trong localStorage.

## Cau truc
- `Ants/ant.js`: tao kien, tim duong va chon buoc di.
- `Food/food.js`: sinh thuc an theo chu ky.
- `Monters/monsters.js`: di chuyen va tan cong cua quai vat.
- `static/index.html`: giao dien va dieu khien mo phong.
- `main.py`: may chu phuc vu game.
