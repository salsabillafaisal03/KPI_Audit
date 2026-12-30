(() => {
  const app = document.getElementById("app");
  const csrf = document.querySelector('meta[name="csrf-token"]')?.content || "";

  if (app && window.innerWidth >= 860 && localStorage.getItem("sidebar-collapsed") === "1") {
    app.classList.add("collapsed");
  }
  document.querySelector("[data-toggle-sidebar]")?.addEventListener("click", () => {
    if (window.innerWidth < 860) app?.classList.toggle("mobile-open");
    else {
      app?.classList.toggle("collapsed");
      localStorage.setItem("sidebar-collapsed", app?.classList.contains("collapsed") ? "1" : "0");
    }
  });
  document.querySelector("[data-close-sidebar]")?.addEventListener("click", () => app?.classList.remove("mobile-open"));
  document.querySelector("[data-toggle='cats']")?.addEventListener("click", () => {
    const box = document.getElementById("cats");
    const btn = document.querySelector("[data-toggle='cats']");
    if (app?.classList.contains("collapsed") && window.innerWidth >= 860) {
      app.classList.remove("collapsed");
      localStorage.setItem("sidebar-collapsed", "0");
    }
    const open = box ? !box.classList.contains("is-open") : false;
    box?.classList.toggle("is-open", open);
    btn?.classList.toggle("is-open", open);
    btn?.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.querySelector("[data-toggle='prestasi']")?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const box = document.getElementById("prestasi-sub");
    const wrap = document.querySelector(".nav-prestasi");
    const btn = document.querySelector("[data-toggle='prestasi']");
    const open = box ? !box.classList.contains("is-open") : false;
    box?.classList.toggle("is-open", open);
    wrap?.classList.toggle("is-open", open);
    btn?.setAttribute("aria-expanded", open ? "true" : "false");
  });

  document.querySelectorAll("[data-drop]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.getAttribute("data-drop");
      document.querySelectorAll(".drop-panel").forEach((p) => { if (p.id !== id) p.hidden = true; });
      const panel = document.getElementById(id);
      if (panel) panel.hidden = !panel.hidden;
    });
  });
  document.addEventListener("click", () => document.querySelectorAll(".drop-panel").forEach((p) => p.hidden = true));

  document.querySelectorAll("[data-open]").forEach((btn) => btn.addEventListener("click", () => {
    const el = document.getElementById(btn.getAttribute("data-open"));
    if (el) el.hidden = false;
  }));
  document.querySelectorAll("[data-close]").forEach((btn) => btn.addEventListener("click", () => {
    const el = document.getElementById(btn.getAttribute("data-close"));
    if (el) el.hidden = true;
  }));

  const pw = document.querySelector("[data-toggle-pw]");
  pw?.addEventListener("click", () => {
    const input = document.getElementById("password");
    if (!input) return;
    input.type = input.type === "password" ? "text" : "password";
  });
  document.querySelectorAll("[data-demo]").forEach((btn) => btn.addEventListener("click", () => {
    const id = document.getElementById("identifier");
    const pass = document.getElementById("password");
    if (id && pass) { id.value = btn.getAttribute("data-demo"); pass.value = "DemoJPM2026"; }
  }));

  const loginCarousel = document.querySelector("[data-login-carousel]");
  if (loginCarousel) {
    const slides = [...loginCarousel.querySelectorAll("[data-login-slide]")];
    const dots = [...loginCarousel.querySelectorAll("[data-login-dot]")];
    const pauseBtn = loginCarousel.querySelector("[data-login-pause]");
    const pauseIcon = loginCarousel.querySelector("[data-login-pause-icon]");
    const form = document.querySelector("[data-login-form]");
    const wait = 8000;
    let index = 0;
    let timer = 0;
    let userPaused = false;
    let typingPaused = false;
    const playSvg = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6.5v11l9-5.5z"/></svg>';
    const pauseSvg = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6v12M16 6v12"/></svg>';
    const restartProgress = () => {
      dots.forEach((dot) => { dot.classList.remove("is-running"); void dot.offsetWidth; });
      if (!userPaused && !typingPaused) dots[index]?.classList.add("is-running");
    };
    const show = (n) => {
      index = (n + slides.length) % slides.length;
      slides.forEach((slide, idx) => slide.classList.toggle("is-active", idx === index));
      dots.forEach((dot, idx) => dot.classList.toggle("is-active", idx === index));
      restartProgress();
    };
    const stop = () => { window.clearTimeout(timer); timer = 0; };
    const play = () => {
      stop();
      if (slides.length < 2 || userPaused || typingPaused) { restartProgress(); return; }
      restartProgress();
      timer = window.setTimeout(() => { show(index + 1); play(); }, wait);
    };
    const syncPauseUi = () => {
      loginCarousel.classList.toggle("is-paused", userPaused || typingPaused);
      if (pauseBtn) {
        pauseBtn.setAttribute("aria-pressed", userPaused ? "true" : "false");
        pauseBtn.setAttribute("aria-label", userPaused ? "Mainkan gambar latar" : "Jeda gambar latar");
      }
      if (pauseIcon) pauseIcon.innerHTML = userPaused ? playSvg : pauseSvg;
    };
    dots.forEach((dot) => dot.addEventListener("click", () => {
      show(Number(dot.getAttribute("data-login-dot") || 0));
      play();
    }));
    pauseBtn?.addEventListener("click", () => {
      userPaused = !userPaused;
      syncPauseUi();
      if (userPaused) { stop(); restartProgress(); }
      else play();
    });
    form?.addEventListener("focusin", () => { typingPaused = true; stop(); syncPauseUi(); restartProgress(); });
    form?.addEventListener("focusout", () => {
      window.setTimeout(() => {
        if (form.contains(document.activeElement)) return;
        typingPaused = false;
        syncPauseUi();
        play();
      }, 80);
    });
    syncPauseUi();
    show(0);
    play();
  }

  const clock = document.querySelector("[data-clock]");
  if (clock) {
    const tick = () => {
      const now = new Date();
      const date = now.toLocaleDateString("ms-MY", { day: "numeric", month: "long", year: "numeric" });
      const time = now.toLocaleTimeString("ms-MY", { hour: "numeric", minute: "2-digit", hour12: true });
      clock.textContent = date + "  |  " + time;
    };
    tick(); setInterval(tick, 1000);
  }

  const hero = document.querySelector("[data-hero-carousel]");
  if (hero) {
    const slides = [...hero.querySelectorAll("[data-hero-slide]")];
    const dots = [...hero.querySelectorAll("[data-hero-dot]")];
    const pauseBtn = hero.querySelector("[data-hero-pause]");
    const pauseIcon = hero.querySelector("[data-hero-pause-icon]");
    const motionOff = document.documentElement.dataset.motion === "off" || document.documentElement.dataset.motion === "reduced";
    const wait = 6000;
    let index = 0;
    let timer = 0;
    let hoverPaused = false;
    let userPaused = motionOff;
    const playSvg = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6.5v11l9-5.5z"/></svg>';
    const pauseSvg = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6v12M16 6v12"/></svg>';

    const restartProgress = () => {
      dots.forEach((dot) => {
        dot.classList.remove("is-running");
        void dot.offsetWidth;
      });
      if (!userPaused && !hoverPaused && !motionOff) dots[index]?.classList.add("is-running");
    };
    const show = (n) => {
      index = (n + slides.length) % slides.length;
      slides.forEach((slide, idx) => {
        const on = idx === index;
        slide.classList.toggle("is-active", on);
        slide.setAttribute("aria-hidden", on ? "false" : "true");
      });
      dots.forEach((dot, idx) => dot.classList.toggle("is-active", idx === index));
      hero.dataset.mood = slides[index]?.dataset.mood || "";
      restartProgress();
    };
    const stop = () => { window.clearTimeout(timer); timer = 0; };
    const play = () => {
      stop();
      if (slides.length < 2 || userPaused || hoverPaused || motionOff) {
        restartProgress();
        return;
      }
      restartProgress();
      timer = window.setTimeout(() => { show(index + 1); play(); }, wait);
    };
    const syncPauseUi = () => {
      const paused = userPaused || hoverPaused;
      hero.classList.toggle("is-paused", paused);
      if (pauseBtn) {
        pauseBtn.setAttribute("aria-pressed", userPaused ? "true" : "false");
        pauseBtn.setAttribute("aria-label", userPaused ? "Mainkan banner" : "Jeda banner");
      }
      if (pauseIcon) pauseIcon.innerHTML = userPaused ? playSvg : pauseSvg;
    };

    dots.forEach((dot) => dot.addEventListener("click", () => {
      show(Number(dot.getAttribute("data-hero-dot") || 0));
      play();
    }));
    pauseBtn?.addEventListener("click", () => {
      userPaused = !userPaused;
      syncPauseUi();
      if (userPaused) { stop(); restartProgress(); }
      else play();
    });
    hero.addEventListener("mouseenter", () => { hoverPaused = true; stop(); syncPauseUi(); restartProgress(); });
    hero.addEventListener("mouseleave", () => { hoverPaused = false; syncPauseUi(); play(); });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { stop(); }
      else play();
    });
    if (motionOff) {
      userPaused = true;
      hero.classList.add("is-paused");
    }
    syncPauseUi();
    show(0);
    play();
  }

  document.querySelectorAll("[data-count]").forEach((el) => {
    const end = Number(el.getAttribute("data-count") || 0);
    const suffix = el.getAttribute("data-suffix") || "";
    if (document.documentElement.dataset.motion === "off") { el.textContent = end + suffix; return; }
    let cur = 0;
    const step = Math.max(end / 28, 0.4);
    const t = setInterval(() => {
      cur = Math.min(end, cur + step);
      el.textContent = (Number.isInteger(end) ? Math.round(cur) : cur.toFixed(1)) + suffix;
      if (cur >= end) clearInterval(t);
    }, 24);
  });

  const search = document.querySelector("[data-search] input");
  const suggest = document.querySelector("[data-search] .suggest");
  let timer;
  search?.addEventListener("input", () => {
    clearTimeout(timer);
    const q = search.value.trim();
    if (!suggest) return;
    if (q.length < 2) { suggest.hidden = true; return; }
    timer = setTimeout(async () => {
      const res = await fetch("api-search.php?q=" + encodeURIComponent(q));
      const data = await res.json();
      suggest.innerHTML = (data.items || []).map((d) => `<a href="dokumen.php?id=${d.id}"><strong>${d.title}</strong><br><small>${d.category} Â· ${d.year} Â· ${d.version}</small></a>`).join("") + `<a href="carian.php?q=${encodeURIComponent(q)}">Lihat semua keputusan</a>`;
      suggest.hidden = false;
    }, 180);
  });

  const sizeCanvas = (canvas, cssH) => {
    const cssW = Math.max(canvas.clientWidth || 240, 240);
    canvas.style.width = "100%";
    canvas.style.height = cssH + "px";
    canvas.width = cssW * 2;
    canvas.height = cssH * 2;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);
    return { ctx, w: cssW, h: cssH };
  };
  const drawBars = (canvas, labels, values, colors) => {
    if (!canvas) return;
    const { ctx, w, h } = sizeCanvas(canvas, 220);
    const max = Math.max(100, ...values);
    const gap = 12;
    const bw = (w - 28) / values.length - gap;
    values.forEach((v, idx) => {
      const bh = (v / max) * (h - 28);
      const x = 16 + idx * (bw + gap);
      ctx.fillStyle = colors[idx % colors.length];
      ctx.fillRect(x, h - 16 - bh, bw, bh);
    });
  };
  const drawLine = (canvas, labels, values) => {
    if (!canvas) return;
    const { ctx, w, h } = sizeCanvas(canvas, 220);
    ctx.strokeStyle = "#D4AF37";
    ctx.lineWidth = 3;
    ctx.beginPath();
    values.forEach((v, idx) => {
      const x = 24 + idx * ((w - 48) / Math.max(values.length - 1, 1));
      const y = h - 28 - (v / 100) * (h - 48);
      idx ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    });
    ctx.stroke();
    ctx.fillStyle = "#64748b";
    ctx.font = "12px sans-serif";
    labels.forEach((lb, idx) => ctx.fillText(lb, 16 + idx * ((w - 48) / Math.max(labels.length - 1, 1)), h - 8));
  };
  const drawDonut = (canvas, values, colors) => {
    if (!canvas) return;
    const { ctx, w, h } = sizeCanvas(canvas, 220);
    const cx = w / 2, cy = h / 2, r = Math.min(w, h) / 2 - 28;
    const total = values.reduce((a, b) => a + b, 0) || 1;
    let a = -Math.PI / 2;
    values.forEach((v, idx) => {
      const slice = (v / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.strokeStyle = colors[idx];
      ctx.lineWidth = 18;
      ctx.arc(cx, cy, r, a, a + slice);
      ctx.stroke();
      a += slice;
    });
  };

  const kpiRoot = document.querySelector("[data-kpi]");
  const paintKpi = (data) => {
    if (!kpiRoot || !data) return;
    kpiRoot.querySelector("[data-kpi-total]").textContent = data.summary.total;
    kpiRoot.querySelector("[data-kpi-ok]").textContent = data.summary.achieved;
    kpiRoot.querySelector("[data-kpi-bad]").textContent = data.summary.notAchieved;
    kpiRoot.querySelector("[data-kpi-all]").textContent = data.summary.overall + "%";
    const bars = kpiRoot.querySelector("[data-kpi-bars]");
    if (bars) {
      bars.innerHTML = data.items.map((k) => {
        const color = k.status === "achieved" ? "#10B981" : k.status === "near" ? "#F59E0B" : k.status === "missed" ? "#EF4444" : "#94A3B8";
        return `<div class="kpi-row"><header><span>${k.code} â€“ ${k.name}</span><strong style="color:${color}">${k.value ?? "â€”"}%</strong></header><div class="bar"><span style="width:${Math.min(k.value || 0, 100)}%;background:${color}"></span></div><small>Sasaran ${k.target}% Â· Pemberat ${k.weight}</small></div>`;
      }).join("");
    }
    drawDonut(document.getElementById("donut"), [data.summary.achieved, data.summary.near, data.summary.missed], ["#10B981", "#F59E0B", "#EF4444"]);
    drawBars(document.getElementById("bars"), data.groups.map((g) => g.group), data.groups.map((g) => g.pencapaian), ["#2563EB", "#8B5CF6", "#06B6D4", "#10B981", "#F59E0B"]);
    const legend = kpiRoot.querySelector("[data-kpi-legend]");
    if (legend) legend.innerHTML = data.groups.map((g) => `<span>${g.group} Â· ${g.pencapaian}%</span>`).join("");
    drawLine(document.getElementById("trend"), data.trend.map((t) => t.year), data.trend.map((t) => t.pencapaian || 0));
    const stamp = kpiRoot.querySelector("[data-kpi-updated]");
    if (stamp) stamp.textContent = data.lastUpdated ? new Date(data.lastUpdated).toLocaleString("ms-MY") : "â€”";
  };
  if (kpiRoot) {
    const yearSel = document.getElementById("tahun");
    const load = async () => {
      const year = yearSel?.value || "";
      const res = await fetch("api-kpi.php?year=" + encodeURIComponent(year));
      paintKpi(await res.json());
    };
    yearSel?.addEventListener("change", load);
    load();
    setInterval(load, 4000);
  }

  document.querySelector("[data-toggle-share]")?.addEventListener("click", () => {
    const box = document.getElementById("tech-share");
    if (box) box.hidden = !box.hidden;
  });
  document.querySelectorAll("[data-focus-comment]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById("komen-" + btn.getAttribute("data-focus-comment"));
      input?.focus();
    });
  });

  document.querySelectorAll("[data-action]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const body = new FormData();
      body.set("csrf", csrf);
      body.set("action", btn.getAttribute("data-action"));
      body.set("id", btn.getAttribute("data-id") || "");
      const res = await fetch("api-action.php", { method: "POST", body });
      if (res.ok) location.reload();
    });
  });
})();
