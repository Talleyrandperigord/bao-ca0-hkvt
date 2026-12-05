// Embiggen Your Eyes — web xem một vùng trời qua nhiều bước sóng (Aladin Lite v3)
{
  // ---------- Các lớp ảnh bầu trời theo dải sóng (HiPS) ----------
  const BANDS = [
    { nhom: "X-quang", c: "--x", ds: [
      ["XMM-Newton EPIC (màu)", "https://skies.esac.esa.int/XMM-Newton/EPIC-RGB/"],
      ["ROSAT RASS (toàn trời)", "CDS/P/RASS"],
      ["Chandra (màu)", "cxc.harvard.edu/P/cda/hips/allsky/rgb"] ] },
    { nhom: "Tử ngoại", c: "--uv", ds: [
      ["GALEX NUV", "CDS/P/GALEXGR6_7/NUV"],
      ["GALEX FUV", "CDS/P/GALEXGR6_7/FUV"] ] },
    { nhom: "Khả kiến", c: "--vis", ds: [
      ["DSS2 màu", "CDS/P/DSS2/color"],
      ["PanSTARRS DR1 màu", "CDS/P/PanSTARRS/DR1/color-z-zg-g"],
      ["DECaPS DR2 màu", "CDS/P/DECaPS/DR2/color"],
      ["SDSS9 màu", "CDS/P/SDSS9/color"],
      ["Mellinger (toàn trời)", "CDS/P/Mellinger/color"] ] },
    { nhom: "H-alpha", c: "--ha", ds: [["VTSS H-alpha", "CDS/P/VTSS/Ha"]] },
    { nhom: "Hồng ngoại", c: "--ir", ds: [
      ["2MASS (gần)", "CDS/P/2MASS/color"],
      ["AllWISE (giữa)", "CDS/P/allWISE/color"],
      ["Spitzer IRAC", "CDS/P/SPITZER/color"],
      ["IRIS (xa)", "CDS/P/IRIS/color"] ] },
    { nhom: "Vô tuyến", c: "--radio", ds: [["NVSS 1,4 GHz", "CDS/P/NVSS"]] },
    { nhom: "Tia gamma", c: "--gamma", ds: [["Fermi (màu)", "CDS/P/Fermi/color"]] }
  ];
  const ALL = BANDS.flatMap(b => b.ds.map(([ten, id]) => ({ ten, id, nhom: b.nhom, c: b.c })));
  const NGUON = { astropix: "AstroPix", esahubble: "ESA/Hubble", nasa: "NASA Images" };

  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  let aladin = null, markCat = null, curSurvey = "CDS/P/DSS2/color";

  const toast = (msg, ms = 3500) => {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("show"), ms);
  };
  const copy = async text => {
    try { await navigator.clipboard.writeText(text); toast("Đã sao chép."); }
    catch { const a = document.createElement("textarea"); a.value = text; document.body.append(a); a.select();
      try { document.execCommand("copy"); toast("Đã sao chép."); } catch { toast("Không sao chép được, hãy chép tay."); } a.remove(); }
  };

  // ---------- Đọc tọa độ: "12 07 54.0 -51 52 18.1", "12h07m54s -51d52m18s", "181.975 -51.87" ----------
  function parseCoo(s) {
    const t = s.trim().replace(/[hdmsº°′″'":]/gi, " ").replace(/\s+/g, " ").trim();
    const n = t.split(" ");
    if (!n.every(x => /^[+-]?\d+(\.\d+)?$/.test(x))) return null;
    if (n.length === 2) { const ra = +n[0], dec = +n[1]; return ra >= 0 && ra < 360 && Math.abs(dec) <= 90 ? { ra, dec } : null; }
    if (n.length === 6) {
      const ra = 15 * (+n[0] + n[1] / 60 + n[2] / 3600);
      const sg = n[3].startsWith("-") ? -1 : 1;
      const dec = sg * (Math.abs(+n[3]) + n[4] / 60 + n[5] / 3600);
      return ra < 360 && Math.abs(dec) <= 90 ? { ra, dec } : null;
    }
    return null;
  }
  const fmtRA = d => { const h = d / 15, hh = Math.floor(h), m = (h - hh) * 60, mm = Math.floor(m), ss = ((m - mm) * 60).toFixed(1);
    return `${String(hh).padStart(2, "0")}h ${String(mm).padStart(2, "0")}m ${ss.padStart(4, "0")}s`; };
  const fmtDec = d => { const sg = d < 0 ? "−" : "+", a = Math.abs(d), dd = Math.floor(a), m = (a - dd) * 60, mm = Math.floor(m), ss = ((m - mm) * 60).toFixed(0);
    return `${sg}${String(dd).padStart(2, "0")}° ${String(mm).padStart(2, "0")}′ ${String(ss).padStart(2, "0")}″`; };
  const fmtFov = d => d >= 1 ? `${d.toFixed(2)}°` : `${(d * 60).toFixed(1)}′`;

  // Bay tới tên hoặc tọa độ; fovDeg tùy chọn
  function goTo(q, fovDeg) {
    if (!aladin) return toast("Aladin chưa tải xong.");
    const c = parseCoo(q);
    if (c) { aladin.gotoRaDec(c.ra, c.dec); if (fovDeg) aladin.setFoV(fovDeg); return toast(`Tới ${fmtRA(c.ra)} ${fmtDec(c.dec)}`); }
    const alias = window.TEN_THONG_DUNG[q.trim().toLowerCase()];
    const name = alias || q.trim();
    aladin.gotoObject(name, {
      success: () => { if (fovDeg) aladin.setFoV(fovDeg); toast(`Tới ${name}`); },
      error: () => toast(`Aladin không tìm thấy "${name}". Thử tên khác hoặc nhập tọa độ.`)
    });
  }

  // ---------- Dải sóng ----------
  function setBase(id) {
    try { aladin.setImageSurvey(id); curSurvey = id; }
    catch { return toast("Không mở được lớp này."); }
    document.querySelectorAll(".band").forEach(b => b.classList.toggle("on", b.dataset.id === id));
    const s = ALL.find(x => x.id === id);
    if (s) toast(`${s.nhom}: ${s.ten}. Màn hình đen = vùng này chưa được chụp ở dải đó.`, 4000);
  }
  $("#bands").innerHTML = ALL.map(s =>
    `<button class="band${s.id === curSurvey ? " on" : ""}" style="--c:var(${s.c})" data-id="${esc(s.id)}"><b>${esc(s.ten)}</b>${esc(s.nhom)}</button>`).join("");
  $("#bands").addEventListener("click", e => { const b = e.target.closest(".band"); if (b && aladin) setBase(b.dataset.id); });

  $("#cmp").insertAdjacentHTML("beforeend", BANDS.map(b =>
    `<optgroup label="${esc(b.nhom)}">${b.ds.map(([t, id]) => `<option value="${esc(id)}">${esc(t)}</option>`).join("")}</optgroup>`).join(""));
  $("#cmp").addEventListener("change", e => {
    if (!aladin) return;
    const id = e.target.value;
    try {
      if (!id) { aladin.removeImageLayer("so-sanh"); $("#op").disabled = true; return; }
      aladin.setOverlayImageLayer(id, "so-sanh");
      $("#op").disabled = false; setOpacity();
    } catch { toast("Không mở được lớp so sánh."); }
  });
  function setOpacity() {
    const v = +$("#op").value; $("#opv").textContent = v + "%";
    try { aladin.getOverlayImageLayer("so-sanh")?.setOpacity(v / 100); } catch {}
  }
  $("#op").addEventListener("input", setOpacity);

  // ---------- Kho ảnh ----------
  let filter = "all";
  function card(it) {
    const coo = it.ra ? `${it.ra} ${it.dec}` : `Tên cho Aladin: ${it.ten}`;
    return `<div class="card" data-id="${esc(it.id)}">
      <img src="${esc(it.anh)}" alt="" loading="lazy" referrerpolicy="no-referrer">
      <div><h3>${esc(it.tieuDe)}</h3>
        <p><span class="tag">${esc(NGUON[it.nguon])}</span>${esc(it.kinh || "")} · ${esc(it.chomSao || "")}</p>
        <p class="mono">${esc(coo)}</p>
        ${it.fov ? `<p>FoV ${esc(it.fov[0])}′ × ${esc(it.fov[1])}′${it.huong ? " · " + esc(it.huong) : ""}</p>` : ""}
        <div class="acts">
          <button data-act="go">Bay tới</button>
          ${it.ra ? `<button data-act="overlay">Chồng ảnh</button>` : ""}
          <a href="${esc(it.trang)}" target="_blank" rel="noopener">Trang gốc</a>
        </div></div></div>`;
  }
  function renderKho() {
    const items = window.KHO_ANH.filter(x => filter === "all" || x.nguon === filter);
    $("#list").innerHTML = items.map(card).join("") || `<p class="note">Không có ảnh.</p>`;
  }
  $("#srcChips").addEventListener("click", e => {
    const c = e.target.closest(".chip"); if (!c) return;
    filter = c.dataset.src; document.querySelectorAll(".chip").forEach(x => x.classList.toggle("on", x === c)); renderKho();
  });
  $("#list").addEventListener("click", e => {
    const b = e.target.closest("button[data-act]"); if (!b) return;
    const it = window.KHO_ANH.find(x => x.id === b.closest(".card").dataset.id);
    const fov = it.fov ? Math.max(...it.fov) / 60 * 1.4 : undefined;
    if (b.dataset.act === "go") goTo(it.ra ? `${it.ra} ${it.dec}` : it.ten, fov);
    else overlayRemote(it);
  });

  // ---------- Chồng ảnh lên bầu trời (WCS dựng từ tọa độ, FoV, góc xoay) ----------
  function wcsFrom(raDeg, decDeg, wPx, hPx, sx, sy, rot, crpix) {
    return { NAXIS: 2, NAXIS1: wPx, NAXIS2: hPx, CTYPE1: "RA---TAN", CTYPE2: "DEC--TAN",
      CRVAL1: raDeg, CRVAL2: decDeg, CRPIX1: crpix ? crpix[0] : wPx / 2 + 0.5, CRPIX2: crpix ? crpix[1] : hPx / 2 + 0.5,
      CDELT1: sx, CDELT2: sy, CROTA2: rot || 0, RADESYS: "ICRS", EQUINOX: 2000 };
  }
  function addImageLayer(url, opts, label) {
    try {
      try { aladin.removeImageLayer("anh"); } catch {}
      const img = A.image(url, { name: label, ...opts,
        successCallback: () => toast(`Đã chồng "${label}". Kéo thanh "So sánh" để đổi lớp nền phía dưới.`),
        errorCallback: () => toast("Không chồng được ảnh (máy chủ ảnh có thể chặn truy cập chéo). Vẫn có thể bấm Bay tới.", 5000) });
      aladin.setOverlayImageLayer(img, "anh");
    } catch (err) { toast("Trình duyệt hoặc Aladin không hỗ trợ chồng ảnh này: " + err.message, 5000); }
  }
  function overlayRemote(it) {
    const c = parseCoo(`${it.ra} ${it.dec}`); if (!c) return;
    const probe = new Image(); probe.crossOrigin = "anonymous";
    probe.onload = () => {
      const sx = it.fov[0] / 60 / probe.naturalWidth;
      addImageLayer(it.anh, { imgFormat: "jpeg", wcs: wcsFrom(c.ra, c.dec, probe.naturalWidth, probe.naturalHeight, -sx, sx, it.rot) }, it.tieuDe);
      aladin.gotoRaDec(c.ra, c.dec); aladin.setFoV(Math.max(...it.fov) / 60 * 1.4);
    };
    probe.onerror = () => toast("Máy chủ ảnh không cho chồng trực tiếp. Hãy tải ảnh gốc về rồi dùng thẻ \"Tải ảnh lên\".", 5000);
    probe.src = it.anh;
  }

  // ---------- Tra NASA Image and Video Library ----------
  const CAT = /\b(?:Messier\s?\d{1,3}|M\s?\d{1,3}|NGC\s?\d{1,4}[A-Z]?|IC\s?\d{1,4}|Sh\s?2-\d+|Abell\s?\d+|Arp\s?\d+|UGC\s?\d+|Barnard\s?\d+|SNR\s?G\d+\.\d[+-]\d+\.\d|Cas(?:siopeia)?\s?A)\b/i;
  function findName(d) {
    const text = [d.title, ...(d.keywords || []), d.description || ""].join(" | ");
    const m = text.match(CAT); if (m) return m[0].replace(/^Messier\s?/i, "M");
    const low = text.toLowerCase();
    for (const k of Object.keys(window.TEN_THONG_DUNG)) if (low.includes(k)) return window.TEN_THONG_DUNG[k];
    return null;
  }
  async function nasaSearch(q) {
    const out = $("#nasaOut"); out.innerHTML = `<p class="note">Đang tra…</p>`;
    const api = p => fetch("https://images-api.nasa.gov/search?media_type=image&" + p).then(r => r.json());
    try {
      let items = [];
      if (/^[\w.-]+$/.test(q)) items = (await api("nasa_id=" + encodeURIComponent(q))).collection.items;
      if (!items.length) items = (await api("q=" + encodeURIComponent(q))).collection.items;
      items = items.slice(0, 15);
      if (!items.length) { out.innerHTML = `<p class="note">Không có kết quả cho "${esc(q)}".</p>`; return; }
      out.innerHTML = items.map(it => {
        const d = it.data[0], name = findName(d);
        const th = (it.links || []).find(l => l.rel === "preview")?.href || "";
        return `<div class="card" data-name="${esc(name || "")}">
          <img src="${esc(th)}" alt="" loading="lazy">
          <div><h3>${esc(d.title)}</h3>
            <p><span class="tag">NASA</span><span class="mono">${esc(d.nasa_id)}</span> · ${esc(d.center || "")}</p>
            <p>${name ? `Tên cho Aladin: <b>${esc(name)}</b>` : `Không ghi tên thiên thể → thử <a href="https://nova.astrometry.net/upload" target="_blank" rel="noopener">Astrometry.net</a>`}</p>
            <div class="acts">${name ? `<button data-act="go">Bay tới</button>` : ""}
              <a href="https://images.nasa.gov/details/${encodeURIComponent(d.nasa_id)}" target="_blank" rel="noopener">Trang gốc</a></div>
          </div></div>`;
      }).join("");
    } catch { out.innerHTML = `<p class="note">Không gọi được API NASA (mất mạng hoặc API bận). Thử lại sau.</p>`; }
  }
  $("#fNasa").addEventListener("submit", e => { e.preventDefault(); const q = $("#qNasa").value.trim(); if (q) nasaSearch(q); });
  $("#nasaOut").addEventListener("click", e => {
    const b = e.target.closest("button[data-act=go]"); if (b) goTo(b.closest(".card").dataset.name);
  });

  // ---------- Tải ảnh lên: đọc AVM (XMP) hoặc FITS ----------
  function readAVM(buf) {
    const txt = new TextDecoder("utf-8", { fatal: false }).decode(buf);
    const i = txt.indexOf("<x:xmpmeta"), j = txt.indexOf("</x:xmpmeta>");
    if (i < 0 || j < 0) return null;
    const doc = new DOMParser().parseFromString(txt.slice(i, j + 12), "application/xml");
    const get = key => {
      const el = [...doc.getElementsByTagName("*")].find(e => e.localName === key);
      if (el) { const li = [...el.getElementsByTagName("*")].filter(e => e.localName === "li").map(e => e.textContent.trim());
        return li.length ? li : [el.textContent.trim()]; }
      for (const e of doc.getElementsByTagName("*")) for (const a of e.attributes) if (a.localName === key) return [a.value];
      return null;
    };
    const num = k => (get(k) || []).map(Number).filter(v => !isNaN(v));
    const ref = num("Spatial.ReferenceValue");
    if (ref.length < 2) return { coAVM: false, ten: (get("Subject.Name") || [])[0], tieuDe: (get("title") || [])[0] };
    return { coAVM: true, ra: ref[0], dec: ref[1], dim: num("Spatial.ReferenceDimension"), pix: num("Spatial.ReferencePixel"),
      scale: num("Spatial.Scale"), rot: num("Spatial.Rotation")[0] || 0, frame: (get("Spatial.CoordinateFrame") || ["ICRS"])[0],
      ten: (get("Subject.Name") || []).join(", "), tieuDe: (get("title") || [])[0] };
  }
  async function handleFile(f) {
    const out = $("#upOut"); out.innerHTML = `<p class="note">Đang đọc ${esc(f.name)}…</p>`;
    const url = URL.createObjectURL(f);
    if (/\.fits?$/i.test(f.name)) {
      out.innerHTML = `<p>File FITS: Aladin đọc WCS trong file và tự đặt ảnh đúng chỗ.</p>`;
      addImageLayer(url, { imgFormat: "fits" }, f.name);
      return;
    }
    const avm = readAVM(await f.arrayBuffer());
    if (!avm || !avm.coAVM) {
      const hint = avm?.ten ? `Có tên trong metadata: <b>${esc(avm.ten)}</b>. <button class="ghost" data-go="${esc(avm.ten)}">Bay tới tên này</button>` : "";
      out.innerHTML = `<p>Ảnh <b>không có tọa độ AVM</b> (có thể đã bị nén lại hoặc chụp màn hình).</p><p>${hint}</p>
        <p class="note">Cách khác: tìm ngược ảnh bằng Google Lens để ra tên, hoặc giải vị trí bằng <a href="https://nova.astrometry.net/upload" target="_blank" rel="noopener">Astrometry.net</a>.</p>`;
      return;
    }
    const w = avm.dim[0], h = avm.dim[1];
    const fovDeg = avm.scale.length && w ? Math.abs(avm.scale[0]) * Math.max(w, h) : 0.5;
    out.innerHTML = `<dl class="kv">
      <dt>Tiêu đề</dt><dd>${esc(avm.tieuDe || f.name)}</dd><dt>Thiên thể</dt><dd>${esc(avm.ten || "—")}</dd>
      <dt>RA</dt><dd>${esc(fmtRA(avm.ra))} (${avm.ra.toFixed(4)}°)</dd><dt>Dec</dt><dd>${esc(fmtDec(avm.dec))} (${avm.dec.toFixed(4)}°)</dd>
      <dt>FoV</dt><dd>${esc(fmtFov(fovDeg))}</dd><dt>Góc xoay</dt><dd>${avm.rot.toFixed(1)}°</dd></dl>
      <p class="note">Nhập vào Aladin: <code>${esc(fmtRA(avm.ra).replace(/[hms]/g, ""))} ${esc(fmtDec(avm.dec).replace(/[°′″]/g, "").replace("−", "-"))}</code></p>`;
    aladin.gotoRaDec(avm.ra, avm.dec); aladin.setFoV(fovDeg * 1.3);
    if (w && h && avm.scale.length >= 2) {
      const fmt = /png$/i.test(f.type) ? "png" : "jpeg";
      addImageLayer(url, { imgFormat: fmt, wcs: wcsFrom(avm.ra, avm.dec, w, h, avm.scale[0], avm.scale[1], avm.rot, avm.pix.length === 2 ? avm.pix : null) }, avm.tieuDe || f.name);
    }
  }
  $("#file").addEventListener("change", e => { const f = e.target.files[0]; if (f && aladin) handleFile(f); });
  const drop = $("#drop");
  ["dragover", "dragenter"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add("over"); }));
  ["dragleave", "drop"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove("over"); }));
  drop.addEventListener("drop", e => { const f = e.dataTransfer.files[0]; if (f && aladin) handleFile(f); });
  $("#upOut").addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (b) goTo(b.dataset.go); });

  // ---------- Đánh dấu "Có gì lạ ở đây?" ----------
  const KEY = "eye-marks";
  const loadMarks = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const saveMarks = m => { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch {} };
  function renderMarks() {
    const m = loadMarks();
    $("#marks").innerHTML = m.length ? m.map((x, i) => `<div class="card" style="grid-template-columns:1fr">
      <div><h3>${esc(x.note)}</h3><p class="mono">${esc(fmtRA(x.ra))} ${esc(fmtDec(x.dec))} · ${esc(x.survey)}</p>
      <div class="acts"><button data-i="${i}" data-act="go">Bay tới</button><button data-i="${i}" data-act="del">Xóa</button></div></div></div>`).join("")
      : `<p class="note">Chưa có dấu nào.</p>`;
    if (markCat) { markCat.clear(); markCat.addSources(m.map(x => A.marker(x.ra, x.dec, { popupTitle: x.note, popupDesc: x.survey }))); }
  }
  $("#fMark").addEventListener("submit", e => {
    e.preventDefault(); if (!aladin) return;
    const note = $("#qMark").value.trim() || "Điểm lạ"; const [ra, dec] = aladin.getRaDec();
    const s = ALL.find(x => x.id === curSurvey);
    const m = loadMarks(); m.unshift({ note, ra, dec, survey: s ? s.ten : curSurvey, t: new Date().toLocaleString("vi-VN") });
    saveMarks(m); $("#qMark").value = ""; renderMarks(); toast("Đã đánh dấu.");
  });
  $("#marks").addEventListener("click", e => {
    const b = e.target.closest("button[data-act]"); if (!b) return;
    const m = loadMarks(), x = m[+b.dataset.i];
    if (b.dataset.act === "go") { aladin.gotoRaDec(x.ra, x.dec); }
    else { m.splice(+b.dataset.i, 1); saveMarks(m); renderMarks(); }
  });
  $("#copyMarks").addEventListener("click", () => copy("ghi_chu,ra_deg,dec_deg,lop_anh,thoi_gian\n" +
    loadMarks().map(x => [x.note, x.ra.toFixed(5), x.dec.toFixed(5), x.survey, x.t].map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n")));

  // ---------- Thẻ, ô tìm, vị trí, chia sẻ ----------
  document.querySelector(".tabs").addEventListener("click", e => {
    const t = e.target.closest(".tab"); if (!t) return;
    document.querySelectorAll(".tab").forEach(x => x.classList.toggle("on", x === t));
    document.querySelectorAll(".pane").forEach(p => p.classList.toggle("on", p.id === "pane-" + t.dataset.tab));
  });
  $("#fGoto").addEventListener("submit", e => { e.preventDefault(); const q = $("#qGoto").value.trim(); if (q) goTo(q); });
  function showPos() {
    if (!aladin) return;
    const [ra, dec] = aladin.getRaDec(), fov = aladin.getFov()[0];
    $("#pos").textContent = `RA ${fmtRA(ra)} · Dec ${fmtDec(dec)} · FoV ${fmtFov(fov)}`;
  }
  $("#share").addEventListener("click", () => {
    const [ra, dec] = aladin.getRaDec(), fov = aladin.getFov()[0];
    const u = new URL(location.href.split("?")[0]);
    u.searchParams.set("ra", ra.toFixed(5)); u.searchParams.set("dec", dec.toFixed(5));
    u.searchParams.set("fov", fov.toFixed(4)); u.searchParams.set("s", curSurvey);
    copy(u.toString());
  });

  renderKho(); renderMarks();

  // ---------- Khởi động Aladin ----------
  if (typeof A === "undefined") {
    $("#aladin").innerHTML = `<p class="loading">Không tải được Aladin Lite. Kiểm tra mạng rồi tải lại trang.</p>`;
  } else {
    A.init.then(() => {
      $("#aladin").innerHTML = "";
      const p = new URLSearchParams(location.search);
      const hasPos = p.has("ra") && p.has("dec");
      curSurvey = p.get("s") || curSurvey;
      aladin = A.aladin("#aladin", {
        survey: curSurvey, fov: hasPos ? +p.get("fov") || 1 : 0.4,
        target: hasPos ? `${p.get("ra")} ${p.get("dec")}` : "M1",
        cooFrame: "ICRS", projection: "SIN", showReticle: true,
        showLayersControl: true, showGotoControl: true, showZoomControl: true, showFullscreenControl: true,
        showSimbadPointerControl: true, showCooGridControl: true, showShareControl: true, showFrame: true,
        showCooLocation: true, showProjectionControl: true, showSettingsControl: true
      });
      markCat = A.catalog({ name: "Đánh dấu", sourceSize: 18, color: "#ffb547" });
      aladin.addCatalog(markCat); renderMarks();
      aladin.on("positionChanged", showPos); aladin.on("zoomChanged", showPos);
      setTimeout(showPos, 800);
      document.querySelectorAll(".band").forEach(b => b.classList.toggle("on", b.dataset.id === curSurvey));
    });
  }
}
