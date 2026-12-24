function h(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function rm(value) {
  return "RM" + Number(value).toLocaleString("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function scoreClass(score) {
  if (Number(score) >= 100) return "ok";
  if (Number(score) < 90) return "bad";
  return "warn";
}

function statusClass(status) {
  const s = String(status || "").toLowerCase();
  if (s.includes("bawah") || s.includes("belum")) return "bad";
  if (s.includes("rujuk") || s.includes("sah")) return "warn";
  return "ok";
}

function currentUser() {
  try {
    return JSON.parse(sessionStorage.getItem("kpi_user") || "null");
  } catch (err) {
    return null;
  }
}

function hashParts() {
  const hash = (location.hash || "#dashboard").replace("#", "");
  const page = hash.split("?")[0] || "dashboard";
  const params = new URLSearchParams(hash.split("?")[1] || "");
  return { page: page, params: params };
}

function navIcon(name) {
  const icons = {
    dashboard: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    kpi: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19V10m7 9V5m7 14v-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    audit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v16H7z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M10 9h4M10 13h4M10 17h3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    sumber: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6h14v12H5z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 10h8M8 14h5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    storyboard: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h6v10H4zm10 0h6v10h-6z" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    notifikasi: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2H4.5L6 16z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M10 19a2 2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    tetapan: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 4.5v2.2M12 17.3v2.2M4.5 12h2.2M17.3 12h2.2M6.4 6.4l1.6 1.6M16 16l1.6 1.6M17.6 6.4 16 8M8 16l-1.6 1.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
  };
  return icons[name] || "";
}

function mytParts() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kuala_Lumpur",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23"
  }).formatToParts(new Date());
  const value = {};
  parts.forEach(function (part) { value[part.type] = part.value; });
  return value;
}

function greetingKey() {
  const hour = Number(mytParts().hour);
  if (hour < 12) return "greet.morning";
  if (hour < 15) return "greet.afternoon";
  if (hour < 19) return "greet.evening";
  return "greet.night";
}

function yearEndText() {
  const today = mytParts();
  const start = Date.UTC(Number(today.year), Number(today.month) - 1, Number(today.day));
  const end = Date.UTC(2026, 11, 31);
  const days = Math.round((end - start) / 86400000);
  return days >= 0 ? t("dashboard.year_end", { days: String(days) }) : t("dashboard.year_end_done");
}

function userInitials(nama) {
  const parts = String(nama || "").trim().split(/\s+/).filter(Boolean);
  let letters = "";
  parts.forEach(function (part) {
    letters += part.charAt(0).toUpperCase();
  });
  return (letters.slice(0, 2) || "JP");
}

function storyboardSteps() {
  if (currentLang() === "en") {
    return [
      { no: 1, title: "Staff login", text: "Staff open the portal, choose Bahasa Melayu or English, then log in with salary number and password.", href: "#dashboard", action: "Open dashboard" },
      { no: 2, title: "Read the dashboard", text: "After login, staff see the welcome banner, highest KPI announcement, overall score and KPIs below target.", href: "#dashboard", action: "Open dashboard" },
      { no: 3, title: "Check KPI progress", text: "Staff review charts, monthly complaints, budget performance and detailed KPI actions.", href: "#kpi", action: "Open KPI" },
      { no: 4, title: "Monitor 2026 audits", text: "Staff filter audit records, read status and follow up items that still need reference.", href: "#audit", action: "Open audit" },
      { no: 5, title: "Search portal information", text: "The Search box finds KPI, audit records, official sources and portal pages in one place.", href: "#cari", action: "Open search" },
      { no: 6, title: "Set convenience preferences", text: "Staff adjust language, text size, contrast, motion and compact view for easier reading.", href: "#tetapan", action: "Open settings" },
      { no: 7, title: "Review notifications and log out", text: "Staff check the notification bell, open official sources if needed, then log out securely.", href: "#notifikasi", action: "Open notifications" }
    ];
  }
  return [
    { no: 1, title: "Log masuk staf", text: "Staf membuka portal, memilih Bahasa Melayu atau English, kemudian log masuk dengan no. gaji dan kata laluan.", href: "#dashboard", action: "Buka papan pemuka" },
    { no: 2, title: "Baca papan pemuka", text: "Selepas log masuk, staf melihat ucapan selamat datang, iklan KPI tertinggi, skor keseluruhan dan KPI di bawah sasaran.", href: "#dashboard", action: "Buka papan pemuka" },
    { no: 3, title: "Semak progress KPI", text: "Staf meneliti carta, aduan bulanan, prestasi bajet dan tindakan terperinci bagi setiap KPI.", href: "#kpi", action: "Buka KPI" },
    { no: 4, title: "Pantau audit 2026", text: "Staf menapis rekod audit, membaca status dan membuat susulan bagi perkara yang masih perlu dirujuk.", href: "#audit", action: "Buka audit" },
    { no: 5, title: "Cari maklumat portal", text: "Ruang Search menemui KPI, rekod audit, sumber rasmi dan halaman portal dalam satu carian.", href: "#cari", action: "Buka carian" },
    { no: 6, title: "Tetapkan kemudahan pengguna", text: "Staf melaras bahasa, saiz teks, kontras, animasi dan paparan padat supaya portal lebih selesa digunakan.", href: "#tetapan", action: "Buka tetapan" },
    { no: 7, title: "Semak notifikasi dan log keluar", text: "Staf menyemak loceng notifikasi, membuka sumber rasmi jika perlu, kemudian log keluar dengan selamat.", href: "#notifikasi", action: "Buka notifikasi" }
  ];
}

