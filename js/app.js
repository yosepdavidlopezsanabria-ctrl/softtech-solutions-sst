/* ==========================================================================
   SoftTech Solutions — Interactividad del Portal SST
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.SOFTTECH_DATA;

  /* ---------------- Icon Helper (Reference Stroke Style) ---------------- */
  const ICON_PATHS = {
    shield: "M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10ZM9 12l2 2 4-4",
    grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
    matrix: "M3 4h18v16H3zM3 9h18M3 14h18M9 9v11",
    image: "M3 4h18v16H3zM3 17l5-5 4 4 3-3 6 6M16 8h.01",
    play: "M8 4v16l13-8L8 4Z",
    cube: "M12 2 3 7v10l9 5 9-5V7l-9-5ZM3 7l9 5 9-5m-9 5v10",
    activity: "M2 12h5l3-8 4 16 3-8h5",
    clock: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2",
    desk: "M3 4h18v12H3zM12 16v4m-4 0h8",
    book: "M12 5v16M12 5C9 3 6 3 3 4v15c3-1 6-1 9 2 3-3 6-3 9-2V4c-3-1-6-1-9 1Z",
    scale: "M12 3v18M5 8h14M7 8l-3 7h6l-3-7ZM17 8l-3 7h6l-3-7ZM8 21h8",
    check: "M20 11v9H4V4h12M8 11l4 4 9-10",
    moon: "M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z",
    sun: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z",
    menu: "M3 6h18M3 12h18M3 18h18",
    close: "m5 5 14 14M19 5 5 19",
    arrow: "M4 12h16m-6-6 6 6-6 6",
    chevron: "m9 6 6 6-6 6",
    hazard: "M12 3 2 21h20L12 3Zm0 6v4m0 4h.01",
    search: "M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-2 5 6 6",
    download: "M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
    person: "M15 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm-3 4v6m-7-4 7-2 7 2m-7 4-5 7m5-7 5 7",
    hand: "M7 11V5a1 1 0 0 1 2 0v6-8a1 1 0 0 1 2 0v8-8a1 1 0 0 1 2 0v8-5a1 1 0 0 1 2 0v8l2-3a2 2 0 0 1 3 2l-3 6a5 5 0 0 1-5 3H9l-5-7a2 2 0 0 1 3-2l1 1",
    expand: "M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6",
    pin: "M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Zm0-8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
    file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6ZM14 2v6h6"
  };

  function iconSvg(name, size = 18) {
    const d = ICON_PATHS[name] || ICON_PATHS.shield;
    return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0"><path d="${d}"/></svg>`;
  }

  function normalizeText(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase()
      .trim();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function exportCsv(filename, rows) {
    const csv = rows
      .map((row) =>
        row
          .map((cell) => {
            const safe = /^[\t\r\n ]*[=+\-@]/.test(String(cell)) ? "'" + cell : String(cell);
            return `"${safe.replaceAll('"', '""')}"`;
          })
          .join(",")
      )
      .join("\r\n");
    const blob = new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function readSession(key, fallback) {
    try {
      const raw = sessionStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeSession(key, val) {
    try {
      sessionStorage.setItem(key, JSON.stringify(val));
    } catch {
      /* ignore storage restrictions */
    }
  }

  function riskBadge(level) {
    const cls = level === "Alto" ? "badge-high" : level === "Medio" ? "badge-med" : "badge-low";
    return `<span class="badge ${cls}">${escapeHtml(level)}</span>`;
  }

  /* ---------------- Theme & Navigation ---------------- */
  function initTheme() {
    const btn = document.getElementById("theme-toggle");
    let dark = readSession("sst-theme-dark", false);

    const apply = () => {
      document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
      btn.setAttribute("aria-pressed", String(dark));
      btn.setAttribute("aria-label", dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
      btn.innerHTML = iconSvg(dark ? "sun" : "moon", 18);
      writeSession("sst-theme-dark", dark);
    };

    apply();
    btn.addEventListener("click", () => {
      dark = !dark;
      apply();
    });
  }

  function initNavigation() {
    const sections = Array.from(document.querySelectorAll("main > section[id]"));
    const navLinks = Array.from(document.querySelectorAll("[data-nav-target]"));
    const mobileMenu = document.getElementById("menu-movil");
    const mobileToggle = document.getElementById("mobile-menu-btn");
    const header = document.getElementById("site-header");

    const setMenuOpen = (open) => {
      mobileMenu.hidden = !open;
      mobileToggle.setAttribute("aria-expanded", String(open));
      mobileToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      mobileToggle.innerHTML = iconSvg(open ? "close" : "menu", 19);
    };

    mobileToggle.addEventListener("click", () => setMenuOpen(mobileMenu.hidden));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !mobileMenu.hidden) {
        setMenuOpen(false);
        mobileToggle.focus();
      }
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (!mobileMenu.hidden) setMenuOpen(false);
      });
    });

    let rafId = 0;
    const updateActive = () => {
      const threshold = (header ? header.getBoundingClientRect().bottom : 110) + 56;
      let current = sections[0]?.id || "inicio";
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= threshold) {
          current = sec.id;
        }
      }
      navLinks.forEach((el) => {
        if (el.dataset.navTarget === current) {
          el.setAttribute("aria-current", "location");
        } else {
          el.removeAttribute("aria-current");
        }
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActive);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateActive();
  }

  /* ---------------- Dashboard Charts (#inicio) ---------------- */
  let setMatrixFilterExternal = () => {};

  function initDashboardCharts() {
    const levelCounts = DATA.riskLevels.map(
      (lvl) => DATA.hazards.filter((h) => h[4] === lvl).length
    );
    const total = DATA.hazards.length;
    const colors = ["#ef6973", "#e7a63b", "#24b48b"];
    const circumference = 2 * Math.PI * 51; // 320.44

    const donutSvg = document.getElementById("donut-chart-svg");
    const donutTotal = document.getElementById("donut-total");
    const donutLegend = document.getElementById("donut-legend");

    donutTotal.textContent = String(total);

    let offset = 0;
    let arcs = `<circle cx="64" cy="64" r="51" stroke="var(--ui-line)" stroke-width="13" fill="none" />`;
    levelCounts.forEach((cnt, idx) => {
      const seg = (cnt / total) * circumference;
      arcs += `<circle cx="64" cy="64" r="51" fill="none" stroke="${colors[idx]}" stroke-width="13" stroke-dasharray="${Math.max(0, seg - 4)} ${circumference - seg + 4}" stroke-dashoffset="${-offset}" />`;
      offset += seg;
    });
    donutSvg.innerHTML = arcs;

    donutLegend.innerHTML = DATA.riskLevels
      .map(
        (lvl, idx) => `
      <button type="button" class="legend-btn" data-filter-level="${lvl}">
        <span class="legend-dot" style="background:${colors[idx]}"></span>
        <span class="legend-name">${lvl}</span>
        <strong>${levelCounts[idx]}</strong>
        <span class="legend-pct">${Math.round((levelCounts[idx] / total) * 100)}%</span>
      </button>`
      )
      .join("");

    donutLegend.querySelectorAll("[data-filter-level]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setMatrixFilterExternal({ level: btn.dataset.filterLevel, area: "" });
        document.getElementById("matriz")?.scrollIntoView({ behavior: "smooth" });
      });
    });

    const areaCounts = DATA.areas.map(
      (area) => DATA.hazards.filter((h) => h[2] === area).length
    );
    const maxArea = Math.max(...areaCounts, 1);
    const barColors = ["#3478f6", "#16a673", "#e7a63b", "#8066dc"];
    const areaBars = document.getElementById("area-bars-list");

    areaBars.innerHTML = DATA.areas
      .map(
        (area, idx) => `
      <button type="button" class="area-bar-btn" data-filter-area="${area}">
        <span class="area-bar-head">
          <span>${area}</span>
          <strong>${areaCounts[idx]}</strong>
        </span>
        <span class="area-bar-track">
          <span class="area-bar-fill" style="width:${(areaCounts[idx] / maxArea) * 100}%;background:${barColors[idx]}"></span>
        </span>
      </button>`
      )
      .join("");

    areaBars.querySelectorAll("[data-filter-area]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setMatrixFilterExternal({ area: btn.dataset.filterArea, level: "" });
        document.getElementById("matriz")?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  /* ---------------- Requirement 2: Cargos de la Empresa (#cargos) ---------------- */
  function initOrgSection() {
    let viewMode = "areas"; // 'areas' | 'hierarchy'
    let selectedArea = "Todas";
    let selectedLevel = "Todos";

    const areaPillsEl = document.getElementById("org-area-pills");
    const levelSelectEl = document.getElementById("org-level-select");
    const contentEl = document.getElementById("org-content");
    const statusEl = document.getElementById("org-filter-status");
    const viewButtons = Array.from(document.querySelectorAll("[data-org-view]"));
    const committeesEl = document.getElementById("sst-committees-grid");

    // Populate level filter
    DATA.hierarchyLevels.forEach((lvl) => {
      const opt = document.createElement("option");
      opt.value = lvl.id;
      opt.textContent = lvl.id;
      levelSelectEl.appendChild(opt);
    });

    // Populate area filter pills
    const areaOptions = ["Todas", ...DATA.areaProfiles.map((a) => a.name)];
    const renderAreaPills = () => {
      areaPillsEl.innerHTML = areaOptions
        .map((area) => {
          const count =
            area === "Todas"
              ? DATA.company.totalWorkers
              : DATA.areaProfiles
                  .find((a) => a.name === area)
                  .roles.reduce((acc, r) => acc + r.count, 0);
          return `<button type="button" class="btn btn-secondary" aria-pressed="${selectedArea === area}" data-org-area="${area}">${area} <span style="opacity:.7">(${count})</span></button>`;
        })
        .join("");

      areaPillsEl.querySelectorAll("[data-org-area]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedArea = btn.dataset.orgArea;
          renderAreaPills();
          renderOrgContent();
        });
      });
    };

    const renderOrgContent = () => {
      const filteredAreas = DATA.areaProfiles
        .filter((a) => selectedArea === "Todas" || a.name === selectedArea)
        .map((a) => ({
          ...a,
          roles: a.roles.filter((r) => selectedLevel === "Todos" || r.level === selectedLevel)
        }))
        .filter((a) => a.roles.length > 0);

      const visibleWorkers = filteredAreas.reduce(
        (sum, a) => sum + a.roles.reduce((s, r) => s + r.count, 0),
        0
      );
      const visibleRoles = filteredAreas.reduce((sum, a) => sum + a.roles.length, 0);

      statusEl.textContent = `Mostrando ${visibleWorkers} de ${DATA.company.totalWorkers} colaboradores en ${visibleRoles} cargos.`;

      if (!filteredAreas.length) {
        contentEl.innerHTML = `<div class="card" style="padding:1.4rem;color:var(--ui-muted);font-size:0.9rem;">No hay cargos que coincidan con el área y nivel seleccionados.</div>`;
        return;
      }

      if (viewMode === "areas") {
        contentEl.innerHTML = `<div class="org-areas-grid fade-in">${filteredAreas
          .map((area) => {
            const areaCount = area.roles.reduce((s, r) => s + r.count, 0);
            const pct = Math.round((areaCount / DATA.company.totalWorkers) * 100);
            return `
            <article class="card area-dept-card">
              <div class="area-dept-header">
                <div>
                  <h3 class="area-dept-title">${escapeHtml(area.label)}</h3>
                  <p class="area-dept-meta">${escapeHtml(area.location)}</p>
                </div>
                <span class="area-headcount-pill tone-${area.tone}">${areaCount} personas · ${pct}%</span>
              </div>
              <ul class="roles-list">
                ${area.roles
                  .map(
                    (role) => `
                  <li class="role-row">
                    <div class="role-row-top">
                      <h4 class="role-name">${escapeHtml(role.title)}</h4>
                      <span class="role-count">${role.count} ${role.count === 1 ? "colaborador" : "colaboradores"}</span>
                    </div>
                    <p class="role-desc">${escapeHtml(role.functions)}</p>
                    <div class="role-tags">
                      <span class="badge badge-surface">${escapeHtml(role.level)}</span>
                      <span class="badge badge-surface">${escapeHtml(role.modality)}</span>
                      <span class="badge badge-surface">ARL ${escapeHtml(role.arl)}</span>
                      ${role.committee ? `<span class="badge tone-blue">${escapeHtml(role.committee)}</span>` : ""}
                      ${role.risks.map((rk) => `<span class="badge badge-med">${escapeHtml(rk)}</span>`).join("")}
                    </div>
                  </li>`
                  )
                  .join("")}
              </ul>
            </article>`;
          })
          .join("")}</div>`;
      } else {
        // Hierarchy view
        const flatRoles = filteredAreas.flatMap((a) =>
          a.roles.map((r) => ({ ...r, areaName: a.name, areaTone: a.tone }))
        );
        const tiers = DATA.hierarchyLevels
          .map((tier) => ({
            ...tier,
            roles: flatRoles.filter((r) => r.level === tier.id)
          }))
          .filter((t) => t.roles.length > 0);

        contentEl.innerHTML = `<div class="org-hierarchy-levels fade-in">${tiers
          .map((tier) => {
            const tierCount = tier.roles.reduce((s, r) => s + r.count, 0);
            return `
            <section class="card hierarchy-tier">
              <div class="hierarchy-tier-head">
                <div>
                  <h3 class="hierarchy-tier-title">
                    <span class="hierarchy-tier-num tone-${tier.tone}">N${tier.order}</span>
                    Nivel ${escapeHtml(tier.id)}
                  </h3>
                  <p class="area-dept-meta">${escapeHtml(tier.description)}</p>
                </div>
                <span class="area-headcount-pill tone-${tier.tone}">${tierCount} ${tierCount === 1 ? "trabajador" : "trabajadores"}</span>
              </div>
              <div class="hierarchy-nodes">
                ${tier.roles
                  .map(
                    (role) => `
                  <article class="hierarchy-node">
                    <div class="role-row-top">
                      <h4 class="role-name">${escapeHtml(role.title)}</h4>
                      <span class="role-count">${role.count}</span>
                    </div>
                    <p class="role-desc">${escapeHtml(role.functions)}</p>
                    <div class="role-tags">
                      <span class="badge tone-${role.areaTone}">${escapeHtml(role.areaName)}</span>
                      <span class="badge badge-surface">${escapeHtml(role.modality)}</span>
                      ${role.committee ? `<span class="badge tone-blue">${escapeHtml(role.committee)}</span>` : ""}
                    </div>
                  </article>`
                  )
                  .join("")}
              </div>
            </section>`;
          })
          .join("")}</div>`;
      }
    };

    viewButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        viewMode = btn.dataset.orgView;
        viewButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        renderOrgContent();
      });
    });

    levelSelectEl.addEventListener("change", () => {
      selectedLevel = levelSelectEl.value;
      renderOrgContent();
    });

    // Render SST governance committees
    committeesEl.innerHTML = DATA.sstCommittees
      .map(
        (c) => `
      <article class="card governance-card">
        <span class="badge tone-${c.tone}">${escapeHtml(c.badge)}</span>
        <h3>${escapeHtml(c.title)}</h3>
        <p>${escapeHtml(c.description)}</p>
        <div class="governance-meta">${escapeHtml(c.meta)}</div>
      </article>`
      )
      .join("");

    renderAreaPills();
    renderOrgContent();
  }

  /* ---------------- Requirement 3: Sección de Video (#video) ---------------- */
  function initVideoSection() {
    const video = document.getElementById("caso07-video");
    const errorBox = document.getElementById("video-error-box");
    const chaptersEl = document.getElementById("video-chapters");
    const speedBtns = Array.from(document.querySelectorAll("[data-video-speed]"));
    const timeStatus = document.getElementById("video-time-status");

    chaptersEl.innerHTML = DATA.videoChapters
      .map(
        (ch, idx) => `
      <button type="button" class="chapter-btn" data-chapter-idx="${idx}" data-chapter-time="${ch.time}" aria-current="${idx === 0 ? "true" : "false"}">
        <span class="chapter-time">${ch.label}</span>
        <span>
          <span class="chapter-name">${escapeHtml(ch.title)}</span>
          <span class="chapter-sub">${escapeHtml(ch.subtitle)}</span>
        </span>
      </button>`
      )
      .join("");

    const chapterBtns = Array.from(chaptersEl.querySelectorAll(".chapter-btn"));

    const highlightChapter = (currentTime) => {
      let activeIdx = 0;
      DATA.videoChapters.forEach((ch, idx) => {
        if (currentTime >= ch.time - 0.3) activeIdx = idx;
      });
      chapterBtns.forEach((btn, idx) => {
        btn.setAttribute("aria-current", idx === activeIdx ? "true" : "false");
      });
    };

    const formatTime = (sec) => {
      const s = Math.max(0, Math.floor(sec || 0));
      const m = Math.floor(s / 60);
      const r = s % 60;
      return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
    };

    chapterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = Number(btn.dataset.chapterTime);
        if (video) {
          video.currentTime = target;
          video.play().catch(() => {});
          highlightChapter(target);
        }
      });
    });

    speedBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const rate = Number(btn.dataset.videoSpeed);
        if (video) video.playbackRate = rate;
        speedBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      });
    });

    if (video) {
      video.addEventListener("timeupdate", () => {
        highlightChapter(video.currentTime);
        if (timeStatus) {
          timeStatus.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration || 70)}`;
        }
      });

      video.addEventListener("loadedmetadata", () => {
        if (timeStatus) {
          timeStatus.textContent = `00:00 / ${formatTime(video.duration || 70)}`;
        }
      });

      video.addEventListener("error", () => {
        video.hidden = true;
        if (errorBox) errorBox.hidden = false;
      });
    }
  }

  /* ---------------- Requirement 4: Planos como Modelos 3D en Blender (.GLB) ---------------- */
  function initPlanos3D() {
    let activeIdx = 0;
    let altAngleActive = false;

    const canvasWrap = document.getElementById("blender-canvas-wrap");
    const labelsWrap = document.getElementById("blender-labels-overlay");
    const statusEl = document.getElementById("blender-loading-status");

    const hudModelPill = document.getElementById("blender-hud-pill");
    const btnResetCam = document.getElementById("blender-reset-cam");
    const btnAltCam = document.getElementById("blender-alt-cam");
    const btnFullscreen = document.getElementById("blender-fullscreen");

    const counterEl = document.getElementById("model-counter");
    const titleEl = document.getElementById("model-title");
    const catEl = document.getElementById("model-category");
    const specFormat = document.getElementById("spec-format");
    const specGeometry = document.getElementById("spec-geometry");
    const specArea = document.getElementById("spec-area");
    const specNorm = document.getElementById("spec-norm");
    const improvementEl = document.getElementById("model-improvement");
    const highlightsEl = document.getElementById("model-highlights");
    const downloadGlb = document.getElementById("model-download-glb");
    const thumbsEl = document.getElementById("model-thumbs-list");
    const prevBtn = document.getElementById("model-prev-btn");
    const nextBtn = document.getElementById("model-next-btn");

    const viewer = new window.SoftTechBlenderViewer(canvasWrap, labelsWrap, statusEl);

    const renderThumbs = () => {
      thumbsEl.innerHTML = DATA.blenderModels
        .map(
          (m, idx) => `
        <li>
          <button type="button" class="render-thumb-btn" aria-pressed="${idx === activeIdx}" data-model-idx="${idx}">
            <div class="render-thumb-media">
              <img src="${m.thumb}" alt="Vista previa Blender modelo ${m.code}: ${escapeHtml(m.title)}" loading="lazy" />
              <span class="render-thumb-num">${m.code}</span>
              <span class="render-thumb-badge">3D · GLB</span>
            </div>
            <div class="render-thumb-caption">
              <strong>${escapeHtml(m.title)}</strong>
              <span>${escapeHtml(m.category.split("·")[0].trim())}</span>
            </div>
          </button>
        </li>`
        )
        .join("");

      thumbsEl.querySelectorAll("[data-model-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectModel(Number(btn.dataset.modelIdx));
        });
      });
    };

    const selectModel = (idx) => {
      activeIdx = (idx + DATA.blenderModels.length) % DATA.blenderModels.length;
      altAngleActive = false;
      btnAltCam.setAttribute("aria-pressed", "false");
      btnAltCam.textContent = activeIdx === 0 ? "Vista isométrica" : "Vista cenital";

      const m = DATA.blenderModels[activeIdx];
      counterEl.textContent = `MODELO 3D BLENDER ${m.code} / 0${DATA.blenderModels.length}`;
      titleEl.textContent = m.title;
      catEl.textContent = m.category;
      specFormat.textContent = "Blender 4.2 · GLB PBR";
      specGeometry.textContent = "Cargando malla…";
      specArea.textContent = m.sizeLabel;
      specNorm.textContent = m.norm;
      improvementEl.textContent = m.improvement;
      highlightsEl.innerHTML = m.highlights
        .map((h) => `<span class="badge badge-surface">${escapeHtml(h)}</span>`)
        .join("");
      downloadGlb.href = m.file;
      downloadGlb.setAttribute("download", `softtech-${m.code}-${m.id}.glb`);
      hudModelPill.innerHTML = `${iconSvg("cube", 14)} Blender 4.2 · ${escapeHtml(m.file.split("/").pop())}`;

      renderThumbs();

      viewer.loadModel(m, ({ meshes, triangles }) => {
        specGeometry.textContent = `${meshes} piezas · ${triangles.toLocaleString("es-CO")} triángulos`;
      });
    };

    prevBtn.addEventListener("click", () => selectModel(activeIdx - 1));
    nextBtn.addEventListener("click", () => selectModel(activeIdx + 1));

    btnResetCam.addEventListener("click", () => {
      altAngleActive = false;
      btnAltCam.setAttribute("aria-pressed", "false");
      viewer.resetCamera();
    });

    btnAltCam.addEventListener("click", () => {
      altAngleActive = !altAngleActive;
      btnAltCam.setAttribute("aria-pressed", String(altAngleActive));
      viewer.toggleAltCamera(altAngleActive);
    });

    btnFullscreen.addEventListener("click", () => {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      } else if (canvasWrap.requestFullscreen) {
        canvasWrap.requestFullscreen().catch(() => {});
      }
    });

    document.querySelectorAll("[data-blender-layer]").forEach((chk) => {
      chk.addEventListener("change", () => {
        viewer.setLayer(chk.dataset.blenderLayer, chk.checked);
      });
    });

    // Inicializar directamente el primer modelo 3D real de Blender
    selectModel(0);
  }

  /* ---------------- Matriz de Peligros (#matriz) ---------------- */
  function initHazardMatrix() {
    const searchInput = document.getElementById("matrix-search");
    const levelSelect = document.getElementById("matrix-level");
    const areaSelect = document.getElementById("matrix-area");
    const classSelect = document.getElementById("matrix-class");
    const countEl = document.getElementById("matrix-count");
    const tbody = document.getElementById("matrix-tbody");
    const emptyEl = document.getElementById("matrix-empty");
    const clearBtn = document.getElementById("matrix-clear");
    const exportBtn = document.getElementById("matrix-export");

    DATA.riskLevels.forEach((lvl) => {
      const o = document.createElement("option");
      o.value = lvl;
      o.textContent = lvl;
      levelSelect.appendChild(o);
    });
    DATA.areas.forEach((area) => {
      const o = document.createElement("option");
      o.value = area;
      o.textContent = area;
      areaSelect.appendChild(o);
    });
    [...new Set(DATA.hazards.map((h) => h[3]))].forEach((cls) => {
      const o = document.createElement("option");
      o.value = cls;
      o.textContent = cls;
      classSelect.appendChild(o);
    });

    let currentFiltered = DATA.hazards;

    const render = () => {
      const q = normalizeText(searchInput.value);
      const lvl = levelSelect.value;
      const area = areaSelect.value;
      const cls = classSelect.value;

      currentFiltered = DATA.hazards.filter(
        (h) =>
          (!lvl || h[4] === lvl) &&
          (!area || h[2] === area) &&
          (!cls || h[3] === cls) &&
          normalizeText([h[0], h[1], h[5]].join(" ")).includes(q)
      );

      countEl.textContent = `${currentFiltered.length} de ${DATA.hazards.length} peligros`;
      exportBtn.disabled = currentFiltered.length === 0;
      emptyEl.hidden = currentFiltered.length > 0;

      tbody.innerHTML = currentFiltered
        .map(
          (row) => `
        <tr>
          <td style="font-weight:600">${escapeHtml(row[0])}</td>
          <td>${escapeHtml(row[1])}</td>
          <td>${escapeHtml(row[2])}</td>
          <td>${escapeHtml(row[3])}</td>
          <td>${riskBadge(row[4])}</td>
          <td>${escapeHtml(row[5])}</td>
        </tr>`
        )
        .join("");
    };

    setMatrixFilterExternal = ({ level = "", area = "" }) => {
      levelSelect.value = level;
      areaSelect.value = area;
      classSelect.value = "";
      searchInput.value = "";
      render();
    };

    [searchInput, levelSelect, areaSelect, classSelect].forEach((el) =>
      el.addEventListener("input", render)
    );

    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      levelSelect.value = "";
      areaSelect.value = "";
      classSelect.value = "";
      render();
    });

    exportBtn.addEventListener("click", () => {
      exportCsv("matriz-peligros-softtech.csv", [DATA.hazardColumns, ...currentFiltered]);
    });

    render();
  }

  /* ---------------- Galería Interactiva Antes / Después (#galeria) ---------------- */
  function initBeforeAfterGallery() {
    const cases = DATA.galleryCases || [];
    if (!cases.length) return;

    const searchInput = document.getElementById("gallery-search");
    const areaSelect = document.getElementById("gallery-area");
    const levelSelect = document.getElementById("gallery-level");
    const countEl = document.getElementById("gallery-count");
    const clearBtn = document.getElementById("gallery-clear");
    const stageEl = document.getElementById("gallery-stage");
    const gridEl = document.getElementById("gallery-grid");
    const emptyEl = document.getElementById("gallery-empty");
    const toggleAllBtn = document.getElementById("gallery-toggle-all");

    // Stage comparator elements
    const stageComp = document.getElementById("ba-stage-comparator");
    const stageAfter = document.getElementById("ba-stage-after");
    const stageBefore = document.getElementById("ba-stage-before");
    const stageRange = document.getElementById("ba-stage-range");
    const stageModeBtns = Array.from(document.querySelectorAll("[data-ba-mode]"));
    const stageCode = document.getElementById("stage-case-code");
    const stageBadge = document.getElementById("stage-case-badge");
    const stageTitle = document.getElementById("stage-case-title");
    const stageMeta = document.getElementById("stage-case-meta");
    const stageBeforeDesc = document.getElementById("stage-before-desc");
    const stageAfterDesc = document.getElementById("stage-after-desc");
    const stageRel = document.getElementById("stage-relevance");
    const stagePrev = document.getElementById("stage-prev-btn");
    const stageNext = document.getElementById("stage-next-btn");
    const openModalBtn = document.getElementById("gallery-open-modal");

    // Modal elements
    const modal = document.getElementById("gallery-lightbox");
    const modalComp = document.getElementById("ba-modal-comparator");
    const modalAfter = document.getElementById("ba-modal-after");
    const modalBefore = document.getElementById("ba-modal-before");
    const modalRange = document.getElementById("ba-modal-range");
    const modalModeBtns = Array.from(document.querySelectorAll("[data-modal-ba-mode]"));
    const modalCode = document.getElementById("glb-code");
    const modalTitle = document.getElementById("glb-title");
    const modalBeforeDesc = document.getElementById("glb-before-desc");
    const modalAfterDesc = document.getElementById("glb-after-desc");
    const modalRel = document.getElementById("glb-relevance");
    const modalClose = document.getElementById("glb-close");
    const modalPrev = document.getElementById("glb-prev");
    const modalNext = document.getElementById("glb-next");

    DATA.areas.forEach((a) => {
      const opt = document.createElement("option");
      opt.value = a;
      opt.textContent = a;
      areaSelect.appendChild(opt);
    });
    DATA.riskLevels.forEach((l) => {
      const opt = document.createElement("option");
      opt.value = l;
      opt.textContent = l;
      levelSelect.appendChild(opt);
    });

    let filtered = [...cases];
    let activeId = cases[0].id;
    let showAll = false;
    const cardPhases = {}; // id -> 'antes' | 'despues'

    const setComparatorPos = (compEl, rangeEl, modeBtns, pos, modeName) => {
      compEl.style.setProperty("--pos", `${pos}%`);
      rangeEl.value = String(pos);
      const isSolo = pos === 0 || pos === 100;
      compEl.classList.toggle("ba-comparator--solo", isSolo);
      const computedMode = modeName || (pos >= 98 ? "antes" : pos <= 2 ? "despues" : "comparar");
      modeBtns.forEach((b) => {
        const key = b.dataset.baMode || b.dataset.modalBaMode;
        b.setAttribute("aria-pressed", String(key === computedMode));
      });
    };

    const getActiveItem = () => {
      return filtered.find((c) => c.id === activeId) || filtered[0] || cases[0];
    };

    const syncStage = () => {
      if (!filtered.length) {
        stageEl.hidden = true;
        return;
      }
      stageEl.hidden = false;
      const item = getActiveItem();
      activeId = item.id;
      const idxInFiltered = filtered.findIndex((c) => c.id === item.id);

      stageBefore.src = item.beforeImg;
      stageBefore.alt = `Antes (${item.title}): ${item.beforeDesc}`;
      stageAfter.src = item.afterImg;
      stageAfter.alt = `Después (${item.title}): ${item.afterDesc}`;
      stageCode.textContent = `CASO ${item.code} / ${String(cases.length).padStart(2, "0")}`;
      stageBadge.innerHTML = riskBadge(item.level);
      stageTitle.textContent = item.title;
      stageMeta.textContent = `${item.area} · ${item.category} · ${idxInFiltered + 1} de ${filtered.length} filtrados`;
      stageBeforeDesc.textContent = item.beforeDesc;
      stageAfterDesc.textContent = item.afterDesc;
      stageRel.innerHTML = `<strong>Por qué es relevante:</strong> ${escapeHtml(item.relevance)}`;

      setComparatorPos(stageComp, stageRange, stageModeBtns, 50, "comparar");

      if (modal.open) {
        syncModal();
      }
    };

    const syncModal = () => {
      const item = getActiveItem();
      modalBefore.src = item.beforeImg;
      modalBefore.alt = `Antes (${item.title}): ${item.beforeDesc}`;
      modalAfter.src = item.afterImg;
      modalAfter.alt = `Después (${item.title}): ${item.afterDesc}`;
      modalCode.textContent = `CASO ${item.code} / ${String(cases.length).padStart(2, "0")} · ${item.area} · ${item.category}`;
      modalTitle.textContent = item.title;
      modalBeforeDesc.textContent = item.beforeDesc;
      modalAfterDesc.textContent = item.afterDesc;
      modalRel.innerHTML = `<strong>Por qué es relevante:</strong> ${escapeHtml(item.relevance)}`;
      setComparatorPos(modalComp, modalRange, modalModeBtns, 50, "comparar");
    };

    const stepCase = (delta) => {
      if (!filtered.length) return;
      const curIdx = Math.max(0, filtered.findIndex((c) => c.id === activeId));
      const nextIdx = (curIdx + delta + filtered.length) % filtered.length;
      activeId = filtered[nextIdx].id;
      syncStage();
      renderGrid();
    };

    const renderGrid = () => {
      const hasFilters = Boolean(searchInput.value.trim() || areaSelect.value || levelSelect.value);
      const visible = showAll || hasFilters ? filtered : filtered.slice(0, 6);

      countEl.textContent = `Mostrando ${visible.length} de ${filtered.length} casos encontrados (${cases.length} en total)`;
      emptyEl.hidden = filtered.length > 0;
      toggleAllBtn.hidden = hasFilters || filtered.length <= 6;
      toggleAllBtn.setAttribute("aria-expanded", String(showAll));
      toggleAllBtn.textContent = showAll ? "Mostrar menos casos" : `Ver los ${filtered.length} casos`;

      gridEl.innerHTML = visible
        .map((item) => {
          const phase = cardPhases[item.id] || "antes";
          const imgSrc = phase === "antes" ? item.beforeImg : item.afterImg;
          const desc = phase === "antes" ? item.beforeDesc : item.afterDesc;
          return `
          <article class="card card-interactive gallery-card" data-selected="${item.id === activeId}">
            <button type="button" class="gallery-card-media-btn" data-select-case="${item.id}" aria-label="Comparar caso ${item.code}: ${escapeHtml(item.title)}">
              <img class="gallery-card-img" src="${imgSrc}" alt="${phase === "antes" ? "Antes" : "Después"}: ${escapeHtml(item.title)}" loading="lazy" />
              <span class="gallery-card-expand">${iconSvg("expand", 13)} Comparar</span>
            </button>

            <div class="gallery-card-body">
              <div class="gallery-card-controls">
                <div class="segmented-group" role="group" aria-label="Alternar antes o después para ${escapeHtml(item.title)}">
                  <button type="button" class="segmented-btn" style="min-height:30px;padding:0 0.65rem;font-size:0.76rem" data-card-phase="${item.id}:antes" aria-pressed="${phase === "antes"}">Antes</button>
                  <button type="button" class="segmented-btn" style="min-height:30px;padding:0 0.65rem;font-size:0.76rem" data-card-phase="${item.id}:despues" aria-pressed="${phase === "despues"}">Después</button>
                </div>
                <span class="render-counter" style="font-size:0.74rem">#${item.code}</span>
              </div>

              <div class="gallery-card-title-row">
                <h3 class="gallery-card-title">${escapeHtml(item.title)}</h3>
                ${riskBadge(item.level)}
              </div>
              <p class="gallery-card-meta">${escapeHtml(item.area)} · ${escapeHtml(item.category)}</p>
              <p class="gallery-card-desc">${escapeHtml(desc)}</p>
            </div>
          </article>`;
        })
        .join("");

      gridEl.querySelectorAll("[data-card-phase]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const [idStr, ph] = btn.dataset.cardPhase.split(":");
          cardPhases[Number(idStr)] = ph;
          renderGrid();
        });
      });

      gridEl.querySelectorAll("[data-select-case]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeId = Number(btn.dataset.selectCase);
          syncStage();
          renderGrid();
          stageEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      });
    };

    const applyFilters = () => {
      const q = normalizeText(searchInput.value);
      const area = areaSelect.value;
      const lvl = levelSelect.value;
      filtered = cases.filter(
        (c) =>
          (!area || c.area === area) &&
          (!lvl || c.level === lvl) &&
          normalizeText([c.title, c.area, c.category, c.beforeDesc, c.afterDesc, c.relevance].join(" ")).includes(q)
      );
      if (filtered.length && !filtered.some((c) => c.id === activeId)) {
        activeId = filtered[0].id;
      }
      syncStage();
      renderGrid();
    };

    // Slider & mode listeners (Stage)
    stageRange.addEventListener("input", () => {
      setComparatorPos(stageComp, stageRange, stageModeBtns, Number(stageRange.value));
    });
    stageModeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.baMode;
        const pos = mode === "antes" ? 100 : mode === "despues" ? 0 : 50;
        setComparatorPos(stageComp, stageRange, stageModeBtns, pos, mode);
      });
    });

    // Slider & mode listeners (Modal)
    modalRange.addEventListener("input", () => {
      setComparatorPos(modalComp, modalRange, modalModeBtns, Number(modalRange.value));
    });
    modalModeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.modalBaMode;
        const pos = mode === "antes" ? 100 : mode === "despues" ? 0 : 50;
        setComparatorPos(modalComp, modalRange, modalModeBtns, pos, mode);
      });
    });

    stagePrev.addEventListener("click", () => stepCase(-1));
    stageNext.addEventListener("click", () => stepCase(1));
    modalPrev.addEventListener("click", () => stepCase(-1));
    modalNext.addEventListener("click", () => stepCase(1));

    openModalBtn.addEventListener("click", () => {
      syncModal();
      modal.showModal();
    });
    modalClose.addEventListener("click", () => modal.close());
    modal.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepCase(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepCase(1);
      }
    });

    [searchInput, areaSelect, levelSelect].forEach((el) => el.addEventListener("input", applyFilters));
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      areaSelect.value = "";
      levelSelect.value = "";
      showAll = false;
      applyFilters();
    });
    toggleAllBtn.addEventListener("click", () => {
      showAll = !showAll;
      renderGrid();
    });

    applyFilters();
  }

  /* ---------------- Pausas Activas (#pausas) ---------------- */
  function initActivePauses() {
    let selectedIdx = 0;
    let inProgress = false;
    let completed = readSession("sst-pauses-done", []);

    const tabsEl = document.getElementById("pauses-tabs");
    const detailEl = document.getElementById("pause-detail-card");

    const render = () => {
      tabsEl.innerHTML = DATA.activePauses
        .map(
          (p, idx) => `
        <button type="button" class="card card-interactive pause-tab-btn" aria-pressed="${idx === selectedIdx}" data-pause-idx="${idx}">
          <span class="icon-chip tone-${p.tone}" style="width:38px;height:38px;border-radius:0.6rem;">${iconSvg(p.icon, 20)}</span>
          <span>
            <span style="display:block">${escapeHtml(p.name)}</span>
            ${completed.includes(idx) ? `<span style="display:block;font-size:0.78rem;font-weight:500;color:var(--ui-muted)">Completada</span>` : ""}
          </span>
        </button>`
        )
        .join("");

      tabsEl.querySelectorAll("[data-pause-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedIdx = Number(btn.dataset.pauseIdx);
          inProgress = false;
          render();
        });
      });

      const p = DATA.activePauses[selectedIdx];
      const statusMsg = inProgress
        ? "Rutina en curso. Sigue cada movimiento de forma controlada."
        : completed.includes(selectedIdx)
          ? "Rutina completada en esta sesión."
          : "No fuerces los movimientos. Detente si aparece molestia o dolor.";

      detailEl.innerHTML = `
        <div class="pause-visual tone-${p.tone}">${iconSvg(p.icon, 74)}</div>
        <div>
          <p style="margin:0;font-size:0.85rem;font-weight:600;color:var(--ui-muted)">${escapeHtml(p.duration)}</p>
          <h3 style="margin:0.25rem 0 0;font-size:1.25rem;font-weight:700">${escapeHtml(p.name)}</h3>
          <ol class="pause-steps">${p.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ol>
          <button type="button" class="btn btn-primary" id="pause-action-btn">${inProgress ? "Marcar como completada" : "Comenzar rutina"}</button>
          <p role="status" style="margin:0.75rem 0 0;font-size:0.86rem;color:var(--ui-muted)">${statusMsg}</p>
        </div>
      `;

      document.getElementById("pause-action-btn").addEventListener("click", () => {
        if (inProgress) {
          completed = [...new Set([...completed, selectedIdx])];
          writeSession("sst-pauses-done", completed);
          inProgress = false;
        } else {
          inProgress = true;
        }
        render();
      });
    };

    render();
  }

  /* ---------------- Fatiga Visual Timer (#fatiga) ---------------- */
  function initVisualTimer() {
    let minutes = 20;
    let seconds = 1200;
    let endTs = null;
    let intervalId = null;

    const presetBtns = Array.from(document.querySelectorAll("[data-timer-min]"));
    const display = document.getElementById("timer-readout");
    const toggleBtn = document.getElementById("timer-toggle");
    const resetBtn = document.getElementById("timer-reset");
    const alertBanner = document.getElementById("timer-alert-banner");
    const alertClose = document.getElementById("timer-alert-close");

    const render = () => {
      const m = String(Math.floor(seconds / 60)).padStart(2, "0");
      const s = String(seconds % 60).padStart(2, "0");
      display.textContent = `${m}:${s}`;
      presetBtns.forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.timerMin) === minutes)));
      toggleBtn.textContent = endTs ? "Pausar" : seconds < minutes * 60 && seconds > 0 ? "Reanudar" : "Iniciar";
      alertBanner.hidden = seconds !== 0;
    };

    const stopTick = () => {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    };

    const startTick = () => {
      stopTick();
      intervalId = setInterval(() => {
        if (!endTs) return;
        seconds = Math.max(0, Math.ceil((endTs - Date.now()) / 1000));
        if (seconds === 0) {
          endTs = null;
          stopTick();
        }
        render();
      }, 250);
    };

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        minutes = Number(btn.dataset.timerMin);
        seconds = minutes * 60;
        endTs = null;
        stopTick();
        render();
      });
    });

    toggleBtn.addEventListener("click", () => {
      if (endTs) {
        endTs = null;
        stopTick();
      } else {
        if (seconds === 0) seconds = minutes * 60;
        endTs = Date.now() + seconds * 1000;
        startTick();
      }
      render();
    });

    const reset = () => {
      seconds = minutes * 60;
      endTs = null;
      stopTick();
      render();
    };

    resetBtn.addEventListener("click", reset);
    alertClose.addEventListener("click", reset);
    render();
  }

  /* ---------------- Puesto Ideal (#puesto) ---------------- */
  function initWorkstation() {
    const stack = document.getElementById("workstation-accordion");
    stack.innerHTML = DATA.workstationItems
      .map(
        ([title, desc], idx) => `
      <details class="card accordion-item" ${idx === 0 ? "open" : ""}>
        <summary>
          <span>${escapeHtml(title)}</span>
          <span class="accordion-chevron">${iconSvg("chevron", 16)}</span>
        </summary>
        <p class="accordion-body">${escapeHtml(desc)}</p>
      </details>`
      )
      .join("");
  }

  /* ---------------- Glosario SST (#glosario) ---------------- */
  function initGlossary() {
    const searchInput = document.getElementById("glossary-search");
    const countEl = document.getElementById("glossary-count");
    const gridEl = document.getElementById("glossary-grid");
    const toggleBtn = document.getElementById("glossary-toggle-btn");
    let showAll = false;

    const sorted = [...DATA.glossaryTerms].sort((a, b) => a[0].localeCompare(b[0], "es"));

    const render = () => {
      const q = normalizeText(searchInput.value);
      const matches = sorted.filter((item) => normalizeText(item.join(" ")).includes(q));
      const visible = showAll ? matches : matches.slice(0, 6);

      countEl.textContent = `Mostrando ${visible.length} de ${matches.length} términos SST (fuente: Actividad 2)`;

      if (!matches.length) {
        gridEl.innerHTML = `<p class="card" style="padding:1.25rem;grid-column:1/-1;color:var(--ui-muted);font-size:0.9rem;">No encontramos términos con esa búsqueda.</p>`;
        toggleBtn.hidden = true;
        return;
      }

      gridEl.innerHTML = visible
        .map(
          ([term, def, ex]) => `
        <article class="card glossary-card">
          <h3>${escapeHtml(term)}</h3>
          <p class="glossary-def">${escapeHtml(def)}</p>
          <p class="glossary-example"><strong>En SoftTech:</strong> ${escapeHtml(ex)}</p>
        </article>`
        )
        .join("");

      toggleBtn.hidden = matches.length <= 6;
      toggleBtn.setAttribute("aria-expanded", String(showAll));
      toggleBtn.textContent = showAll ? "Mostrar menos términos" : `Ver los ${matches.length} términos`;
    };

    searchInput.addEventListener("input", () => {
      showAll = false;
      render();
    });

    toggleBtn.addEventListener("click", () => {
      showAll = !showAll;
      render();
    });

    render();
  }

  /* ---------------- Marco Normativo y Documentos (#normativa) ---------------- */
  function initLegalSection() {
    const legalGrid = document.getElementById("legal-grid");
    const acronymsEl = document.getElementById("acronyms-strip");
    const docsEl = document.getElementById("project-docs-bar");

    legalGrid.innerHTML = DATA.legalFramework
      .map(
        (item) => `
      <article class="card legal-card">
        <span class="badge tone-${item.tone}" style="align-self:flex-start">${escapeHtml(item.code)}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.summary)}</p>
      </article>`
      )
      .join("");

    acronymsEl.innerHTML = DATA.sstAcronyms
      .map(
        ([abbr, full]) => `
      <div class="card acronym-card">
        <strong>${escapeHtml(abbr)}</strong>
        <span>${escapeHtml(full)}</span>
      </div>`
      )
      .join("");

    docsEl.innerHTML = DATA.projectDocuments
      .map(
        (doc) => `
      <a class="card card-interactive doc-link-card" href="${encodeURI(doc.file)}" target="_blank" rel="noopener">
        <span class="icon-chip tone-blue" style="width:42px;height:42px;border-radius:0.7rem;">${iconSvg("file", 20)}</span>
        <span style="min-width:0;flex:1">
          <span style="font-size:0.72rem;font-weight:700;color:var(--ui-accent);text-transform:uppercase">${escapeHtml(doc.tag)} · PDF</span>
          <strong>${escapeHtml(doc.title)}</strong>
          <span>${escapeHtml(doc.desc)}</span>
        </span>
      </a>`
      )
      .join("");
  }

  /* ---------------- Lista de Chequeo QA (#qa) ---------------- */
  function initQaChecklist() {
    const STATES = ["Cumple", "No cumple", "No aplica"];
    const allItems = DATA.qaGroups.flatMap((g) => g.items.map((item) => ({ group: g.title, item })));
    const todayIso = () => new Date().toISOString().slice(0, 10);
    const freshState = () => ({ name: "", date: todayIso(), notes: "", marks: {}, actions: {} });

    let state = readSession("sst-qa-v2", freshState());

    const pctEl = document.getElementById("qa-pct");
    const barEl = document.getElementById("qa-bar");
    const countersEl = document.getElementById("qa-counters");
    const nameInput = document.getElementById("qa-name");
    const dateInput = document.getElementById("qa-date");
    const notesInput = document.getElementById("qa-notes");
    const groupsEl = document.getElementById("qa-groups");
    const actionsEl = document.getElementById("qa-actions-box");
    const exportBtn = document.getElementById("qa-export-btn");
    const resetBtn = document.getElementById("qa-reset-btn");
    const resetDialog = document.getElementById("qa-reset-dialog");
    const resetCancel = document.getElementById("qa-reset-cancel");
    const resetConfirm = document.getElementById("qa-reset-confirm");

    nameInput.value = state.name || "";
    dateInput.value = state.date || todayIso();
    notesInput.value = state.notes || "";

    const save = () => writeSession("sst-qa-v2", state);

    const renderMetricsAndActions = () => {
      const counts = STATES.map((s) => allItems.filter((i) => state.marks[i.item] === s).length);
      const applicable = counts[0] + counts[1];
      const pending = allItems.length - applicable - counts[2];
      const pct = applicable ? Math.round((counts[0] / applicable) * 100) : 0;

      pctEl.textContent = applicable ? `${pct}%` : "—";
      barEl.style.width = `${pct}%`;

      const labels = [...STATES, "Sin evaluar"];
      const vals = [...counts, pending];
      countersEl.innerHTML = labels
        .map((lbl, idx) => `<div class="qa-counter-box"><strong>${vals[idx]}</strong> ${lbl}</div>`)
        .join("");

      // Group counters
      DATA.qaGroups.forEach((g, gIdx) => {
        const span = document.getElementById(`qa-group-count-${gIdx}`);
        if (span) {
          const done = g.items.filter((i) => state.marks[i]).length;
          span.textContent = `${done}/${g.items.length}`;
        }
      });

      // Corrective actions
      const nonCompliant = allItems.filter((i) => state.marks[i.item] === "No cumple");
      if (!nonCompliant.length) {
        actionsEl.innerHTML = `<h3 style="margin:0;font-size:1rem;font-weight:700">Acciones por corregir (0)</h3><p style="margin:0.45rem 0 0;font-size:0.875rem;color:var(--ui-muted)">Aparecerán aquí los criterios marcados como «No cumple».</p>`;
      } else {
        actionsEl.innerHTML = `
          <h3 style="margin:0;font-size:1rem;font-weight:700">Acciones por corregir (${nonCompliant.length})</h3>
          ${nonCompliant
            .map(({ item }, idx) => {
              const act = state.actions[item] || { name: "", date: "" };
              return `
              <fieldset style="margin-top:1rem;padding:0.9rem 0 0;border:0;border-top:1px solid var(--ui-line);display:grid;gap:0.75rem;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
                <legend style="font-size:0.875rem;font-weight:600;padding-top:0.75rem">${escapeHtml(item)}</legend>
                <label class="qa-field">Responsable de corrección
                  <input class="control-input" data-act-item="${idx}" data-act-field="name" value="${escapeHtml(act.name)}" placeholder="Ej. Coordinador de Infraestructura" />
                </label>
                <label class="qa-field">Fecha objetivo
                  <input type="date" class="control-input" data-act-item="${idx}" data-act-field="date" value="${escapeHtml(act.date)}" />
                </label>
              </fieldset>`;
            })
            .join("")}
        `;

        actionsEl.querySelectorAll("[data-act-item]").forEach((inp) => {
          inp.addEventListener("input", () => {
            const targetItem = nonCompliant[Number(inp.dataset.actItem)].item;
            const field = inp.dataset.actField;
            state.actions[targetItem] = { ...(state.actions[targetItem] || { name: "", date: "" }), [field]: inp.value };
            save();
          });
        });
      }
    };

    const buildGroups = () => {
      groupsEl.innerHTML = DATA.qaGroups
        .map(
          (g, gIdx) => `
        <details class="card qa-group-card accordion-item" ${gIdx === 0 ? "open" : ""}>
          <summary class="qa-group-summary">
            <span>${escapeHtml(g.title)}</span>
            <span style="display:flex;align-items:center;gap:0.5rem;font-weight:500;color:var(--ui-muted)">
              <span id="qa-group-count-${gIdx}">0/${g.items.length}</span>
              <span class="accordion-chevron">${iconSvg("chevron", 16)}</span>
            </span>
          </summary>
          <div>
            ${g.items
              .map((item, iIdx) => {
                const val = state.marks[item] || "";
                return `
                <div class="qa-item-row">
                  <span>${escapeHtml(item)}</span>
                  <select class="control-input" aria-label="${escapeHtml(item)}" data-qa-group="${gIdx}" data-qa-item="${iIdx}">
                    <option value="">Sin evaluar</option>
                    ${STATES.map((s) => `<option value="${s}" ${val === s ? "selected" : ""}>${s}</option>`).join("")}
                  </select>
                </div>`;
              })
              .join("")}
          </div>
        </details>`
        )
        .join("");

      groupsEl.querySelectorAll("select[data-qa-group]").forEach((sel) => {
        sel.addEventListener("change", () => {
          const item = DATA.qaGroups[Number(sel.dataset.qaGroup)].items[Number(sel.dataset.qaItem)];
          if (sel.value) state.marks[item] = sel.value;
          else delete state.marks[item];
          save();
          renderMetricsAndActions();
        });
      });
    };

    nameInput.addEventListener("input", () => { state.name = nameInput.value; save(); });
    dateInput.addEventListener("input", () => { state.date = dateInput.value; save(); });
    notesInput.addEventListener("input", () => { state.notes = notesInput.value; save(); });

    exportBtn.addEventListener("click", () => {
      const counts = STATES.map((s) => allItems.filter((i) => state.marks[i.item] === s).length);
      const applicable = counts[0] + counts[1];
      const pct = applicable ? `${Math.round((counts[0] / applicable) * 100)}%` : "Sin evaluar";
      exportCsv("lista-chequeo-qa-softtech.csv", [
        ["Responsable", state.name],
        ["Fecha", state.date],
        ["Observaciones", state.notes],
        ["Cumplimiento evaluado", pct],
        ["Grupo", "Criterio", "Estado", "Responsable corrección", "Fecha objetivo"],
        ...allItems.map(({ group, item }) => [
          group,
          item,
          state.marks[item] || "Sin evaluar",
          state.marks[item] === "No cumple" ? state.actions[item]?.name || "" : "",
          state.marks[item] === "No cumple" ? state.actions[item]?.date || "" : ""
        ])
      ]);
    });

    resetBtn.addEventListener("click", () => resetDialog.showModal());
    resetCancel.addEventListener("click", () => resetDialog.close());
    resetConfirm.addEventListener("click", () => {
      state = freshState();
      nameInput.value = "";
      dateInput.value = state.date;
      notesInput.value = "";
      save();
      buildGroups();
      renderMetricsAndActions();
      resetDialog.close();
    });

    buildGroups();
    renderMetricsAndActions();
  }

  /* ---------------- Boot ---------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initNavigation();
    initDashboardCharts();
    initOrgSection();
    initVideoSection();
    initPlanos3D();
    initHazardMatrix();
    initBeforeAfterGallery();
    initActivePauses();
    initVisualTimer();
    initWorkstation();
    initGlossary();
    initLegalSection();
    initQaChecklist();
  });
})();
