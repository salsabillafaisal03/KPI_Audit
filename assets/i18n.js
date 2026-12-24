let I18N = { ms: {}, en: {} };

function currentLang() {
  const lang = localStorage.getItem("kpi_lang") || "ms";
  return lang === "en" ? "en" : "ms";
}

function setLang(lang) {
  localStorage.setItem("kpi_lang", lang === "en" ? "en" : "ms");
}

function t(key, replace) {
  const lang = currentLang();
  let text = (I18N[lang] && I18N[lang][key]) || (I18N.ms && I18N.ms[key]) || key;
  Object.keys(replace || {}).forEach(function (name) {
    text = text.replace("{" + name + "}", String(replace[name]));
  });
  return text;
}

async function loadI18n() {
  I18N = await fetch("assets/i18n-dict.json").then(function (res) { return res.json(); });
  document.documentElement.lang = currentLang() === "en" ? "en" : "ms";
}

function applyPrefs() {
  try {
    const prefs = JSON.parse(localStorage.getItem("kpi_prefs") || "{}") || {};
    const root = document.documentElement;
    root.dataset.font = prefs.font || "md";
    root.dataset.contrast = prefs.contrast || "normal";
    root.dataset.motion = prefs.motion || "full";
    root.dataset.density = prefs.density || "normal";
    root.dataset.ticker = prefs.ticker === "off" ? "off" : "on";
  } catch (err) {}
}

function highestKpiText(portal) {
  const kpi = portal.kpi || [];
  let max = 0;
  kpi.forEach(function (item) { max = Math.max(max, Number(item.skor) || 0); });
  const names = kpi.filter(function (item) { return Number(item.skor) === max; }).map(function (item) { return item.nama; });
  const joined = names.join(", ");
  const score = max.toFixed(2);
  if (currentLang() === "en") {
    return t("ticker_prefix") + " " + joined + " with a score of " + score + "%.";
  }
  return t("ticker_prefix") + " " + joined + " dengan skor " + score + "%.";
}

function logosHtml() {
  return `
    <div class="logo-row logo-row-dark">
      <figure>
        <img src="assets/kwp-logo-putih.png" alt="${t("ministry")}">
        <figcaption>${t("ministry")}</figcaption>
      </figure>
      <figure>
        <img src="assets/dbkl-logo.png" alt="${t("dbkl")}">
        <figcaption>${t("dbkl")}</figcaption>
      </figure>
    </div>
  `;
}

function langSwitchHtml() {
  const lang = currentLang();
  return `
    <div class="lang-switch" role="group" aria-label="${t("language")}">
      <a class="${lang === "ms" ? "active" : ""}" href="#" data-lang="ms">${t("lang.ms")}</a>
      <a class="${lang === "en" ? "active" : ""}" href="#" data-lang="en">${t("lang.en")}</a>
    </div>
  `;
}

function searchFormHtml(query, actionHash) {
  return `
    <form class="portal-search" id="portal-search-form" role="search">
      <label class="sr-only" for="portal-search-q">${t("search")}</label>
      <input id="portal-search-q" type="search" name="q" value="${String(query || "").replace(/"/g, "&quot;")}" placeholder="${t("search_placeholder")}">
      <button type="submit">${t("search")}</button>
    </form>
  `;
}

function tickerHtml(portal) {
  const text = highestKpiText(portal);
  return `
    <div class="ticker" data-ticker>
      <span class="ticker-label">KPI</span>
      <div class="ticker-track"><p>${text} &nbsp;&nbsp;•&nbsp;&nbsp; ${text}</p></div>
    </div>
  `;
}

function bindLangSwitch(onChange) {
  document.querySelectorAll("[data-lang]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      setLang(link.getAttribute("data-lang"));
      if (typeof onChange === "function") onChange();
      else window.location.reload();
    });
  });
}

applyPrefs();
