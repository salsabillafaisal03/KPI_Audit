(() => {
  const YEAR = new Date().getFullYear();
  const USERS = {
    JPM1001: { id: "JPM1001", name: "Ahmad Firdaus bin Yusof", role: "ADMIN", position: "Pegawai Teknologi Maklumat" },
    JPM2001: { id: "JPM2001", name: "Nur Aisyah binti Rahman", role: "MANAGER", position: "Pegawai Tadbir dan Diplomatik" },
    JPM3001: { id: "JPM3001", name: "Daniel Lee Wei Ming", role: "STAFF", position: "Penolong Pegawai Tadbir" },
    "firdaus@jpm.gov.my": { id: "JPM1001", name: "Ahmad Firdaus bin Yusof", role: "ADMIN", position: "Pegawai Teknologi Maklumat" },
    "aisyah@jpm.gov.my": { id: "JPM2001", name: "Nur Aisyah binti Rahman", role: "MANAGER", position: "Pegawai Tadbir dan Diplomatik" },
    "daniel@jpm.gov.my": { id: "JPM3001", name: "Daniel Lee Wei Ming", role: "STAFF", position: "Penolong Pegawai Tadbir" },
  };
  const PASS = "DemoJPM2026";
  const CATS = [
    { slug: "eksa", name: "EKSA", desc: "Ekosistem Kondusif Sektor Awam", icon: "leaf", module: "kategori", theme: ["#D1FAE5", "#A7F3D0", "#047857", "#10B981"], href: "kategori.html?slug=eksa", subs: [["garis-panduan", "Garis Panduan"], ["audit-eksa", "Audit EKSA"], ["laporan-zon", "Laporan Zon"]] },
    { slug: "abms", name: "ABMS", desc: "Anti-Bribery Management System", icon: "scale", module: "kategori", theme: ["#FFEDD5", "#FED7AA", "#C2410C", "#F97316"], href: "kategori.html?slug=abms", subs: [["polisi-abms", "Polisi ABMS"], ["penilaian-risiko-rasuah", "Penilaian Risiko Rasuah"], ["latihan-kesedaran", "Latihan Kesedaran"]] },
    { slug: "sirim", name: "SIRIM", desc: "Maklumat dan dokumen berkaitan SIRIM", icon: "badge", module: "kategori", theme: ["#DBEAFE", "#BFDBFE", "#1D4ED8", "#3B82F6"], href: "kategori.html?slug=sirim", subs: [["pensijilan", "Pensijilan"], ["standard", "Standard"], ["laporan-sirim", "Laporan SIRIM"]] },
    { slug: "qms", name: "QMS", desc: "Quality Management System", icon: "gauge", module: "kategori", theme: ["#EDE9FE", "#DDD6FE", "#6D28D9", "#8B5CF6"], href: "kategori.html?slug=qms", subs: [["manual-kualiti", "Manual Kualiti"], ["prosedur-kualiti", "Prosedur Kualiti"], ["objektif-kualiti", "Objektif Kualiti"]] },
    { slug: "isms", name: "ISMS", desc: "Information Security Management System", icon: "lock", module: "kategori", theme: ["#E0F2FE", "#BAE6FD", "#0369A1", "#0EA5E9"], href: "kategori.html?slug=isms", subs: [["skop-isms", "Skop ISMS"], ["penilaian-risiko", "Penilaian Risiko"], ["statement-of-applicability", "Statement of Applicability"]] },
    { slug: "prestasi-jabatan", name: "Prestasi Jabatan", desc: "Pemantauan dan pencapaian prestasi jabatan", icon: "chart", module: "prestasi", theme: ["#FEF3C7", "#FDE68A", "#B45309", "#F59E0B"], href: "prestasi.html", subs: [["kpi", "Prestasi KPI JPM"], ["piagam-pelanggan", "Piagam Pelanggan"], ["bajet", "Bajet"], ["kemajuan-projek", "Kemajuan Projek"], ["pelan-strategik", "Pelan Strategik"]] },
    { slug: "audit", name: "Audit", desc: "Pusat rujukan audit", icon: "clipboard", module: "audit", theme: ["#FCE7F3", "#FBCFE8", "#BE185D", "#EC4899"], href: "audit.html", subs: [["audit-dalaman", "Audit Dalaman"], ["audit-luaran", "Audit Luaran"], ["laporan-audit", "Laporan Audit"], ["jadual-audit", "Jadual Audit"], ["penemuan-audit", "Penemuan Audit"], ["tindakan-pembetulan", "Tindakan Pembetulan"], ["senarai-semak-audit", "Senarai Semak Audit"], ["dokumen-sokongan", "Dokumen Sokongan"]] },
    { slug: "mksp", name: "MKSP", desc: "Minit, agenda, keputusan dan tindakan susulan mesyuarat", icon: "calendar", module: "mksp", theme: ["#CCFBF1", "#99F6E4", "#0F766E", "#14B8A6"], href: "mksp.html", subs: [["minit-mesyuarat", "Minit Mesyuarat"], ["agenda-mesyuarat", "Agenda Mesyuarat"], ["kertas-pembentangan", "Kertas Pembentangan"], ["laporan-audit-berkaitan", "Laporan Audit Berkaitan"], ["keputusan-mesyuarat", "Keputusan Mesyuarat"], ["status-tindakan-susulan", "Status Tindakan Susulan"], ["dokumen-sokongan", "Dokumen Sokongan"]] },
    { slug: "polisi-ict", name: "Polisi dan Dasar ICT", desc: "Polisi, dasar, prosedur dan garis panduan ICT", icon: "shield", module: "ict", theme: ["#E0F2FE", "#BAE6FD", "#0369A1", "#0EA5E9"], href: "polisi-ict.html", subs: [["polisi-keselamatan-siber", "Polisi Keselamatan Siber"], ["dasar-ict", "Dasar ICT"], ["garis-panduan-penggunaan-ict", "Garis Panduan Penggunaan ICT"], ["sop-ict", "SOP ICT"], ["pekeliling-ict", "Pekeliling ICT"], ["tatacara-penggunaan-aset-ict", "Tatacara Penggunaan Aset ICT"], ["dokumen-keselamatan-maklumat", "Dokumen Keselamatan Maklumat"]] },
  ];
  const DOCS = [
    ["d1", "Pelan Tindakan EKSA " + YEAR, "eksa", "Dokumen", "V2.0"],
    ["d2", "Laporan Audit EKSA Suku Kedua " + YEAR, "eksa", "Laporan", "V1.0"],
    ["d3", "Laporan Prestasi Zon EKSA " + YEAR, "eksa", "Laporan", "V1.0"],
    ["d4", "Polisi Anti-Rasuah Jabatan " + YEAR, "abms", "Polisi", "V2.0"],
    ["d5", "Daftar Risiko Rasuah " + YEAR, "abms", "Laporan", "V1.0"],
    ["d6", "Modul Latihan Kesedaran ABMS " + YEAR, "abms", "Pembentangan", "V1.0"],
    ["d7", "Sijil Pensijilan SIRIM " + YEAR, "sirim", "Dokumen", "V2.0"],
    ["d8", "Manual Kualiti ISO 9001 " + YEAR, "qms", "Dokumen", "V2.0"],
    ["d9", "Prosedur Kawalan Dokumen " + YEAR, "qms", "SOP", "V1.0"],
    ["d10", "Skop Pelaksanaan ISMS " + YEAR, "isms", "Dokumen", "V2.0"],
    ["d11", "Pelan Audit Dalaman " + YEAR, "audit", "Dokumen", "V1.0"],
    ["d12", "Laporan Akhir Audit Dalaman " + YEAR, "audit", "Laporan", "V1.0"],
    ["d13", "Minit Mesyuarat MKSP Bil. 1/" + YEAR, "mksp", "Minit Mesyuarat", "V1.0"],
    ["d14", "Polisi Keselamatan Siber", "polisi-ict", "Polisi", "V3.0"],
    ["d15", "Dasar ICT Jabatan", "polisi-ict", "Dasar", "V2.1"],
    ["d16", "Laporan Pencapaian KPI " + YEAR, "prestasi-jabatan", "Laporan", "V1.0"],
  ].map(([id, title, category, type, version]) => ({ id, title, category, type, version, year: YEAR }));
  const POSTS = [
    { title: "Memanfaatkan AI secara beretika dalam penulisan laporan", topic: "Artificial Intelligence (AI)", content: "Alat AI generatif boleh membantu menyusun draf laporan. Pastikan tiada maklumat terperingkat dimasukkan ke dalam perkhidmatan awam." },
    { title: "Cara mengenali e-mel phishing", topic: "Keselamatan Siber", content: "Perhatikan alamat penghantar, pautan yang mencurigakan dan permintaan segera untuk kata laluan." },
    { title: "Pintasan papan kekunci untuk kerja harian", topic: "Tips & Panduan", content: "Windows + V untuk sejarah papan klip, Windows + Shift + S untuk tangkapan skrin." },
  ];
  const KPIS = [
    ["KPI 01", "Latihan", 98], ["KPI 02", "Bajet", 50], ["KPI 03", "Pengurusan Projek", 90], ["KPI 04", "Kepuasan Pelanggan", 100],
    ["KPI 05", "Pengurusan Kualiti", 95], ["KPI 06", "Keselamatan Maklumat", 93], ["KPI 07", "Kecekapan Proses", 91], ["KPI 08", "Integriti Organisasi", 96.5],
  ];
  const ICONS = {
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    clipboard: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
    calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    laptop: '<path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/>',
    kanban: '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    bell: '<path d="M6 16h12l-1.2-2.2A6 6 0 0 1 16 10a4 4 0 1 0-8 0 6 6 0 0 1-.8 3.8z"/><path d="M10 18a2 2 0 0 0 4 0"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.1.8-1.1 1.8"/><circle cx="12" cy="17" r=".6" fill="currentColor"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-3.5-3.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    leaf: '<path d="M5 19c8 0 14-6 14-14-8 0-14 6-14 14z"/><path d="M5 19c3-5 8-8 14-9"/>',
    scale: '<path d="M12 4v16M5 8h14M7 8l-3 6h6zm10 0-3 6h6z"/>',
    badge: '<circle cx="12" cy="10" r="5"/><path d="m9 14-1.5 6L12 18l4.5 2L15 14"/>',
    gauge: '<path d="M5 16a8 8 0 1 1 14 0"/><path d="M12 16l4-5"/>',
    lock: '<rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/>',
    chart: '<path d="M4 19h16M7 16v-5M12 16V8M17 16v-8"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    pause: '<path d="M8 6v12M16 6v12"/>',
    file: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>',
  };
  const icon = (name, cls = "ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.file}</svg>`;
  const catBySlug = (slug) => CATS.find((c) => c.slug === slug);
  const params = new URLSearchParams(location.search);
  const page = document.body.dataset.page || "";
  const user = JSON.parse(sessionStorage.getItem("portal-user") || "null");

  if (page === "login") {
    if (user) location.replace("dashboard.html");
    document.querySelector("[data-login-form]")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = (document.getElementById("identifier")?.value || "").trim();
      const pw = document.getElementById("password")?.value || "";
      const found = USERS[id] || USERS[id.toUpperCase()] || USERS[id.toLowerCase()];
      const error = document.querySelector("[data-login-error]");
      if (!found || pw !== PASS) {
        if (error) {
          error.hidden = false;
          error.textContent = "ID pengguna atau kata laluan tidak tepat. Sila cuba lagi.";
        }
        return;
      }
      sessionStorage.setItem("portal-user", JSON.stringify(found));
      location.href = "dashboard.html";
    });
    return;
  }

  if (page === "forgot") return;
  if (!user) {
    location.replace("index.html");
    return;
  }

  let active = document.body.dataset.active || page;
  if (page === "kategori") active = "kategori-" + (params.get("slug") || "eksa");
  const catsOpen = active.startsWith("kategori") || active.startsWith("prestasi");
  const catLinks = CATS.filter((c) => c.module === "kategori" || c.module === "prestasi").map((c) => {
    const on = active === "kategori-" + c.slug || (c.module === "prestasi" && active.startsWith("prestasi"));
    let html = `<a class="${on ? "active" : ""}" href="${c.href}">${c.name}</a>`;
    if (c.module === "prestasi") {
      html += `<div class="nav-sub nested">${c.subs.map(([slug, name]) => `<a class="${active === "prestasi-" + slug ? "active" : ""}" href="${slug === "kpi" ? "kpi.html" : "prestasi.html?slug=" + slug}">${name}</a>`).join("")}</div>`;
    }
    return html;
  }).join("");

  const content = document.getElementById("page-content");
  const inner = content ? content.innerHTML : "";
  document.body.innerHTML = `
    <div class="app" id="app">
      <aside class="sidebar" id="sidebar">
        <div class="brand">
          <img src="assets/dbkl-logo.png" alt="Logo rasmi Dewan Bandaraya Kuala Lumpur" class="logo">
          <div class="brand-copy"><strong>Portal Rujukan Audit</strong><p class="kicker">Dewan Bandaraya Kuala Lumpur</p></div>
          <button class="icon-btn mobile-only" type="button" data-close-sidebar aria-label="Tutup menu">${icon("close")}</button>
        </div>
        <div class="brand-rule" aria-hidden="true"></div>
        <nav class="nav">
          <p class="nav-label">Menu Utama</p>
          <a class="${active === "dashboard" ? "active" : ""}" href="dashboard.html" data-tip="Dashboard">${icon("home")}<span>Dashboard</span></a>
          <button class="nav-group ${catsOpen ? "active is-open" : ""}" type="button" data-toggle="cats" data-tip="Kategori Maklumat" aria-expanded="${catsOpen ? "true" : "false"}">${icon("folder")}<span>Kategori Maklumat</span>${icon("chevron", "ico nav-caret")}</button>
          <div class="nav-sub" id="cats" ${catsOpen ? "" : "hidden"}>${catLinks}</div>
          <p class="nav-label">Rujukan &amp; Dokumentasi</p>
          <a class="${active === "audit" ? "active" : ""}" href="audit.html" data-tip="Audit">${icon("clipboard")}<span>Audit</span></a>
          <a class="${active === "mksp" ? "active" : ""}" href="mksp.html" data-tip="MKSP">${icon("calendar")}<span>MKSP<small>Mesyuarat Kajian Semula Pengurusan</small></span></a>
          <a class="${active === "ict" ? "active" : ""}" href="polisi-ict.html" data-tip="Polisi dan Dasar ICT">${icon("shield")}<span>Polisi dan Dasar ICT</span></a>
          <a class="${active === "tech" ? "active" : ""}" href="technology-update.html" data-tip="Technology Update">${icon("laptop")}<span>Technology Update</span></a>
          ${user.role === "STAFF" ? "" : `<p class="nav-label">Pengurusan</p><a class="${active === "pengurusan" ? "active" : ""}" href="pengurusan.html" data-tip="Pengurusan Maklumat">${icon("kanban")}<span>Pengurusan Maklumat</span></a>`}
        </nav>
        <div class="side-skyline" aria-hidden="true"><img src="assets/kl-skyline.svg" alt=""><span>Panorama Kuala Lumpur</span></div>
        <div class="side-foot">
          <a class="${active === "tetapan" ? "active" : ""}" href="tetapan.html" data-tip="Tetapan">${icon("settings")}<span>Tetapan</span></a>
          <a href="index.html" data-logout data-tip="Log Keluar">${icon("logout")}<span>Log Keluar</span></a>
        </div>
      </aside>
      <div class="main">
        <header class="topbar">
          <button class="icon-btn" type="button" data-toggle-sidebar aria-label="Togol menu">${icon("menu")}</button>
          <a class="portal-title" href="dashboard.html">Portal Rujukan Audit JPM</a>
          <span class="demo-pill">Mod Demonstrasi</span>
          <div class="top-actions">
            <button class="icon-btn" type="button" data-open="help" aria-label="Pusat Bantuan">${icon("help")}</button>
            <div class="drop">
              <button class="icon-btn" type="button" data-drop="notes" aria-label="Notifikasi">${icon("bell")}<span class="badge">3</span></button>
              <div class="drop-panel" id="notes" hidden>
                <div class="drop-head"><strong>Notifikasi</strong></div>
                <a class="note unread" href="dashboard.html"><strong>Selamat datang ke Portal Rujukan Audit JPM</strong><span>Terokai modul portal melalui menu di sebelah kiri.</span></a>
                <a class="note unread" href="polisi-ict.html"><strong>Dokumen baharu dimuat naik</strong><span>Polisi Keselamatan Siber</span></a>
                <a class="note" href="audit.html"><strong>Maklumat audit dikemas kini</strong><span>Pelan Audit Dalaman ${YEAR}</span></a>
              </div>
            </div>
            <div class="drop">
              <button class="profile-btn" type="button" data-drop="profile">
                <span class="avatar">${user.name.slice(0, 1).toUpperCase()}</span>
                <span class="profile-meta"><strong>${user.name}</strong><small>${user.id} · ${user.position}</small></span>
              </button>
              <div class="drop-panel" id="profile" hidden>
                <div class="profile-card"><strong>${user.name}</strong><span>ID: ${user.id}</span><span>${user.position}</span></div>
                <a href="tetapan.html">Tetapan Akaun</a>
                <a href="index.html" data-logout>Log Keluar</a>
              </div>
            </div>
          </div>
        </header>
        <main class="content">${inner}</main>
        <footer class="foot">© ${YEAR} Jabatan Perdana Menteri · Integriti Diperkasa, Kualiti Diutamakan, Kecemerlangan Dicapai</footer>
      </div>
    </div>
    <div class="modal" id="help" hidden>
      <div class="modal-card">
        <div class="modal-head"><h2>Pusat Bantuan</h2><button type="button" data-close="help">×</button></div>
        <details open><summary>Tatacara Log Masuk</summary><p>Masukkan ID kakitangan atau e-mel rasmi JPM dan kata laluan. Akaun demonstrasi: JPM1001, JPM2001 atau JPM3001.</p></details>
        <details><summary>Tatacara Penggunaan Portal</summary><p>Gunakan menu kiri untuk ke Dashboard, kategori, Audit, MKSP, Polisi ICT dan Technology Update.</p></details>
        <div class="help-contact"><strong>Hubungi Pentadbir Sistem</strong><p>Pentadbir Sistem<br>pentadbir.portal@jpm.gov.my<br>03-8000 0000</p></div>
      </div>
    </div>`;

  document.querySelectorAll("[data-logout]").forEach((el) => el.addEventListener("click", () => sessionStorage.removeItem("portal-user")));

  const greet = document.querySelector("[data-hero-greet]");
  if (greet) {
    const hour = new Date().getHours();
    const text = hour >= 5 && hour < 12 ? "Selamat Pagi" : hour < 16 ? "Selamat Tengah Hari" : hour < 19 ? "Selamat Petang" : "Selamat Malam";
    greet.innerHTML = text + ', <span class="gold">' + user.name + "</span>!";
  }
  const heroPhoto = document.querySelector("[data-hero-time]");
  if (heroPhoto) {
    const hour = new Date().getHours();
    const img = hour >= 5 && hour < 12
      ? "https://commons.wikimedia.org/wiki/Special:FilePath/58_Kuala_Lumpur_sunrise_city_skyline_with_Petronas_Towers_and_KL_Tower.jpg"
      : hour < 16
        ? "https://commons.wikimedia.org/wiki/Special:FilePath/Kuala_Lumpur_Malaysia_Skyline-03.jpg"
        : hour < 19
          ? "https://commons.wikimedia.org/wiki/Special:FilePath/Kuala_Lumpur_Skyline_at_dusk.jpg"
          : "https://commons.wikimedia.org/wiki/Special:FilePath/Kl-skyline-at-night-2022.jpg";
    heroPhoto.style.backgroundImage = "url('" + img + "')";
  }

  const fillModule = (slug, title) => {
    const cat = catBySlug(slug);
    const box = document.querySelector("[data-module]");
    if (!cat || !box) return;
    const q = (params.get("q") || "").toLowerCase();
    const docs = DOCS.filter((d) => d.category === slug && (!q || d.title.toLowerCase().includes(q)));
    const c = cat.theme;
    box.innerHTML = `
      <section class="hero" style="background:linear-gradient(120deg,${c[2]},${c[3]},#102A43)">
        <p class="kicker">${cat.name}</p><h1>${title}</h1><p>${cat.desc}</p><p>${docs.length} dokumen tersedia</p>
      </section>
      <form class="filters" method="get">
        ${slug !== "audit" && slug !== "mksp" && slug !== "polisi-ict" ? `<input type="hidden" name="slug" value="${slug}">` : ""}
        <input name="q" value="${params.get("q") || ""}" placeholder="Cari tajuk, kata kunci atau penerangan...">
        <button class="btn" type="submit">Tapis</button>
      </form>
      <div class="doc-list">${docs.map((d) => `
        <article class="doc-row"><div><a class="doc-title" href="dokumen.html?id=${d.id}">${d.title}</a>
        <div class="doc-meta"><span>${cat.name}</span><span>${d.type}</span><span>${d.version}</span><span>${d.year}</span></div></div>
        <div class="doc-actions"><a class="btn ghost" href="dokumen.html?id=${d.id}">Lihat</a></div></article>`).join("") || '<div class="empty">Tiada dokumen ditemui.</div>'}</div>`;
  };

  if (page === "kategori") fillModule(params.get("slug") || "eksa", catBySlug(params.get("slug") || "eksa")?.name || "Kategori");
  if (page === "audit") fillModule("audit", "Audit");
  if (page === "mksp") fillModule("mksp", "MKSP");
  if (page === "ict") fillModule("polisi-ict", "Polisi dan Dasar ICT");
  if (page === "prestasi") {
    const box = document.querySelector("[data-module]");
    if (box) {
      box.innerHTML = `<section class="hero"><p class="kicker">Prestasi Jabatan</p><h1>Prestasi Jabatan</h1><p>Pemantauan dan pencapaian prestasi jabatan.</p></section>
        <div class="grid-3">${CATS.find((c) => c.slug === "prestasi-jabatan").subs.map(([slug, name]) => `<a class="cat-card" href="${slug === "kpi" ? "kpi.html" : "prestasi.html?slug=" + slug}"><div class="cat-body"><h3>${name}</h3><p class="muted">Lihat maklumat ${name}.</p></div></a>`).join("")}</div>`;
    }
  }
  if (page === "kpi") {
    const box = document.querySelector("[data-module]");
    if (box) {
      box.innerHTML = `<section class="hero"><p class="kicker">Prestasi Jabatan</p><h1>Prestasi KPI JPM</h1><p>Pencapaian KPI jabatan bagi tahun ${YEAR}.</p></section>
        <div class="stats" style="margin:18px 0"><div class="stat">Jumlah KPI<strong>8</strong></div><div class="stat">Mencapai Sasaran<strong style="color:#10B981">7</strong></div><div class="stat">Tidak Mencapai Sasaran<strong style="color:#EF4444">1</strong></div><div class="stat">Pencapaian Keseluruhan<strong style="color:#8B5CF6">89.3%</strong></div></div>
        <section class="card"><h2>Pencapaian Mengikut KPI</h2>${KPIS.map(([code, name, value]) => `<div class="kpi-row"><header><span>${code} – ${name}</span><strong>${value}%</strong></header><div class="bar"><span style="width:${Math.min(value, 100)}%;background:${value >= 85 ? "#10B981" : "#EF4444"}"></span></div></div>`).join("")}</section>`;
    }
  }
  if (page === "tech") {
    const box = document.querySelector("[data-module]");
    if (box) {
      box.innerHTML = `<section class="hero"><p class="kicker">Perkongsian Ilmu</p><h1>Technology Update</h1><p>Ruang perkongsian maklumat teknologi dalam kalangan warga JPM.</p></section>
        ${POSTS.map((p) => `<article class="card" style="margin:14px 0"><p class="kicker">${p.topic}</p><h2>${p.title}</h2><p>${p.content}</p></article>`).join("")}`;
    }
  }
  if (page === "carian") {
    const q = (params.get("q") || "").toLowerCase();
    const docs = DOCS.filter((d) => !q || d.title.toLowerCase().includes(q));
    const box = document.querySelector("[data-module]");
    if (box) {
      box.innerHTML = `<section class="hero"><p class="kicker">Carian</p><h1>Hasil Carian</h1><p>${docs.length} dokumen ditemui${q ? " untuk “" + q + "”" : ""}.</p></section>
        <form class="search-box large" action="carian.html" method="get">${icon("search")}<input type="search" name="q" value="${params.get("q") || ""}" placeholder="Cari dokumen..."><button type="submit">Cari</button></form>
        <div class="doc-list">${docs.map((d) => `<article class="doc-row"><div><a class="doc-title" href="dokumen.html?id=${d.id}">${d.title}</a><div class="doc-meta"><span>${catBySlug(d.category)?.name || d.category}</span><span>${d.type}</span></div></div></article>`).join("")}</div>`;
    }
  }
  if (page === "dokumen") {
    const doc = DOCS.find((d) => d.id === params.get("id")) || DOCS[0];
    const box = document.querySelector("[data-module]");
    if (box) {
      box.innerHTML = `<section class="hero"><p class="kicker">${catBySlug(doc.category)?.name || ""}</p><h1>${doc.title}</h1><p>${doc.type} · ${doc.version} · ${doc.year}</p></section>
        <section class="card"><p>Dokumen demonstrasi untuk rujukan warga JPM. Versi penuh tersedia pada portal dalaman PHP.</p><a class="btn" href="dashboard.html">Kembali ke Dashboard</a></section>`;
    }
  }
  if (page === "pengurusan") {
    const box = document.querySelector("[data-module]");
    if (box) box.innerHTML = `<section class="hero"><p class="kicker">Pengurusan</p><h1>Pengurusan Maklumat</h1><p>Senarai dokumen demonstrasi yang boleh diurus oleh pentadbir dan pegawai pengurus.</p></section><div class="doc-list">${DOCS.map((d) => `<article class="doc-row"><div><strong>${d.title}</strong><div class="doc-meta"><span>${d.type}</span><span>${d.version}</span></div></div></article>`).join("")}</div>`;
  }
  if (page === "tetapan") {
    const box = document.querySelector("[data-module]");
    if (box) box.innerHTML = `<section class="hero"><p class="kicker">Akaun</p><h1>Tetapan</h1><p>Maklumat akaun demonstrasi yang sedang digunakan.</p></section><section class="card"><p><strong>${user.name}</strong></p><p>${user.id} · ${user.position}</p><p>Peranan: ${user.role}</p><a class="btn" href="index.html" data-logout>Log Keluar</a></section>`;
  }
  })();