function staffNotices(portal) {
  const updated = (portal.meta && portal.meta.dikemas_kini) || "";
  const notices = [];
  (portal.kpi || []).forEach(function (item) {
    if (Number(item.skor) >= 100) return;
    notices.push({
      id: "kpi-" + item.no,
      tajuk: "KPI " + item.no + " di bawah sasaran",
      isi: item.nama + ": " + Number(item.skor).toFixed(2) + "%. " + item.tindakan,
      masa: updated,
      href: "#kpi?no=" + item.no
    });
  });
  const pending = (portal.aduan_bulanan || []).filter(function (row) { return row.status !== "lengkap"; }).map(function (row) { return row.bulan; });
  if (pending.length) {
    notices.push({
      id: "aduan-pending",
      tajuk: "Aduan Oktober–Disember belum dikemas kini",
      isi: "Angka aduan " + pending.join(", ") + " 2026 belum dikemas kini pada slaid KPI.",
      masa: updated,
      href: "#kpi"
    });
  }
  (portal.audit_2026 || []).forEach(function (row) {
    const status = String(row.status || "").toLowerCase();
    if (!status.includes("rujuk") && !status.includes("belum")) return;
    notices.push({
      id: "audit-" + row.id,
      tajuk: "Audit perlu dirujuk",
      isi: row.aktiviti + ". " + row.catatan,
      masa: row.tarikh || updated,
      href: "#audit"
    });
  });
  return notices;
}

function readState(user) {
  try {
    return JSON.parse(localStorage.getItem("kpi_read_" + user.no_gaji) || "{}") || {};
  } catch (err) {
    return {};
  }
}

