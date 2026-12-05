// Kho ảnh nạp sẵn — lấy từ 3 web lưu trữ ảnh ở mục 6 của tham-khao/NGUON-THAM-KHAO.md
// Tọa độ, trường nhìn (FoV) và hướng chép từ trang ảnh gốc (truy cập 05/12/2026).
// rot: góc xoay của hướng Bắc, độ, dương = ngược chiều kim đồng hồ (CCW). Dùng gần đúng khi chồng ảnh.
// Ảnh NASA Image and Video Library không có tọa độ → chỉ có "ten" để Aladin tự tra (Sesame).

window.KHO_ANH = [
  // ---------- AstroPix (IPAC/Caltech) ----------
  { nguon: "astropix", id: "noirlab2629b", tieuDe: "Betta Fish Nebula (cận cảnh, DECam)",
    ten: "SNR G295.5+09.7", ra: "12 07 54.0", dec: "-51 52 18.1", fov: [40.6, 22.9], rot: 179.8,
    huong: "Bắc xoay 179,8° CCW", kinh: "DECam / Blanco 4 m (NOIRLab)", chomSao: "Centaurus",
    anh: "https://www.astropix.org/archive/noirlab/noirlab2629b/noirlab_noirlab2629b_500.jpg",
    trang: "https://www.astropix.org/image/noirlab/noirlab2629b" },
  { nguon: "astropix", id: "noao1309a", tieuDe: "M51, Whirlpool Galaxy",
    ten: "M51", ra: "13 29 53.3", dec: "+47 24 08.1", fov: [33.3, 31.0], rot: -0.4,
    huong: "Bắc xoay 0,4° CW", kinh: "NOIRLab", chomSao: "Canes Venatici",
    anh: "https://www.astropix.org/archive/noirlab/noao1309a/noirlab_noao1309a_500.jpg",
    trang: "https://www.astropix.org/image/noirlab/noao1309a" },
  { nguon: "astropix", id: "sig05-004a", tieuDe: "Crab Nebula — hồng ngoại (Spitzer IRAC/MIPS)",
    ten: "M1", ra: "05 34 23.8", dec: "+22 03 55.0", fov: [8.8, 8.8], rot: 1.3,
    huong: "Bắc xoay 1,3° CCW", kinh: "Spitzer", chomSao: "Taurus",
    anh: "https://www.astropix.org/archive/spitzer/sig05-004a/spitzer_sig05-004a_500.jpg",
    trang: "https://www.astropix.org/image/spitzer/sig05-004a" },
  { nguon: "astropix", id: "chandra-800", tieuDe: "Crab Nebula — X-quang (Chandra)",
    ten: "M1", ra: "05 34 32.0", dec: "+22 00 51.8", fov: [5.4, 3.5], rot: 6.0,
    huong: "Bắc xoay 6,0° CCW", kinh: "Chandra", chomSao: "Taurus",
    anh: "https://www.astropix.org/archive/chandra/800/chandra_800_500.jpg",
    trang: "https://www.astropix.org/image/chandra/800" },

  // ---------- ESA/Hubble ----------
  { nguon: "esahubble", id: "heic0506a", tieuDe: "Whirlpool Galaxy (M51) và thiên hà đồng hành",
    ten: "M51", ra: "13 29 52.34", dec: "+47 12 47.43", fov: [9.56, 6.64], rot: -91.9,
    huong: "Bắc lệch 91,9° sang phải", kinh: "Hubble", chomSao: "Canes Venatici",
    anh: "https://cdn.esahubble.org/archives/images/thumb700x/heic0506a.jpg",
    trang: "https://esahubble.org/images/heic0506a/" },
  { nguon: "esahubble", id: "heic1501a", tieuDe: "Pillars of Creation (ảnh khả kiến 2014)",
    ten: "M16", ra: "18 18 52.72", dec: "-13 50 21.97", fov: [4.53, 4.72], rot: 35.0,
    huong: "Bắc lệch 35,0° sang trái", kinh: "Hubble", chomSao: "Serpens Cauda",
    anh: "https://cdn.esahubble.org/archives/images/thumb700x/heic1501a.jpg",
    trang: "https://esahubble.org/images/heic1501a/" },
  { nguon: "esahubble", id: "heic0601a", tieuDe: "Tinh vân Orion — ảnh sắc nét nhất của Hubble",
    ten: "M42", ra: "05 35 09.73", dec: "-05 24 50.32", fov: [30.03, 30.03], rot: 0,
    huong: "Bắc hướng lên", kinh: "Hubble", chomSao: "Orion",
    anh: "https://cdn.esahubble.org/archives/images/thumb700x/heic0601a.jpg",
    trang: "https://esahubble.org/images/heic0601a/" },
  { nguon: "esahubble", id: "heic1502a", tieuDe: "Thiên hà Andromeda — ảnh sắc nét nhất (PHAT)",
    ten: "M31", ra: "00 44 36.99", dec: "+41 35 33.81", fov: [57.98, 18.54], rot: -123.5,
    huong: "Bắc lệch 123,5° sang phải", kinh: "Hubble", chomSao: "Andromeda",
    anh: "https://cdn.esahubble.org/archives/images/thumb700x/heic1502a.jpg",
    trang: "https://esahubble.org/images/heic1502a/" },

  // ---------- NASA Image and Video Library ----------
  { nguon: "nasa", id: "carina_nebula", tieuDe: "\"Cosmic Cliffs\" trong tinh vân Carina (Webb NIRCam)",
    ten: "NGC 3324", fov: [12, 7], kinh: "James Webb", chomSao: "Carina",
    anh: "https://images-assets.nasa.gov/image/carina_nebula/carina_nebula~thumb.jpg",
    trang: "https://images.nasa.gov/details/carina_nebula" },
  { nguon: "nasa", id: "PIA03606", tieuDe: "Most Detailed Image of the Crab Nebula",
    ten: "M1", fov: [8, 8], kinh: "Hubble", chomSao: "Taurus",
    anh: "https://images-assets.nasa.gov/image/PIA03606/PIA03606~thumb.jpg",
    trang: "https://images.nasa.gov/details/PIA03606" },
  { nguon: "nasa", id: "PIA17563", tieuDe: "Crab Nebula, as Seen by Herschel and Hubble",
    ten: "M1", fov: [8, 8], kinh: "Herschel + Hubble", chomSao: "Taurus",
    anh: "https://images-assets.nasa.gov/image/PIA17563/PIA17563~thumb.jpg",
    trang: "https://images.nasa.gov/details/PIA17563" },
  { nguon: "nasa", id: "PIA25433", tieuDe: "The Eagle Nebula Observed by WISE",
    ten: "M16", fov: [60, 60], kinh: "WISE", chomSao: "Serpens Cauda",
    anh: "https://images-assets.nasa.gov/image/PIA25433/PIA25433~thumb.jpg",
    trang: "https://images.nasa.gov/details/PIA25433" }
];

// Tên thông dụng → tên Aladin tra được (dùng khi tiêu đề/từ khóa NASA chỉ có tên tiếng Anh)
window.TEN_THONG_DUNG = {
  "crab nebula": "M1", "eagle nebula": "M16", "pillars of creation": "M16",
  "carina nebula": "NGC 3372", "cosmic cliffs": "NGC 3324", "orion nebula": "M42",
  "andromeda": "M31", "whirlpool": "M51", "pinwheel galaxy": "M101", "sombrero": "M104",
  "ring nebula": "M57", "helix nebula": "NGC 7293", "lagoon nebula": "M8",
  "trifid nebula": "M20", "horsehead": "Barnard 33", "tarantula nebula": "NGC 2070",
  "large magellanic cloud": "LMC", "small magellanic cloud": "SMC", "cassiopeia a": "Cas A",
  "southern ring": "NGC 3132", "stephan's quintet": "Stephan's Quintet", "pleiades": "M45",
  "cartwheel": "Cartwheel Galaxy", "betta fish": "SNR G295.5+09.7", "veil nebula": "NGC 6960"
};
