# Quai vat va moi nguy hiem

`monsters.js` tao va cap nhat cac quai vat, xac dinh o nao kien khong the di vao theo tim duong, va kiem tra va cham gay nguy hiem. Bo quai vat ban dau gom hai moi, mot bo ngo ngua va mot nhen. Chung xuat hien o khu vuc trung tam de khong tao loi the gan to cho rieng mot chien luoc; sau moi luot, moi con di chuyen ngau nhien.

## Chiem o va vung tan cong

- **Moi (termite):** chiem mot o tai `pos`. Kien cham mot con moi se ghi nhan mot lan gap; cham hai con moi khac nhau trong cung dot xuat quan se bi an. So lan gap duoc xoa khi kien duoc xuat quan lai vao ngay moi.
- **Bo ngo ngua (mantis):** chiem hai o, `pos` va `prev` (dau va o ngay sau dau). Vung tan cong la cac o co chenh lech toa do toi da 2 theo ca truc x va y so voi dau. Kien trong vung nay bi an ngay. Bo ngo ngua khong duoc di vao vung 2 o quanh bat ky to nao.
- **Nhen (spider):** chiem hai o theo cach tuong tu, nhung khong co vung tan cong rieng. Cham than nhen hoac bay deu lam kien chet ngay.

## Di chuyen va dat bay

Moi luot, tung quai vat chon ngau nhien mot o trong vung quanh vi tri hien tai: moi va nhen co tam di chuyen 3x3 (chenh lech toi da 1 theo moi truc); bo ngo ngua co tam 5x5 (toi da 2). O ngoai ban do, tuong, to va o dang bi quai vat khac chiem duoc loai bo; bo ngo ngua con loai bo vung gan to. Khi di chuyen, o cu tro thanh `prev`, giu cho hai quai vat dai chiem duoc hai o.

Sau moi 5 lan di chuyen, nhen dat bay tai vi tri no vua roi di. Bay ton tai den het mo phong; kien buoc vao bay chet ngay. Neu khong co o nao hop le, quai vat dung yen va khong tang bo dem buoc.

## Luong kiem tra trong moi luot

Kien di va duoc kiem tra nguy hiem tai o moi. Sau do quai vat di chuyen, va `resolveThreats` kiem tra lai cac kien dang song tai vi tri cu cua chung. Dieu nay co the lam kien bi an neu quai vat di toi o kien dang dung. `isBlocked` dung de cac thuat toan duong di loai cac o chiem boi quai vat, vung tan cong cua bo ngo ngua va bay. `dangerAt` tra ve thong tin va cham de vong lap cap nhat trang thai kien va ghi log.

`window.MonsterRules` cung cap `createSet`, `isBlocked`, `dangerAt` va `moveAfterAnts`.