function layout(user, portal, title, active, body, query) {
  const notices = staffNotices(portal);
  const state = readState(user);
  const unread = notices.filter(function (item) { return !state["notice:" + item.id]; }).length;
  const noticeItems = notices.map(function (item) {
    const isUnread = !state["notice:" + item.id];
    return `<a class="tool-item${isUnread ? " unread" : ""}" href="${h(item.href)}" data-item="notice" data-id="${h(item.id)}"><strong>${h(item.tajuk)}</strong><span>${h(item.masa)}</span><p>${h(item.isi)}</p></a>`;
  }).join("") || `<p class="muted empty-note">${h(t("notice.empty"))}</p>`;
  return `
    <div class="app">
      <aside class="sidebar">
        <div class="brand">
          ${logosHtml()}
          <span class="brand-kicker">DBKL · JPM</span>
          <strong>Portal KPI &amp; Audit</strong>
          <span>${h(t("year"))}</span>
        </div>
        <nav>
          <a class="${active === "dashboard" ? "active" : ""}" href="#dashboard">${navIcon("dashboard")}<span>${h(t("nav.dashboard"))}</span></a>
          <a class="${active === "kpi" ? "active" : ""}" href="#kpi">${navIcon("kpi")}<span>${h(t("nav.kpi"))}</span></a>
          <a class="${active === "audit" ? "active" : ""}" href="#audit">${navIcon("audit")}<span>${h(t("nav.audit"))}</span></a>
          <a class="${active === "sumber" ? "active" : ""}" href="#sumber">${navIcon("sumber")}<span>${h(t("nav.sumber"))}</span></a>
          <a class="${active === "storyboard" ? "active" : ""}" href="#storyboard">${navIcon("storyboard")}<span>${h(t("nav.storyboard"))}</span></a>
          <a class="${active === "notifikasi" ? "active" : ""}" href="#notifikasi">${navIcon("notifikasi")}<span>${h(t("nav.notifikasi"))}</span></a>
          <a class="${active === "tetapan" ? "active" : ""}" href="#tetapan">${navIcon("tetapan")}<span>${h(t("nav.settings"))}</span></a>
        </nav>
      </aside>
      <div class="content">
        <div class="masthead">
          <p class="welcome-banner">${h(t("welcome"))}</p>
          <div class="masthead-tools">
            ${langSwitchHtml()}
            ${searchFormHtml(query)}
          </div>
          ${tickerHtml(portal)}
        </div>
        <header class="topbar">
          <div>
            <p class="muted">${h(t("org"))}</p>
            <h1>${h(title)}</h1>
            <div class="topbar-meta">
              <span>${h(t("report"))} ${h(portal.meta.tempoh_laporan)}</span>
              <span>${h(t("updated"))} ${h(portal.meta.dikemas_kini)}</span>
            </div>
          </div>
          <div class="user-tools" data-user-tools>
            <div class="tool-wrap">
              <button type="button" class="icon-btn" data-panel="notice" aria-expanded="false" title="${h(t("notice"))}">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2H4.5L6 16z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 19a2 2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>
                <span class="badge" data-badge="notice"${unread ? "" : " hidden"}>${unread}</span>
              </button>
              <div class="tool-panel" data-panel-box="notice" hidden>
                <div class="tool-panel-head">
                  <strong>${h(t("notice"))}</strong>
                  <button type="button" class="text-btn" data-mark-all="notice">${h(t("notice.mark_all"))}</button>
                </div>
                <div class="tool-list">${noticeItems}<a class="tool-more" href="#notifikasi">${h(t("notice.open_all"))}</a></div>
              </div>
            </div>
            <div class="user-chip">
              <span class="avatar" aria-hidden="true">${h(userInitials(user.nama))}</span>
              <div>
                <strong>${h(user.nama)}</strong>
                <span>${h(user.jawatan)}</span>
                <span>${h(t("staff_no"))} ${h(user.no_gaji)}</span>
                <a href="#tetapan">${h(t("nav.settings"))}</a>
                <a href="#" id="logout-link">${h(t("logout"))}</a>
              </div>
            </div>
          </div>
        </header>
        <main>${body}</main>
        <footer class="footer">
          ${h(t("footer"))}
          <a href="https://intranet.dbkl.gov.my" target="_blank" rel="noopener">Portal Intranet DBKL</a>
          ${h(t("footer.and"))}
          <a href="https://www.dbkl.gov.my" target="_blank" rel="noopener">dbkl.gov.my</a>.
        </footer>
      </div>
    </div>
  `;
}

