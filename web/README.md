# Web "Embiggen Your Eyes": xem một vùng trời qua nhiều bước sóng

Trang web tĩnh (HTML/CSS/JS) dùng **Aladin Lite v3** của CDS. Ảnh lấy từ 3 web lưu trữ ảnh ở mục 6 của `tham-khao/NGUON-THAM-KHAO.md`: **AstroPix**, **ESA/Hubble** và **NASA Image and Video Library**.

## Chức năng
| Phần | Làm gì |
|---|---|
| Ô "Bay tới" (trên cùng) | Nhập tên (`M1`, `NGC 3324`, `Crab Nebula`) hoặc tọa độ (`12 07 54.0 -51 52 18.1`, `181.975 -51.87`) |
| Thanh dải sóng | Đổi nhanh lớp nền: X-quang (XMM, ROSAT, Chandra), tử ngoại (GALEX), khả kiến (DSS, PanSTARRS, DECaPS, SDSS), H-alpha, hồng ngoại (2MASS, AllWISE, Spitzer, IRIS), vô tuyến (NVSS), gamma (Fermi) |
| "So sánh với" + thanh trượt | Chồng một dải sóng thứ hai lên trên và chỉnh độ trong suốt |
| Thẻ **Kho ảnh** | 12 ảnh nạp sẵn từ 3 nguồn (`data/kho-anh.js`): bấm "Bay tới" để tới đúng vùng và phóng vừa khung ảnh, hoặc "Chồng ảnh" (gần đúng) |
| Thẻ **NASA ID** | Nhập NASA ID hoặc từ khóa, gọi API `images-api.nasa.gov`, tìm tên thiên thể trong tiêu đề/từ khóa rồi để Aladin tự tra tọa độ |
| Thẻ **Tải ảnh lên** | Đọc metadata AVM trong ảnh gốc (ra RA/Dec, FoV, góc xoay) và chồng ảnh lên bầu trời; nhận cả FITS có WCS (`new-image.fits` từ Astrometry.net) |
| Thẻ **Đánh dấu** | "Có gì lạ ở đây?": ghi chú điểm ở tâm khung nhìn, hiện dấu trên bầu trời, xuất CSV |
| Nút "Sao chép link vị trí" | Tạo link mở lại đúng vị trí, độ phóng và lớp ảnh |

Các nút gốc của Aladin (chọn lớp đầy đủ, kể cả eROSITA; lưới tọa độ; toàn màn hình; SIMBAD; đổi phép chiếu) vẫn giữ nguyên.

## Cách mở
- **GitHub Pages:** Settings → Pages → Source "Deploy from a branch", chọn `main` và thư mục `/ (root)`, rồi mở `https://talleyrandperigord.github.io/bao-ca0-hkvt/web/`.
- **Trên máy:** tải thư mục `web/` về, mở `index.html` bằng Chrome hoặc Edge (cần có mạng để tải Aladin và ảnh bầu trời).

## Thêm ảnh vào kho
Mở `data/kho-anh.js` và thêm một dòng theo mẫu có sẵn. Tọa độ, FoV và hướng chép từ mục "Position Details" (AstroPix) hoặc "Coordinates" (ESA/Hubble). Ảnh NASA Images không có tọa độ, chỉ cần `ten` để Aladin tra.

## Giới hạn (ghi vào báo cáo, tiêu chí V3)
- Ảnh NASA Images chỉ định vị được khi tiêu đề hoặc từ khóa có tên thiên thể. Ảnh như `iss074e0463761` (trời sao chụp từ ISS) không có tên.
- Ảnh tải lên đã mất metadata (chụp màn hình, ảnh mạng xã hội) thì trang không tự định vị được. Lúc đó phải dùng Astrometry.net (cần máy chủ trung gian nên chưa tích hợp) hoặc tìm ngược bằng Google Lens.
- Nút "Chồng ảnh" ở Kho ảnh dựng WCS gần đúng từ tọa độ, FoV và hướng. Nó chỉ chạy khi máy chủ ảnh cho phép truy cập chéo (CORS). Muốn chính xác thì tải ảnh gốc về rồi dùng thẻ "Tải ảnh lên".
- Lớp X-quang và tử ngoại không phủ kín bầu trời: màn hình đen nghĩa là vùng đó chưa được chụp ở dải ấy.
