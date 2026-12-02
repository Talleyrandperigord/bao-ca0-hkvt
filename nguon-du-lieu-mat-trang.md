# Nguồn dữ liệu — Báo cáo giữa kì Hàng không Vũ trụ

Chỉ gồm các đường link dẫn tới dữ liệu (số liệu, bản đồ, tọa độ, DEM, kernel). Không gồm tài liệu bối cảnh hay kế hoạch.

## 1. Vị trí Mặt Trời và Trái Đất nhìn từ Mặt Trăng (lịch thiên văn)

| Dữ liệu | Link |
|---|---|
| NASA/JPL Horizons, web app (bảng góc phương vị/góc cao theo thời gian) | https://ssd.jpl.nasa.gov/horizons/app.html |
| Horizons API (lấy dữ liệu tự động) | https://ssd.jpl.nasa.gov/api/horizons.api |
| Tài liệu API Horizons (tham số truy vấn) | https://ssd-api.jpl.nasa.gov/doc/horizons.html |
| Horizons Manual (định nghĩa cột, góc, mốc cao độ) | https://ssd.jpl.nasa.gov/horizons/manual.html |
| NAIF SPICE Generic Kernels (DE440/DE441, frame Mặt Trăng) | https://naif.jpl.nasa.gov/naif/data_generic.html |
| NAIF PCK (hướng Mặt Trăng, `moon_pa_de440_200625.bpc`) | https://naif.jpl.nasa.gov/pub/naif/generic_kernels/pck/aareadme.txt |
| Mô tả DE440/DE441 (Park et al. 2021) | https://naif.jpl.nasa.gov/pub/naif/generic_kernels/spk/planets/de440_and_de441.pdf |

**Truy vấn mẫu đã kiểm (điểm Odysseus, 14/11–14/12/2026, bước 60 phút):**

- Mặt Trời: https://ssd.jpl.nasa.gov/api/horizons.api?format=text&COMMAND='10'&OBJ_DATA='NO'&MAKE_EPHEM='YES'&EPHEM_TYPE='OBSERVER'&CENTER='coord@301'&COORD_TYPE='GEODETIC'&SITE_COORD='1.44,-80.13,2.579'&START_TIME='2026-11-14 00:00'&STOP_TIME='2026-12-14 00:00'&STEP_SIZE='60 m'&QUANTITIES='4'&ANG_FORMAT='DEG'&APPARENT='AIRLESS'&TIME_TYPE='UT'&CSV_FORMAT='YES'&EXTRA_PREC='YES'
- Trái Đất: cùng link, đổi `COMMAND='10'` thành `COMMAND='399'`.

## 2. Tọa độ điểm đáp

| Dữ liệu | Link |
|---|---|
| Odysseus (IM-1): 80,13° Nam, 1,44° Đông, 2.579 m | https://www.nasa.gov/missions/lro/nasas-lro-images-intuitive-machines-odysseus-lander/ |
| Danh sách điểm đáp CLPS | https://www.nasa.gov/commercial-lunar-payload-services/landing-sites/ |
| Athena (IM-2), NASA PDS | https://pds.nasa.gov/ds-view/pds/viewContext.jsp?identifier=urn%3Anasa%3Apds%3Acontext%3Ainstrument_host%3Aspacecraft.clps_to_prime1_athena&version=1.0 |
| Dữ liệu SPICE các nhiệm vụ CLPS (NAIF) | https://naif.jpl.nasa.gov/pub/naif/pds/pds4/clps/clps_spice/document/spiceds_v003.html |
| Vùng đáp ứng viên Artemis III (chỉ là vùng, không phải tọa độ một điểm) | https://www.nasa.gov/news-release/nasa-provides-update-on-artemis-iii-moon-landing-regions/ |

## 3. Bản đồ và tra cứu tại một điểm

| Dữ liệu | Link |
|---|---|
| LROC QuickMap (độ cao LOLA, Sun/Earth Visibility 60 m, vùng tối vĩnh viễn PSR) | https://quickmap.lroc.im-ldi.com/ (địa chỉ cũ: https://quickmap.lroc.asu.edu/) |
| NASA Moon Trek (độ cao LOLA, mặt cắt độ cao) | https://trek.nasa.gov/moon/ |

## 4. Địa hình (DEM) và chiếu sáng vùng cực

| Dữ liệu | Link |
|---|---|
| LOLA, kho PDS | https://pds-geosciences.wustl.edu/missions/lro/lola.htm |
| PGDA 78: DEM LOLA 5 m/pixel, các vùng cực Nam | https://pgda.gsfc.nasa.gov/products/78 |
| README PGDA 78 | https://pgda.gsfc.nasa.gov/data/LOLA_5mpp/README |
| PGDA 90: DEM cực Nam 20 m và 10 m (Barker et al. 2023) | https://pgda.gsfc.nasa.gov/products/90 |
| PGDA 95: lưới LOLA hệ MOON_PA | https://pgda.gsfc.nasa.gov/products/95 |
| PGDA 69: bản đồ chiếu sáng vùng cực (trung bình 18,6 năm) | https://pgda.gsfc.nasa.gov/products/69 |
| Tệp IMG gốc của PGDA 69 | https://imbrium.mit.edu/EXTRAS/ILLUMINATION/IMG/ |

## 5. Hệ tọa độ và mốc cao độ (để đọc đúng số liệu)

| Dữ liệu | Link |
|---|---|
| USGS PSDI, chuẩn dữ liệu Mặt Trăng (mặt cầu 1737,4 km, kinh độ 0–360) | https://psdi.astrogeology.usgs.gov/moon/standards/data_standards/ |
| Chuẩn tọa độ LRO (LRO/LGCWG 2008) | https://science.nasa.gov/wp-content/uploads/2024/01/luncoordwhitepaper-10-08.pdf |

## 6. Nguyệt thực (Trái Đất che Mặt Trời khi nhìn từ Mặt Trăng)

| Dữ liệu | Link |
|---|---|
| Nguyệt thực năm 2026 (03/03 toàn phần, 28/08 một phần) | https://eclipse.gsfc.nasa.gov/OH/OH2026.html |
| Danh mục nguyệt thực 2001–2100 | https://eclipse.gsfc.nasa.gov/LEcat5/LE2001-2100.html |

## 7. Dữ liệu hình ảnh, mô hình 3D (minh họa, không dùng làm số đo)

| Dữ liệu | Link |
|---|---|
| NASA SVS 4720, CGI Moon Kit (texture màu, bản đồ độ cao) | https://svs.gsfc.nasa.gov/4720/ |
| NASA SVS 5587, pha và libration Mặt Trăng theo giờ, năm 2026 (nhìn từ Trái Đất) | https://svs.gsfc.nasa.gov/5587/ |
| NASA SVS 5228, chiếu sáng cực Nam cùng Mặt Trời và Trái Đất | https://svs.gsfc.nasa.gov/5228/ |