function renderDashboard(portal) {
  const meta = portal.meta;
  const ringkas = portal.ringkasan;
  const below = portal.kpi.filter(function (item) { return Number(item.skor) < 100; });
  const wins = portal.kpi.filter(function (item) { return Number(item.skor) >= 100; });
  const focusCards = below.map(function (item) {
    return `
      <article class="focus-card">
        <div class="kpi-head">
          <span class="tag">KPI ${h(item.no)}</span>
          <span class="pill ${scoreClass(item.skor)}">${Number(item.skor).toFixed(2)}%</span>
        </div>
        <h3>${h(item.nama)}</h3>
        <p>${h(item.tindakan)}</p>
        <a class="btn" href="#kpi?no=${h(item.no)}">${h(t("dashboard.open_kpi"))}</a>
      </article>
    `;
  }).join("");
  const winChips = wins.map(function (item) {
    return `<a class="win-chip" href="#kpi?no=${h(item.no)}"><strong>100%</strong><span>${h(item.nama)}</span></a>`;
  }).join("");
  const kpiCards = portal.kpi.map(function (item) {
    return `
      <a class="card kpi-card" href="#kpi?no=${h(item.no)}">
        <div class="kpi-head">
          <span class="tag">KPI ${h(item.no)}</span>
          <span class="pill ${scoreClass(item.skor)}">${h(item.status)}</span>
        </div>
        <h3>${h(item.nama)}</h3>
        <p class="muted">${h(item.sasaran)}</p>
        <div class="bar"><span class="${scoreClass(item.skor)}" style="width: ${Math.min(100, Number(item.skor))}%"></span></div>
        <p><strong class="${scoreClass(item.skor)}">${Number(item.skor).toFixed(2)}%</strong> · ${h(item.aktual)}</p>
      </a>
    `;
  }).join("");
  const auditRows = portal.audit_2026.slice(0, 5).map(function (row) {
    return `<tr><td>${h(row.aktiviti)}</td><td>${h(row.tarikh)}</td><td><span class="pill ${statusClass(row.status)}">${h(row.status)}</span></td><td>${h(row.sumber)}</td></tr>`;
  }).join("");
  const steps = storyboardSteps().map(function (step) {
    return `<li><strong>${h(step.no)}</strong><span>${h(step.title)}</span></li>`;
  }).join("");
  return `
    <section class="hero hero-rich">
      <div>
        <p class="brand-kicker">${h(t(greetingKey()))} · ${h(t("dashboard.hello", { name: currentUser().nama }))}</p>
        <h2>${h(t("dashboard.heading"))}</h2>
        <p>${h(t("dashboard.summary", { score: Number(meta.skor_keseluruhan).toFixed(2) }))}</p>
        <p class="year-chip">${h(yearEndText())}</p>
      </div>
      <div class="score-ring" style="--score: ${Math.min(100, Number(meta.skor_keseluruhan))}">
        <span>${Number(meta.skor_keseluruhan).toFixed(2)}%</span>
        <small>${h(t("dashboard.score"))}</small>
      </div>
    </section>
    <section class="quick-grid" aria-label="${h(t("dashboard.quick"))}">
      <a class="quick-card" href="#kpi"><strong>${h(t("dashboard.quick.kpi"))}</strong><span>${h(t("nav.kpi"))}</span></a>
      <a class="quick-card" href="#audit"><strong>${h(t("dashboard.quick.audit"))}</strong><span>${h(t("nav.audit"))}</span></a>
      <a class="quick-card" href="#notifikasi"><strong>${h(t("dashboard.quick.notice"))}</strong><span>${h(t("nav.notifikasi"))}</span></a>
      <a class="quick-card" href="#cari"><strong>${h(t("dashboard.quick.search"))}</strong><span>${h(t("search"))}</span></a>
    </section>
    <div class="stats">
      <div class="stat"><strong>${h(meta.bil_kpi)}</strong>${h(t("dashboard.kpi_count"))}</div>
      <div class="stat"><strong class="ok">${h(ringkas.on_target)}</strong>${h(t("dashboard.on_target"))}</div>
      <div class="stat"><strong class="bad">${h(ringkas.di_bawah)}</strong>${h(t("dashboard.below"))}</div>
      <div class="stat"><strong>${h(ringkas.aduan_selesai)}/${h(ringkas.aduan_diterima)}</strong>${h(t("dashboard.complaints"))}</div>
    </div>
    <section class="focus-panel">
      <div class="section-head">
        <div>
          <h2>${h(t("dashboard.focus"))}</h2>
          <p class="muted">${h(t("dashboard.focus_lead"))}</p>
        </div>
      </div>
      <div class="focus-grid">${focusCards}</div>
    </section>
    <section class="card wins-card">
      <h2>${h(t("dashboard.wins"))}</h2>
      <p class="muted">${h(t("dashboard.wins_lead"))}</p>
      <div class="win-row">${winChips}</div>
    </section>
    <h2>${h(t("dashboard.eight_kpi"))}</h2>
    <div class="kpi-grid">${kpiCards}</div>
    <section class="card">
      <h2>${h(t("dashboard.storyboard"))}</h2>
      <p class="muted">${h(t("dashboard.storyboard_lead"))}</p>
      <ol class="story-strip">${steps}</ol>
      <p><a class="btn" href="#storyboard">${h(t("dashboard.open_storyboard"))}</a></p>
    </section>
    <h2>${h(t("dashboard.audit_watch"))}</h2>
    <div class="table-wrap"><table><thead><tr><th>${h(t("th.activity"))}</th><th>${h(t("th.date"))}</th><th>${h(t("th.status"))}</th><th>${h(t("th.source"))}</th></tr></thead><tbody>${auditRows}</tbody></table></div>
    <p><a class="btn" href="#audit">${h(t("dashboard.view_audit"))}</a></p>
    <p class="return-note">${h(t("dashboard.return"))}</p>
  `;
}

