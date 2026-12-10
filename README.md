# Kien tim thuc an: BFS vs Random

Mo phong hai chien luoc tim moi tren cung ban do, cung thuc an va cung bo quai vat. Moi chien luoc co dan 50 kien; moi ngay toi da 3 kien con song moi dan duoc xuat quan. Mot ngay gom 100 luot va mo phong toi da 30 ngay. To Random luon o goc tren trai, to BFS luon o goc duoi phai.

## Chay game

1. Cai Python 3.9 tro len.
2. Chay `run.bat` de tu dong cai cac goi trong `requirements.txt` va khoi dong may chu. Hien tai du an chi dung thu vien chuan Python, nen khong can cai goi bo sung. Hoac chay `python main.py` trong thu muc du an.
3. Mo http://127.0.0.1:8000.

Chon ban do, toc do, sau do bat dau hoac tien tung luot. Nut tai log xuat CSV cac su kien di chuyen; nut tai ket qua xuat JSON theo ngay va tong ket. Ket qua lan cuoi cung cung duoc luu trong `localStorage` cua trinh duyet.

## Cach mo phong

- Ban do co kich thuoc 30 x 24; moi van tao ngau nhien 9, 20 hoac 32 o tuong tuy theo do kho. Tuong tao thanh cac doan ngan, tranh vung quanh hai to va vi tri quai vat ban dau; bo sinh lai ban do neu tuong chan het duong noi hai goc. Hai chien luoc dung chung mot ban do, va JSON ket qua luu toa do tuong de co the doi chieu van da choi.
- Moi ngay, toi da 3 kien song moi dan xuat quan. Kien di toi phan moi gan nhat; khi nhat moi, muc tieu chuyen thanh to cua kien. Chi giao moi ve to moi tang diem.
- BFS tim duong ngan an toan theo so buoc. Random boc tham buoc ke can co trong so theo huong den dich va vet cua hai dan. Khi mang moi, ca hai dung BFS de tim duong ve.
- Moi moi duoc sinh theo chu ky 4 phan moi 15 luot, toi da 160 phan tren ban va het han sau 60 luot. Moi dung yen va bi xoa khi kien nhat.
- Ban do co hai moi, mot bo ngo ngua va mot nhen; quai vat bat dau o khu vuc trung tam thay vi gan rieng to Random. Moi di trong vung 3x3; kien cham hai con moi khac nhau trong cung dot xuat quan se chet. Bo ngo ngua chiem 2 o, di trong vung 5x5 va tan cong trong vung 2 o quanh dau. Nhen chiem 2 o, di trong vung 3x3 va dat bay sau moi 5 buoc. Cham bo ngo ngua, nhen hoac bay la chet ngay.
- Quai vat khong dung tren to; bo ngo ngua khong vao vung 2 o quanh to. Kien co the bi quai vat an neu quai vat di vao o kien dang dung.
- Vet Random mau cam va BFS mau xanh duoc ve tren cung canvas. So sanh bang tong so phan moi giao ve to.

## Demo don gian ve thuat toan

Gia su luoi co kien tai `(0,0)`, to o `(0,0)`, phan moi tai `(2,1)`, va tuong tai `(1,0)`. Kien chi di ngang hoac doc:

```text
. # .
. . F
.
```

`#` la tuong, `F` la thuc an. BFS duyet cac o ke can, bo qua tuong va tim duong ngan nhat: `(0,0) -> (0,1) -> (1,1) -> (2,1)`. Kien Random cung xac dinh huong dich tu duong nay, sau do boc tham cac o ke can hop le theo trong so; vi vay no co the di khac huong BFS va mat nhieu luot hon. Sau khi nhat moi, kien tim duong tro lai to; moi chi duoc tinh diem khi ve toi noi.

## Cau truc thu muc

- `Ants/ant.js`: tao kien va cac ham tim duong/chon buoc. Xem [Ants/README.md](Ants/README.md).
- `Monters/monsters.js`: quy tac di chuyen, chiem o va tan cong cua quai vat. Xem [Monters/README.md](Monters/README.md).
- `Food/food.js`: sinh moi, cap nhat tuoi va xoa moi het han. Xem [Food/README.md](Food/README.md).
- `static/index.html`: giao dien va vong lap mo phong.
- `main.py`: may chu HTTP cuc bo phuc vu game.
