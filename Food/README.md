# Thuc an

`food.js` quan ly danh sach phan moi tren ban do: sinh moi theo chu ky, tranh dat len vat the khac, cap nhat tuoi va xoa thuc an het han. Moi phan moi dung yen tai o sinh ra cho den khi kien nhat hoac het tuoi.

## Sinh thuc an

`spawn(state, count)` thu toi da `count` lan them moi. Moi lan boc tham toa do ngau nhien trong kich thuoc ban do. O bi chiem boi tuong, to, quai vat (ca o `prev`), bay, phan moi khac, hoac kien song deu khong hop le. O duoc them vao danh sach `foods` va danh dau da chiem ngay de tranh sinh trung trong cung dot. Moi lan thu toi da 30 lan cho moi phan can sinh; gioi han toan cuc la 160 phan moi. Ham tra ve so phan thuc su them duoc.

## Tuoi va chu ky

`tick(state, interval, count)` tru mot luot tuoi cua moi phan moi trong `foodAges`. Phan moi co tuoi con lai bang 0 bi xoa; phan moi con lai duoc giu lai. Sau khi xu ly het han, neu luot hien tai lon hon 0 va chia het cho `interval`, ham goi `spawn` de sinh `count` phan. Vi vay mo phong hien tai sinh toi da 4 phan moi moi 15 luot va moi phan song toi da 60 luot neu chua duoc nhat.

Khi kien buoc vao o co phan moi, vong lap trong `static/index.html` xoa phan moi khoi `foods` va `foodAges`, chuyen kien sang trang thai dang mang. Moi chi duoc tinh vao ket qua sau khi kien ve toi to.

## Demo

Gia su luot 15, ban do co mot tuong tai `(2,2)`, mot to `(0,0)` va chua cham gioi han 160 phan. `tick(state, 15, 4)` tru tuoi cac phan dang co, loai phan da het 60 luot, roi thu toi da 120 lan boc toa do de dat 4 phan moi vao cac o trong. Neu chi tim duoc 3 o trong hop le, ham them 3 va tra ve `spawned: 3`.

`window.FoodManager` cung cap `spawn` va `tick`.