function renderKpi(portal) {
  const rows = portal.kpi.map(function (item) {
    return `<tr>
      <td>${h(item.no)}</td><td>${h(item.nama)}</td><td>${h(item.sasaran)}</td><td>${h(item.aktual)}</td>
      <td class="${scoreClass(item.skor)}">${Number(item.skor).toFixed(2)}%</td><td>${h(item.kekerapan)}</td>
      <td><a href="#kpi?no=${h(item.no)}">${h(t("kpi.details"))}</a></td>
    </tr>`;
  }).join("");
  const selected = Number(hashParts().params.get("no") || 0);
  const detail = portal.kpi.find(function (item) { return Number(item.no) === selected; });
  const detailHtml = detail ? `<article class="card detail"><h2>KPI ${h(detail.no)} · ${h(detail.nama)}</h2>
    <p><strong>${h(t("kpi.kra"))}:</strong> ${h(detail.kra)}</p>
    <p><strong>${h(t("kpi.target"))}:</strong> ${h(detail.sasaran)}</p>
    <p><strong>${h(t("kpi.actual"))}:</strong> ${h(detail.aktual)}</p>
    <p><strong>${h(t("kpi.evidence"))}:</strong> ${h(detail.bukti)}</p>
    <p><strong>${h(t("kpi.action"))}:</strong> ${h(detail.tindakan)}</p></article>` : "";
  const months = portal.aduan_bulanan.map(function (row) {
    if (row.status === "lengkap") return `<div class="month done"><strong>${h(row.bulan)}</strong><span>${h(row.selesai)}/${h(row.diterima)}</span><small>${h(t("kpi.done_14"))}</small></div>`;
    return `<div class="month pending"><strong>${h(row.bulan)}</strong><span>—</span><small>${h(t("kpi.pending"))}</small></div>`;
  }).join("");
  const bajet = portal.bajet.baris.map(function (row) {
    return `<tr><td>${h(row.perkara)}</td><td>${h(rm(row.asal))}</td><td>${h(rm(row.pindaan))}</td><td>${h(rm(row.belanja))}</td><td>${Number(row.pct).toFixed(2)}%</td><td>${h(rm(row.baki))}</td></tr>`;
  }).join("");
  const tree = portal.smart_tree.map(function (row) {
    return `<tr><td>${h(row.fasa)}</td><td>${h(row.wajaran)}%</td><td>${h(row.mula)}</td><td>${h(row.tamat)}</td></tr>`;
  }).join("");
  const psp = portal.psp.map(function (row) {
    return `<tr><td>${h(row.peringkat)}</td><td>${h(row.wajaran)}%</td><td class="ok">${h(row.status)}</td></tr>`;
  }).join("");
  return `
    <div class="callout">${h(t("kpi.callout"))}</div>
    <h2>${h(t("kpi.table"))}</h2>
    <div class="table-wrap"><table><thead><tr><th>${h(t("th.no"))}</th><th>${h(t("th.kpi"))}</th><th>${h(t("th.target"))}</th><th>${h(t("th.actual"))}</th><th>${h(t("th.score"))}</th><th>${h(t("th.freq"))}</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>
    ${detailHtml}
    <h2>${h(t("kpi.complaints"))}</h2>
    <div class="month-grid">${months}</div>
    <h2>${h(t("kpi.budget"))}</h2>
    <div class="table-wrap"><table><thead><tr><th>${h(t("th.item"))}</th><th>${h(t("th.original"))}</th><th>${h(t("th.revised"))}</th><th>${h(t("th.spend"))}</th><th>%</th><th>${h(t("th.balance"))}</th></tr></thead><tbody>${bajet}</tbody></table></div>
    <div class="split">
      <section><h2>Smart Tree Inventory</h2><div class="table-wrap"><table><thead><tr><th>${h(t("th.phase"))}</th><th>${h(t("th.weight"))}</th><th>${h(t("th.start"))}</th><th>${h(t("th.end"))}</th></tr></thead><tbody>${tree}</tbody></table></div></section>
      <section><h2>PSP DBKL 2026–2030</h2><div class="table-wrap"><table><thead><tr><th>${h(t("th.stage"))}</th><th>${h(t("th.weight"))}</th><th>${h(t("th.status"))}</th></tr></thead><tbody>${psp}</tbody></table></div></section>
    </div>
  `;
}

