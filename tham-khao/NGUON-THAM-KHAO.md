# Nguồn tham khảo – đề "Embiggen Your Eyes!" (NASA Space Apps)

Danh sách đầy đủ các dự án, thư viện và dữ liệu nhóm đã tìm hiểu (tổng hợp ngày 02/12/2026).
Code của các đội khác chỉ dùng để học tập; mọi quyền thuộc về tác giả gốc. Kiểm tra LICENSE trước khi dùng lại.

## 1. Mã nguồn các đội làm đề Embiggen Your Eyes 2025

| Dự án | Đội / nơi | Link | Ghi chú | Có trong thư mục `tham-khao/`? |
|---|---|---|---|---|
| Eyes to the Sky | The new Saraquatys (Brazil) – Global Finalist | https://github.com/lucascvarani/uga-hubble · web: https://nasa-eyes-to-the-sky.web.app/ | Game kể chuyện, la bàn chỉ hướng, Aladin Lite | ✅ `eyes-to-the-sky` |
| Cosmo Scope | Vitruvian 6 (Bangladesh) – Global Finalist | https://github.com/Alfa5nm/CosmoScope_v2 · web: https://cosmoscope-production.up.railway.app/ | 3D ↔ 2D, timeline, chú thích cộng đồng | ✅ `cosmo-scope` |
| Procyon Explorer | Procyon (Jordan) – nhất local Ar-Ramtha | https://github.com/mhhamad/Procyon-Explorer | Deep Zoom (DZI), tải ảnh mới lên | ✅ `procyon-explorer` |
| Solaria | Brazil | https://github.com/Guillhermm/solaria | OpenSeadragon, hành trình dẫn đường, so sánh trước/sau, nhiều dải phổ | ✅ `solaria` |
| just-for-fun-nasa-space-app-chall | — | https://github.com/larytehp737/just-for-fun-nasa-space-app-chall | React + FastAPI, Deep Zoom, **bản đồ nhiệt bất thường** (máy tự phát hiện) | ✅ `deep-zoom-heatmap` |
| NASA-embiggen-your-eyes | — | https://github.com/Wilovy09/NASA-embiggen-your-eyes | Viết bằng Rust | ✅ `embiggen-rust` |
| Cosmic Windows / DeepEyes | Agamotto (Brazil) | https://iltonbjsilva.github.io/ (chưa tìm thấy link repo) | Flask + Redis + PostgreSQL/PostGIS | ❌ chỉ có link |

So với ý tưởng của nhóm: dự án `deep-zoom-heatmap` dùng máy tự phát hiện bất thường; nhóm đề xuất **người dùng tự đánh dấu** ("Có gì lạ ở đây?") rồi gom thành bản đồ nhiệt.

## 2. Thư viện dùng cho ý tưởng "Hai góc nhìn" (không chép code, cài khi làm demo)

| Thư viện | Dùng cho | Link | Giấy phép |
|---|---|---|---|
| Pannellum | Xem ảnh toàn cảnh Cahokia, hotspot gắn nhãn, nối vị trí chụp với bản đồ | https://pannellum.org · https://github.com/mpetroff/pannellum | MIT |
| OpenSeadragon | Zoom ảnh gigapixel theo tile, mini-map, plugin thước tỉ lệ | https://openseadragon.github.io | BSD |
| Leaflet | Bản đồ WMTS (Mars Trek) | https://leafletjs.com | BSD |
| Aladin Lite | Bầu trời HiPS (Eyes to the Sky dùng) | https://aladin.cds.unistra.fr/ | — |

## 3. Dịch vụ dữ liệu

- Mars Trek WMTS (bản đồ Sao Hỏa): https://api.nasa.gov/mars-wmts/catalog
- NASA Moon Trek: https://trek.nasa.gov/moon/
- NASA Image and Video Library: xem mục 6
- Ảnh Cahokia Panorama (Spirit, 22.348 × 4.487 px): https://images.nasa.gov/details/PIA06917

## 4. Công cụ mã nguồn mở của NASA (chỉ tham khảo, rất nặng nên không chép)

- MMGIS (JPL) – bản đồ web cho khoa học hành tinh: https://github.com/NASA-AMMOS/MMGIS
- OnEarth + MRF – máy chủ tile của GIBS: https://github.com/nasa-gibs/onearth
- OpenSpace – trực quan hóa vũ trụ: https://github.com/OpenSpace/OpenSpace
- Danh mục chung: https://code.nasa.gov · https://github.com/nasa · https://github.com/NASA-PDS

## 5. Panorama Sao Hỏa để mở rộng demo

- Opportunity Pancam – toàn cảnh 360° ghép từ 817 ảnh: https://www.jpl.nasa.gov/news/mars-panorama-next-best-thing-to-being-there/
- Spirit "McMurdo": https://photojournal.jpl.nasa.gov/catalog/PIA01907
- Spirit Columbia Hills (26.244 × 6.500 px): https://photojournal.jpl.nasa.gov/catalog/PIA06960
- Perseverance Mastcam-Z – 51 panorama 360° trong 1.775 sol đầu; ví dụ "Van Zyl": https://photojournal.jpl.nasa.gov/catalog/PIA24663

## 6. Web lưu trữ ảnh

Dùng làm kho ảnh cho tính năng "gửi ảnh lên → tìm đúng vị trí trên Aladin Lite" (bổ sung ngày 05/12/2026).

| Web | Link | Nội dung | Có tọa độ để nhập Aladin? | Truy cập tự động |
|---|---|---|---|---|
| AstroPix (IPAC/Caltech) | https://astropix.ipac.caltech.edu/ | Gom ảnh công khai của nhiều đài quan sát (NASA, ESA, NOIRLab, Chandra…) theo chuẩn AVM | **Có**: RA/Dec, trường nhìn (FoV), góc xoay, chòm sao; có nút "View in WorldWide Telescope" | Tìm qua URL theo tên (`/search?q=m81`) hoặc tọa độ (`/search?ra=…&dec=…&radius=…`); có feed ảnh cho nhà phát triển: https://www.astropix.org/page/5 |
| ESA/Hubble | https://esahubble.org/images/ | Ảnh Hubble chất lượng cao, ảnh gốc gắn metadata AVM | **Có** (mục Coordinates trên trang ảnh và trong AVM của file gốc) | Đọc AVM trong file bằng thư viện Python `pyavm` |
| NASA Image and Video Library | https://images.nasa.gov/ | Thư viện chính thức của NASA, gom hơn 60 bộ sưu tập, trên 140.000 ảnh/video/âm thanh (số liệu lúc ra mắt 2017) | **Không**: chỉ có tên thiên thể trong tiêu đề/từ khóa → Aladin tự tra tọa độ từ tên (`gotoObject`) | API miễn phí: https://images-api.nasa.gov/search?q=… (tài liệu: https://images.nasa.gov/docs/images.nasa.gov_api_docs.pdf) |

Ví dụ đã thử: ảnh *Betta Fish Nebula* (noirlab2629b) trên AstroPix ghi RA = 12h 07m 54.0s, Dec = −51° 52′ 18.1″, FoV 40,6′ × 22,9′, hướng Bắc xoay 179,8° → nhập `12 07 54.0 -51 52 18.1` vào Aladin Lite là tới đúng vùng (ảnh trong Aladin bị ngược 180° so với ảnh gốc).
