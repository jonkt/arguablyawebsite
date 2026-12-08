(() => {
  const apps = Array.isArray(window.ARGUABLY_APPS) ? window.ARGUABLY_APPS : [];
  if (apps.length === 0) return;

  const ICONS = {
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>',
    zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
    frame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="10" height="10" rx="1"/></svg>',
    thermometer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
    plug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a6 6 0 0 1-12 0V8Z"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
    chevronLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
  };

  const shelfEl = document.getElementById("app-shelf");
  const stageEl = document.getElementById("app-stage");
  const countEl = document.getElementById("catalog-count");

  const smartModal = document.getElementById("smartscreen-modal");
  const proceedBtn = document.getElementById("proceed-download");
  const cancelBtn = document.getElementById("cancel-download");

  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const lightboxClose = document.getElementById("lightbox-close");

  const resolvedReleases = new Map();
  let activeAppId = resolveInitialAppId();
  let activeShotIndex = 0;
  let pendingDownloadUrl = "";

  function escapeHtml(text) {
    return String(text ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function resolveInitialAppId() {
    const hashId = window.location.hash.replace(/^#/, "").trim().toLowerCase();
    const match = apps.find((app) => app.id.toLowerCase() === hashId);
    return match ? match.id : apps[0].id;
  }

  function getActiveApp() {
    return apps.find((app) => app.id === activeAppId) || apps[0];
  }

  function getReleaseInfo(app) {
    return (
      resolvedReleases.get(app.id) || {
        url: app.release.fallbackUrl,
        version: app.release.fallbackVersion
      }
    );
  }

  function renderShelf() {
    if (!shelfEl) return;
    shelfEl.innerHTML = apps
      .map((app) => {
        const isSelected = app.id === activeAppId;
        const release = getReleaseInfo(app);
        return `
          <button
            type="button"
            class="shelf-card"
            role="tab"
            id="tab-${escapeHtml(app.id)}"
            data-app-id="${escapeHtml(app.id)}"
            aria-selected="${isSelected ? "true" : "false"}"
            aria-controls="app-stage"
            style="--app-accent: ${escapeHtml(app.accent)}; --app-accent-soft: ${escapeHtml(app.accentSoft)};"
          >
            <div class="shelf-card-top">
              <img class="shelf-icon" src="${escapeHtml(app.icon)}" alt="" loading="eager">
              <div class="shelf-card-meta">
                <span class="shelf-number">NO. ${escapeHtml(app.number)}</span>
                <span class="shelf-version">${escapeHtml(release.version)}</span>
              </div>
            </div>
            <div class="shelf-name">${escapeHtml(app.name)}</div>
            <div class="shelf-tagline">${escapeHtml(app.tagline)}</div>
          </button>
        `;
      })
      .join("");
  }

  function renderStage() {
    if (!stageEl) return;
    const app = getActiveApp();
    const shots = app.screenshots || [];
    if (activeShotIndex >= shots.length) activeShotIndex = 0;
    const currentShot = shots[activeShotIndex];
    const release = getReleaseInfo(app);

    stageEl.style.setProperty("--app-accent", app.accent);
    stageEl.style.setProperty("--app-accent-soft", app.accentSoft);
    stageEl.setAttribute("aria-labelledby", `tab-${app.id}`);

    const specsHtml = (app.specs || [])
      .map((spec) => `<span class="spec-chip">${escapeHtml(spec)}</span>`)
      .join("");

    const highlightsHtml = (app.highlights || [])
      .map(
        (item) => `
        <div class="highlight-item">
          <span class="highlight-icon" aria-hidden="true">${ICONS[item.icon] || ICONS.sparkles}</span>
          <div class="highlight-body">
            <h4>${escapeHtml(item.title)}</h4>
            <p>${escapeHtml(item.text)}</p>
          </div>
        </div>`
      )
      .join("");

    const sourceBtnHtml = app.sourceUrl
      ? `<a href="${escapeHtml(app.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
           ${ICONS.github}
           <span>Source Code</span>
         </a>`
      : "";

    const faqHtml = app.faq
      ? `<details class="faq-disclosure">
           <summary>
             <span>${escapeHtml(app.faq.question)}</span>
             <span class="faq-chevron" aria-hidden="true">${ICONS.chevronDown}</span>
           </summary>
           <p class="faq-answer">${app.faq.answerHtml}</p>
         </details>`
      : "";

    const frameClass = app.mediaAspect === "square" ? "media-frame--square" : "media-frame--wide";
    const hasMultipleShots = shots.length > 1;

    const tabsHtml = hasMultipleShots
      ? `<div class="shot-tabs" role="tablist" aria-label="${escapeHtml(app.name)} screenshots">
           ${shots
             .map(
               (shot, idx) => `
               <button
                 type="button"
                 class="shot-tab ${idx === activeShotIndex ? "is-active" : ""}"
                 data-shot-index="${idx}"
                 role="tab"
                 aria-selected="${idx === activeShotIndex ? "true" : "false"}"
               >${escapeHtml(shot.label)}</button>`
             )
             .join("")}
         </div>`
      : "";

    const navHtml = hasMultipleShots
      ? `<div class="shot-nav">
           <button type="button" id="stage-shot-prev" class="icon-btn" aria-label="Previous screenshot">${ICONS.chevronLeft}</button>
           <button type="button" id="stage-shot-next" class="icon-btn" aria-label="Next screenshot">${ICONS.chevronRight}</button>
         </div>`
      : "";

    const controlsRow =
      hasMultipleShots
        ? `<div class="gallery-controls">${tabsHtml}${navHtml}</div>`
        : "";

    stageEl.innerHTML = `
      <div class="stage-grid">
        <div class="stage-info">
          <div class="stage-meta-row">
            <span class="stage-index">NO. ${escapeHtml(app.number)}</span>
            <span class="badge">${escapeHtml(app.badge)}</span>
            ${specsHtml}
          </div>

          <div class="stage-title-row">
            <img class="stage-app-icon" src="${escapeHtml(app.icon)}" alt="${escapeHtml(app.name)} icon">
            <h1 class="stage-title">${escapeHtml(app.name)}</h1>
          </div>
          <p class="stage-subtitle">${escapeHtml(app.tagline)}</p>
          <p class="stage-description">${escapeHtml(app.description)}</p>

          <div class="highlights-grid">${highlightsHtml}</div>

          <div class="cta-row">
            <a href="${escapeHtml(release.url)}" id="stage-download-btn" class="btn btn-primary">
              ${ICONS.download}
              <span>Download ${escapeHtml(app.name)} ${escapeHtml(release.version)}</span>
            </a>
            ${sourceBtnHtml}
          </div>

          ${faqHtml}
        </div>

        <div class="stage-gallery">
          <div class="media-well">
            <button type="button" id="stage-media-trigger" class="media-frame ${frameClass}" aria-label="Open full-size screenshot">
              <img id="stage-media-img" src="${escapeHtml(currentShot.src)}" alt="${escapeHtml(currentShot.alt)}">
              <span class="media-zoom-pill">${ICONS.expand}<span>Expand</span></span>
            </button>
          </div>
          ${controlsRow}
          <p id="stage-shot-caption" class="shot-caption">${escapeHtml(currentShot.caption)}</p>
        </div>
      </div>
    `;
  }

  function updateShot(index) {
    const app = getActiveApp();
    const shots = app.screenshots || [];
    if (shots.length === 0) return;

    activeShotIndex = ((index % shots.length) + shots.length) % shots.length;
    const shot = shots[activeShotIndex];

    const img = document.getElementById("stage-media-img");
    const caption = document.getElementById("stage-shot-caption");
    if (img) {
      img.src = shot.src;
      img.alt = shot.alt;
    }
    if (caption) {
      caption.textContent = shot.caption;
    }

    document.querySelectorAll(".shot-tab").forEach((btn) => {
      const idx = Number(btn.dataset.shotIndex);
      const active = idx === activeShotIndex;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    if (lightboxModal && lightboxModal.classList.contains("active")) {
      syncLightboxContent();
    }
  }

  function selectApp(appId, { updateHash = true } = {}) {
    if (!apps.some((app) => app.id === appId)) return;
    if (activeAppId === appId) return;
    activeAppId = appId;
    activeShotIndex = 0;

    if (updateHash && window.location.hash !== `#${appId}`) {
      history.replaceState(null, "", `#${appId}`);
    }

    renderShelf();
    renderStage();
  }

  function syncLightboxContent() {
    const app = getActiveApp();
    const shots = app.screenshots || [];
    const shot = shots[activeShotIndex];
    if (!shot || !lightboxImg) return;

    lightboxImg.src = shot.src;
    lightboxImg.alt = shot.alt;
    if (lightboxCaption) lightboxCaption.textContent = shot.caption;
    if (lightboxCounter) lightboxCounter.textContent = `${activeShotIndex + 1} / ${shots.length}`;

    const showNav = shots.length > 1;
    if (lightboxPrev) lightboxPrev.hidden = !showNav;
    if (lightboxNext) lightboxNext.hidden = !showNav;
  }

  function openLightbox() {
    if (!lightboxModal) return;
    syncLightboxContent();
    lightboxModal.classList.add("active");
    lightboxModal.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove("active");
    lightboxModal.setAttribute("aria-hidden", "true");
  }

  function openSmartScreen(url) {
    if (!smartModal) {
      window.location.href = url;
      return;
    }
    pendingDownloadUrl = url;
    smartModal.classList.add("active");
    smartModal.setAttribute("aria-hidden", "false");
  }

  function closeSmartScreen() {
    if (!smartModal) return;
    smartModal.classList.remove("active");
    smartModal.setAttribute("aria-hidden", "true");
    pendingDownloadUrl = "";
  }

  async function hydrateAppRelease(app) {
    const cfg = app.release;
    if (!cfg || !cfg.repo) return;

    const endpoint =
      cfg.mode === "releases"
        ? `https://api.github.com/repos/${cfg.repo}/releases`
        : `https://api.github.com/repos/${cfg.repo}/releases/latest`;

    try {
      const resp = await fetch(endpoint);
      if (!resp.ok) return;
      const payload = await resp.json();

      let matchedRelease = null;
      let matchedAsset = null;

      if (Array.isArray(payload)) {
        for (const release of payload) {
          if (release.draft) continue;
          const asset = (release.assets || []).find((a) => cfg.assetPattern.test(a.name));
          if (asset) {
            matchedRelease = release;
            matchedAsset = asset;
            break;
          }
        }
      } else if (payload && Array.isArray(payload.assets)) {
        matchedRelease = payload;
        matchedAsset = payload.assets.find((a) => cfg.assetPattern.test(a.name));
      }

      if (matchedRelease && matchedAsset) {
        resolvedReleases.set(app.id, {
          url: matchedAsset.browser_download_url,
          version: matchedRelease.tag_name || matchedRelease.name || cfg.fallbackVersion
        });

        renderShelf();
        if (app.id === activeAppId) {
          const btn = document.getElementById("stage-download-btn");
          const updated = getReleaseInfo(app);
          if (btn) {
            btn.href = updated.url;
            const span = btn.querySelector("span");
            if (span) span.textContent = `Download ${app.name} ${updated.version}`;
          }
        }
      }
    } catch (err) {
      console.error(`Could not refresh release info for ${app.name}:`, err);
    }
  }

  // Event delegation for shelf & stage controls
  if (shelfEl) {
    shelfEl.addEventListener("click", (event) => {
      const card = event.target.closest(".shelf-card");
      if (card && card.dataset.appId) {
        selectApp(card.dataset.appId);
      }
    });
  }

  if (stageEl) {
    stageEl.addEventListener("click", (event) => {
      const tabBtn = event.target.closest(".shot-tab");
      if (tabBtn) {
        updateShot(Number(tabBtn.dataset.shotIndex));
        return;
      }

      if (event.target.closest("#stage-shot-prev")) {
        updateShot(activeShotIndex - 1);
        return;
      }

      if (event.target.closest("#stage-shot-next")) {
        updateShot(activeShotIndex + 1);
        return;
      }

      if (event.target.closest("#stage-media-trigger")) {
        openLightbox();
        return;
      }

      const dlBtn = event.target.closest("#stage-download-btn");
      if (dlBtn) {
        event.preventDefault();
        openSmartScreen(dlBtn.href);
      }
    });
  }

  if (proceedBtn) {
    proceedBtn.addEventListener("click", () => {
      const url = pendingDownloadUrl;
      closeSmartScreen();
      if (url) window.location.href = url;
    });
  }

  if (cancelBtn) {
    cancelBtn.addEventListener("click", closeSmartScreen);
  }

  if (smartModal) {
    smartModal.addEventListener("click", (event) => {
      if (event.target === smartModal) closeSmartScreen();
    });
  }

  if (lightboxPrev) {
    lightboxPrev.innerHTML = ICONS.chevronLeft;
    lightboxPrev.addEventListener("click", () => updateShot(activeShotIndex - 1));
  }
  if (lightboxNext) {
    lightboxNext.innerHTML = ICONS.chevronRight;
    lightboxNext.addEventListener("click", () => updateShot(activeShotIndex + 1));
  }
  if (lightboxClose) {
    lightboxClose.innerHTML = ICONS.close;
    lightboxClose.addEventListener("click", closeLightbox);
  }
  if (lightboxModal) {
    lightboxModal.addEventListener("click", (event) => {
      if (event.target === lightboxModal) closeLightbox();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
      closeSmartScreen();
      return;
    }

    if (lightboxModal && lightboxModal.classList.contains("active")) {
      if (event.key === "ArrowLeft") updateShot(activeShotIndex - 1);
      if (event.key === "ArrowRight") updateShot(activeShotIndex + 1);
    }
  });

  window.addEventListener("hashchange", () => {
    const hashId = window.location.hash.replace(/^#/, "").trim().toLowerCase();
    const match = apps.find((app) => app.id.toLowerCase() === hashId);
    if (match) selectApp(match.id, { updateHash: false });
  });

  // Initial render
  if (countEl) {
    countEl.textContent = String(apps.length).padStart(2, "0");
  }
  renderShelf();
  renderStage();
  apps.forEach((app) => hydrateAppRelease(app));
})();