function renderAudit(portal, query, jenis) {
  const jenisList = Array.from(new Set(portal.audit_2026.map(function (row) { return row.jenis; })));
  const filtered = portal.audit_2026.filter(function (row) {
    if (jenis && row.jenis !== jenis) return false;
    if (!query) return true;
    return (row.aktiviti + " " + row.catatan + " " + row.sumber + " " + row.pemilik).toLowerCase().includes(query.toLowerCase());
  });
  const cards = filtered.map(function (row) {
    return `<article class="card"><div class="kpi-head"><span class="tag">${h(row.jenis)} · ${h(row.id)}</span><span class="pill ${statusClass(row.status)}">${h(row.status)}</span></div>
      <h3>${h(row.aktiviti)}</h3>
      <p><strong>${h(t("th.date"))}:</strong> ${h(row.tarikh)}</p>
      <p><strong>${h(t("audit.owner"))}:</strong> ${h(row.pemilik)}</p>
      <p>${h(row.catatan)}</p>
      <p class="muted">${h(t("th.source"))}: ${h(row.sumber)}</p></article>`;
  }).join("") || `<p>${h(t("audit.none"))}</p>`;
  const options = jenisList.map(function (opt) {
    return `<option value="${h(opt)}" ${jenis === opt ? "selected" : ""}>${h(opt)}</option>`;
  }).join("");
  return `
    <div class="callout">${h(t("audit.callout"))} <a href="https://intranet.dbkl.gov.my" target="_blank" rel="noopener">intranet.dbkl.gov.my</a> · <a href="https://www.dbkl.gov.my" target="_blank" rel="noopener">dbkl.gov.my</a></div>
    <form class="filters" id="audit-filter">
      <input type="search" name="q" value="${h(query)}" placeholder="${h(t("audit.search"))}">
      <select name="jenis"><option value="">${h(t("audit.all_types"))}</option>${options}</select>
      <button type="submit">${h(t("audit.find"))}</button>
    </form>
    <div class="audit-list">${cards}</div>
    <h2>${h(t("audit.charter"))}</h2>
    <ul class="plain-list">${portal.piagam_jad.map(function (item) { return `<li>${h(item)}</li>`; }).join("")}</ul>
    <h2>${h(t("audit.baseline"))}</h2>
    <p>JAD melaksanakan 21 tajuk pengauditan pada 2024. Audit ICT tahun itu melibatkan JPM sebagai auditi. ${h(portal.jad_2024.ai)}.</p>
    <div class="stats compact">${portal.jad_2024.pecahan.map(function (row) { return `<div class="stat"><strong>${h(row.bil)}</strong>${h(row.jenis)}</div>`; }).join("")}</div>
    <h2>${h(t("audit.calendar"))}</h2>
    <div class="table-wrap"><table><thead><tr><th>${h(t("th.year"))}</th><th>${h(t("th.activity"))}</th><th>${h(t("th.date"))}</th><th>${h(t("th.source"))}</th></tr></thead><tbody>
      ${portal.audit_rujukan.map(function (row) { return `<tr><td>${h(row.tahun)}</td><td>${h(row.aktiviti)}</td><td>${h(row.tarikh)}</td><td>${h(row.sumber)}</td></tr>`; }).join("")}
    </tbody></table></div>
  `;
}

function renderSumber(portal) {
  return `<div class="callout">${h(t("sumber.callout"))}</div><div class="source-grid">${portal.sumber_rasmi.map(function (src) {
    return `<article class="card"><h3>${h(src.tajuk)}</h3><p>${h(src.guna)}</p><p><a href="${h(src.url)}" target="_blank" rel="noopener">${h(src.url)}</a></p></article>`;
  }).join("")}</div>`;
}

function renderStoryboard() {
  return `<div class="callout">${h(t("story.lead"))}</div><ol class="storyboard">${storyboardSteps().map(function (step) {
    return `<li class="story-card"><div class="story-visual"><span>${h(t("story.step"))} ${h(step.no)}</span><strong>${h(step.no)}</strong></div><div><h2>${h(step.title)}</h2><p>${h(step.text)}</p><a class="btn" href="${h(step.href)}">${h(step.action)}</a></div></li>`;
  }).join("")}</ol>`;
}

function renderSettings() {
  const prefs = JSON.parse(localStorage.getItem("kpi_prefs") || "{}") || {};
  return `
    <div class="callout">${h(t("settings.lead"))}</div>
    <section class="card settings-card">
      <form class="stack-form" data-settings-form>
        <fieldset>
          <legend>${h(t("settings.language"))}</legend>
          <div class="choice-row">
            <a class="choice${currentLang() === "ms" ? " active" : ""}" href="#" data-lang="ms">${h(t("lang.ms"))}</a>
            <a class="choice${currentLang() === "en" ? " active" : ""}" href="#" data-lang="en">${h(t("lang.en"))}</a>
          </div>
        </fieldset>
        <fieldset>
          <legend>${h(t("settings.font"))}</legend>
          <div class="choice-row">
            <label><input type="radio" name="font" value="sm"${(prefs.font || "md") === "sm" ? " checked" : ""}> ${h(t("settings.font.sm"))}</label>
            <label><input type="radio" name="font" value="md"${(prefs.font || "md") === "md" ? " checked" : ""}> ${h(t("settings.font.md"))}</label>
            <label><input type="radio" name="font" value="lg"${prefs.font === "lg" ? " checked" : ""}> ${h(t("settings.font.lg"))}</label>
          </div>
        </fieldset>
        <label class="toggle-row"><input type="checkbox" name="contrast" value="high"${prefs.contrast === "high" ? " checked" : ""}><span><strong>${h(t("settings.contrast"))}</strong><small>${h(t("settings.contrast.help"))}</small></span></label>
        <label class="toggle-row"><input type="checkbox" name="motion" value="reduce"${prefs.motion === "reduce" ? " checked" : ""}><span><strong>${h(t("settings.motion"))}</strong><small>${h(t("settings.motion.help"))}</small></span></label>
        <label class="toggle-row"><input type="checkbox" name="density" value="compact"${prefs.density === "compact" ? " checked" : ""}><span><strong>${h(t("settings.density"))}</strong><small>${h(t("settings.density.help"))}</small></span></label>
        <label class="toggle-row"><input type="checkbox" name="ticker" value="on"${prefs.ticker === "off" ? "" : " checked"}><span><strong>${h(t("settings.ticker"))}</strong><small>${h(t("settings.ticker.help"))}</small></span></label>
        <div class="choice-row">
          <button type="submit">${h(t("settings.save"))}</button>
          <button type="button" class="btn-secondary" data-settings-reset>${h(t("settings.reset"))}</button>
        </div>
        <p class="muted" data-settings-status hidden>${h(t("settings.saved"))}</p>
      </form>
    </section>
  `;
}

