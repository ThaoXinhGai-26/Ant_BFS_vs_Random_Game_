# Kien: chien luoc tim duong

File `ant.js` tao cac kien va chon nuoc di cho hai chien luoc Random va BFS. Moi kien co ma so, vi tri hien tai, to nha, trang thai song/chet, trang thai dang mang moi va vet di chuyen. Dan kien duoc tao tai cung mot to; giao dien dieu phoi toi da 3 kien song moi dan moi ngay, cho tung kien xuat phat cach nhau mot luot va tranh cac o dang co kien khac.

## Tim duong BFS

`findPath(from, to, blocked)` va `findNearestPath(from, targets, blocked)` dung Breadth-First Search (BFS). Hang doi bat dau tu o xuat phat; moi lan mo rong cac o ke can theo thu tu phai, trai, xuong, len. Moi o chi duoc dua vao hang doi mot lan va luu o cha de truy vet duong di. Vi moi buoc co cung chi phi, BFS tim duong it buoc nhat. Ham nhan `blocked` de bo qua o ngoai pham vi hoac o nguy hiem theo luat ban do.

`bfsNext` chon o tiep theo tren duong ngan nhat den phan moi gan nhat. Khi kien dang mang moi, no tim duong ve to cua chinh kien. Neu khong tim thay duong, kien dung yen; neu da o dich, no cung khong buoc them.

## Chon buoc Random

`randomNext` cung tim duong den moi gan nhat de biet huong va khoang cach muc tieu, sau do tao danh sach cac o ke can trong ban do va khong co tuong. Moi o duoc dua vao danh sach co trong so: o tiep theo tren duong BFS duoc uu tien, o gan dich co trong so cao hon, vet cua dan minh tang trong so va vet cua dan kia giam trong so. Chuong trinh lap lai moi o theo trong so roi boc tham ngau nhien.

Vi vay Random van co huong tim moi va hoc theo vet, nhung duong di khong dam bao ngan nhat. Danh sach buoc ung vien loc bien ban do va moi o bi chan boi `isBlocked`; kien Random tranh tuong, quai vat, bay va cac o dang co kien khac. Khi mang moi, Random dung lai `bfsNext` de tim duong ve to.

## Demo tung buoc

Gia su kien o `(0,0)`, moi o chi di ngang/dung, dich la `(2,1)`, va `(1,0)` la tuong:

1. BFS mo rong tu `(0,0)`, bo qua tuong `(1,0)`, va tim duong `(0,0) -> (0,1) -> (1,1) -> (2,1)`. Kien BFS chon `(0,1)`.
2. Random cung dung duong BFS nay de xac dinh huong dich. O `(0,1)` nam tren duong ngan nhat nen duoc uu tien, nhung cac o ke can hop le khac van co the duoc boc tham tuy trong so.
3. Khi kien nhat moi, trang thai `carrying` bat thanh `true`; tu luot tiep theo ca hai chien luoc chon huong ve to. Chi khi kien con song ve dung to, phan moi moi duoc tinh la mang ve.

## Tich hop

`window.AntAgents` cung cap `createGroup`, `findPath`, `findNearestPath`, `bfsNext`, `randomNext` va danh sach huong di. Vong lap mo phong nam trong `static/index.html`: kien di truoc, ghi vet va su kien; sau do quang thoi gian va quai vat duoc cap nhat.
