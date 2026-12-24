const STAFF_PASSWORD = "JPM2026";

function currentUser() {
  try {
    return JSON.parse(sessionStorage.getItem("kpi_user") || "null");
  } catch (err) {
    return null;
  }
}

function renderLogin(portal, error) {
  const root = document.getElementById("login-root");
  root.innerHTML = `
    <div class="login-top">
      ${langSwitchHtml()}
      ${searchFormHtml("", true)}
    </div>
    ${tickerHtml(portal)}
    <section class="login-panel">
      <div class="login-brand">
        ${logosHtml()}
        <p class="brand-kicker">${t("dbkl")}</p>
        <h1>${t("welcome")}</h1>
        <p>${t("welcome_sub")}</p>
        <div class="login-live">
          <div>
            <small>${t("login.live")}</small>
            <strong>${Number(portal.meta && portal.meta.skor_keseluruhan || 0).toFixed(2)}%</strong>
          </div>
          <div>
            <small>${t("updated")}</small>
            <strong>${portal.meta && portal.meta.dikemas_kini || ""}</strong>
          </div>
          <div>
            <small>${t("dashboard.below")}</small>
            <strong>${t("login.attention", { count: String(portal.ringkasan && portal.ringkasan.di_bawah || 0) })}</strong>
          </div>
        </div>
        <div class="login-why">
          <p class="brand-kicker">${t("login.why")}</p>
          <ul>
            <li>${t("login.why1")}</li>
            <li>${t("login.why2")}</li>
            <li>${t("login.why3")}</li>
          </ul>
        </div>
      </div>
      <form class="login-card" id="login-form">
        <h2>${t("login.title")}</h2>
        <p class="muted">${t("login.help")}</p>
        <div class="alert" id="login-error" ${error ? "" : "hidden"}>${error || ""}</div>
        <label>
          ${t("login.no_gaji")}
          <input type="text" name="no_gaji" inputmode="numeric" autocomplete="username" required>
        </label>
        <label>
          ${t("login.password")}
          <input type="password" name="password" autocomplete="current-password" required>
        </label>
        <button type="submit">${t("login.submit")}</button>
        <div class="hint">
          <strong>${t("login.demo")}</strong>
          <p>${t("login.no_gaji")} <code>20260001</code> · ${t("login.password")} <code>JPM2026</code></p>
          <p>${t("login.admin")}: <code>00000001</code> · ${t("login.same_password")}.</p>
        </div>
      </form>
    </section>
  `;
  document.title = t("login.title") + " · " + t("portal_title");
  bindLangSwitch(function () { window.location.reload(); });
  document.getElementById("portal-search-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const q = event.currentTarget.q.value.trim();
    sessionStorage.setItem("kpi_pending_search", q);
    document.getElementById("login-error").hidden = false;
    document.getElementById("login-error").textContent = currentLang() === "en"
      ? "Log in first to search the portal."
      : "Log masuk dahulu untuk mencari dalam portal.";
  });
  document.getElementById("login-form").addEventListener("submit", async function (event) {
    event.preventDefault();
    const form = event.currentTarget;
    const noGaji = String(form.no_gaji.value || "").trim();
    const password = String(form.password.value || "");
    try {
      const response = await fetch("data/users.json");
      const data = await response.json();
      const user = (data.users || []).find(function (item) { return item.no_gaji === noGaji; });
      if (!user || password !== STAFF_PASSWORD) {
        renderLogin(portal, t("login.invalid"));
        return;
      }
      sessionStorage.setItem("kpi_user", JSON.stringify(user));
      const pending = sessionStorage.getItem("kpi_pending_search") || "";
      sessionStorage.removeItem("kpi_pending_search");
      window.location.href = pending ? "portal.html#cari?q=" + encodeURIComponent(pending) : "portal.html";
    } catch (err) {
      renderLogin(portal, currentLang() === "en" ? "Login data could not be read." : "Data log masuk tidak dapat dibaca.");
    }
  });
}

async function bootLogin() {
  if (currentUser()) {
    window.location.replace("portal.html");
    return;
  }
  await loadI18n();
  const portal = await fetch("data/portal.json").then(function (res) { return res.json(); });
  renderLogin(portal, "");
}

bootLogin();