function portalSearch(portal, query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return [];
  const results = [];
  [
    [t("nav.dashboard"), "#dashboard", t("dashboard.heading")],
    [t("nav.kpi"), "#kpi", t("kpi.table")],
    [t("nav.audit"), "#audit", t("audit.callout")],
    [t("nav.sumber"), "#sumber", t("sumber.callout")],
    [t("nav.storyboard"), "#storyboard", t("story.lead")],
    [t("nav.settings"), "#tetapan", t("settings.lead")]
  ].forEach(function (row) {
    if ((row[0] + " " + row[2]).toLowerCase().includes(q)) results.push({ type: t("search.type.page"), title: row[0], text: row[2], href: row[1] });
  });
  portal.kpi.forEach(function (item) {
    if ((item.nama + " " + item.sasaran + " " + item.aktual + " KPI " + item.no).toLowerCase().includes(q)) {
      results.push({ type: t("search.type.kpi"), title: "KPI " + item.no + " · " + item.nama, text: item.aktual + " · " + Number(item.skor).toFixed(2) + "%", href: "#kpi?no=" + item.no });
    }
  });
  portal.audit_2026.forEach(function (row) {
    if ((row.aktiviti + " " + row.catatan + " " + row.sumber + " " + row.pemilik).toLowerCase().includes(q)) {
      results.push({ type: t("search.type.audit"), title: row.aktiviti, text: row.status, href: "#audit?q=" + encodeURIComponent(row.aktiviti) });
    }
  });
  portal.sumber_rasmi.forEach(function (src) {
    if ((src.tajuk + " " + src.guna).toLowerCase().includes(q)) {
      results.push({ type: t("search.type.source"), title: src.tajuk, text: src.guna, href: "#sumber" });
    }
  });
  return results;
}

function renderSearch(portal, query) {
  const results = portalSearch(portal, query);
  let body = `<div class="callout">${h(t("search_hint"))}</div>`;
  if (!query) body += `<p class="muted">${h(t("search_placeholder"))}</p>`;
  else if (!results.length) body += `<p>${h(t("search_empty"))}</p>`;
  else body += `<div class="search-results">${results.map(function (row) {
    return `<article class="card"><span class="tag">${h(row.type)}</span><h3><a href="${h(row.href)}">${h(row.title)}</a></h3><p>${h(row.text)}</p></article>`;
  }).join("")}</div>`;
  return body;
}

function renderNotices(portal, user) {
  const notices = staffNotices(portal);
  const state = readState(user);
  const rows = notices.map(function (item) {
    const unread = !state["notice:" + item.id];
    return `<tr class="${unread ? "unread-row" : ""}"><td><strong>${h(item.tajuk)}</strong><p class="muted">${h(item.isi)}</p></td><td>${h(item.masa)}</td><td>${unread ? h(t("notice.unread")) : h(t("notice.read"))}</td><td><a href="${h(item.href)}">${h(t("notice.open"))}</a></td></tr>`;
  }).join("");
  return `<section class="card"><h2>${h(t("notice.system"))}</h2><p><strong>${notices.length}</strong> ${h(t("notice.system"))}</p></section>
    <div class="table-wrap"><table><thead><tr><th>${currentLang() === "en" ? "Title" : "Tajuk"}</th><th>${h(t("notice.time"))}</th><th>${h(t("th.status"))}</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function bindPortal(user, portal) {
  bindLangSwitch(function () { boot(); });
  const search = document.getElementById("portal-search-form");
  if (search) {
    search.addEventListener("submit", function (event) {
      event.preventDefault();
      const q = search.q.value.trim();
      location.hash = "cari" + (q ? "?q=" + encodeURIComponent(q) : "");
    });
  }
  const logout = document.getElementById("logout-link");
  if (logout) {
    logout.addEventListener("click", function (event) {
      event.preventDefault();
      sessionStorage.removeItem("kpi_user");
      window.location.href = "index.html";
    });
  }
  const tools = document.querySelector("[data-user-tools]");
  if (tools) {
    tools.querySelector("[data-panel]").addEventListener("click", function (event) {
      event.stopPropagation();
      const panel = tools.querySelector("[data-panel-box]");
      const open = panel.hidden;
      panel.hidden = !open;
      this.setAttribute("aria-expanded", open ? "true" : "false");
    });
    tools.querySelectorAll("[data-item]").forEach(function (item) {
      item.addEventListener("click", function () {
        const state = readState(user);
        state["notice:" + item.getAttribute("data-id")] = true;
        localStorage.setItem("kpi_read_" + user.no_gaji, JSON.stringify(state));
      });
    });
    const mark = tools.querySelector("[data-mark-all]");
    if (mark) {
      mark.addEventListener("click", function (event) {
        event.preventDefault();
        const state = readState(user);
        tools.querySelectorAll("[data-item]").forEach(function (item) {
          item.classList.remove("unread");
          state["notice:" + item.getAttribute("data-id")] = true;
        });
        localStorage.setItem("kpi_read_" + user.no_gaji, JSON.stringify(state));
        const badge = tools.querySelector("[data-badge]");
        if (badge) badge.hidden = true;
      });
    }
  }
  const filter = document.getElementById("audit-filter");
  if (filter) {
    filter.addEventListener("submit", function (event) {
      event.preventDefault();
      const params = new URLSearchParams();
      if (filter.q.value.trim()) params.set("q", filter.q.value.trim());
      if (filter.jenis.value) params.set("jenis", filter.jenis.value);
      location.hash = "audit" + (params.toString() ? "?" + params.toString() : "");
    });
  }
  const form = document.querySelector("[data-settings-form]");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const prefs = {
        font: (form.querySelector('input[name="font"]:checked') || {}).value || "md",
        contrast: form.contrast.checked ? "high" : "normal",
        motion: form.motion.checked ? "reduce" : "full",
        density: form.density.checked ? "compact" : "normal",
        ticker: form.ticker.checked ? "on" : "off"
      };
      localStorage.setItem("kpi_prefs", JSON.stringify(prefs));
      applyPrefs();
      const status = document.querySelector("[data-settings-status]");
      if (status) status.hidden = false;
    });
    const reset = document.querySelector("[data-settings-reset]");
    if (reset) {
      reset.addEventListener("click", function () {
        localStorage.removeItem("kpi_prefs");
        applyPrefs();
        boot();
      });
    }
  }
}

async function boot() {
  const user = currentUser();
  if (!user) {
    window.location.replace("index.html");
    return;
  }
  await loadI18n();
  applyPrefs();
  const portal = await fetch("data/portal.json").then(function (res) { return res.json(); });
  const parts = hashParts();
  const page = ["dashboard", "kpi", "audit", "sumber", "storyboard", "tetapan", "cari", "notifikasi"].includes(parts.page) ? parts.page : "dashboard";
  const titles = {
    dashboard: t("nav.dashboard"),
    kpi: t("kpi.title"),
    audit: t("audit.title"),
    sumber: t("sumber.title"),
    storyboard: t("story.title"),
    tetapan: t("settings.title"),
    cari: t("search_title"),
    notifikasi: t("notice.page")
  };
  let body = renderDashboard(portal);
  if (page === "kpi") body = renderKpi(portal);
  else if (page === "audit") body = renderAudit(portal, parts.params.get("q") || "", parts.params.get("jenis") || "");
  else if (page === "sumber") body = renderSumber(portal);
  else if (page === "storyboard") body = renderStoryboard();
  else if (page === "tetapan") body = renderSettings();
  else if (page === "cari") body = renderSearch(portal, parts.params.get("q") || "");
  else if (page === "notifikasi") body = renderNotices(portal, user);

  document.getElementById("app").innerHTML = layout(user, portal, titles[page], page, body, page === "cari" ? (parts.params.get("q") || "") : "");
  document.title = titles[page] + " · " + t("portal_title");
  bindPortal(user, portal);
}

window.addEventListener("hashchange", boot);
boot();
