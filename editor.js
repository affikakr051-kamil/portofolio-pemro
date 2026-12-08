(() => {
  const PAGE_KEY = "portfolio-ui-edits:" + location.pathname.replace(/index\.html$/, "");
  const SKIP_IDS = new Set(["theme-label", "copy-email-label", "copy-email-text", "toast-notice"]);
  const BLOCK_TAGS = new Set([
    "H1", "H2", "H3", "H4", "P", "LI", "DIV", "SECTION", "ARTICLE",
    "HEADER", "FOOTER", "MAIN", "NAV", "UL", "OL", "BUTTON", "A", "IMG", "SVG"
  ]);

  let editMode = false;
  let selectedAttrTarget = null;
  let state = loadState();

  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(PAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveState() {
    try {
      localStorage.setItem(PAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getStaticTextTargets() {
    const out = [];
    document.querySelectorAll("h1, h2, h3, h4, p, li, span, a, button").forEach((el) => {
      if (el.closest("[data-editor-ui], svg, #project-modal, #projects-grid, #selected-projects-grid")) return;
      if (SKIP_IDS.has(el.id)) return;
      if ([...el.children].some((c) => BLOCK_TAGS.has(c.tagName))) return;
      if (!el.textContent.trim()) return;
      out.push(el);
    });
    return out;
  }

  function getMediaTargets() {
    return [...document.querySelectorAll("img, a, [data-email]")].filter(
      (el) => !el.closest("[data-editor-ui], #projects-grid, #selected-projects-grid")
    );
  }

  function applySavedStaticEdits() {
    if (state.texts) {
      getStaticTextTargets().forEach((el, i) => {
        if (typeof state.texts[i] === "string") el.innerHTML = state.texts[i];
      });
    }
    if (state.attrs) {
      getMediaTargets().forEach((el, i) => {
        const saved = state.attrs[i];
        if (!saved) return;
        if (saved.src && el.tagName === "IMG") el.src = saved.src;
        if (saved.href && el.tagName === "A") el.setAttribute("href", saved.href);
        if (saved.email && el.dataset.email !== undefined) el.dataset.email = saved.email;
      });
    }
  }

  function captureStaticEdits() {
    state.texts = getStaticTextTargets().map((el) => el.innerHTML);
    state.attrs = getMediaTargets().map((el) => {
      const entry = {};
      if (el.tagName === "IMG") entry.src = el.getAttribute("src") || "";
      if (el.tagName === "A") entry.href = el.getAttribute("href") || "";
      if (el.dataset.email !== undefined) entry.email = el.dataset.email;
      return entry;
    });
    saveState();
    updateResetVisibility();
  }

  function getDynamicTargets() {
    return [...document.querySelectorAll("[data-project-field], [data-modal-field]")];
  }

  function syncDynamicField(el) {
    const store = window.__portfolioStore;
    if (!store) return;

    const modalField = el.dataset.modalField;
    const projectId = el.dataset.projectId || store.getActiveId?.();
    const field = modalField || el.dataset.projectField;
    const item = store.data.find((p) => p.id === projectId);
    if (!item || !field) return;

    if (field === "tools" || field === "insights" || field === "deliverables") {
      item[field] = [...el.children].map((c) => c.textContent.trim()).filter(Boolean);
    } else if (field === "githubUrl" || field === "dashboardUrl" || field === "liveUrl") {
      item[field] = el.getAttribute("href") || item[field];
    } else if (field === "image") {
      item[field] = el.getAttribute("src") || item[field];
    } else {
      item[field] = el.textContent.trim();
    }

    store.save();
    if (modalField) store.render();
    updateResetVisibility();
  }

  function setEditableState(active) {
    editMode = active;
    document.documentElement.classList.toggle("editor-active", active);

    const targets = [...getStaticTextTargets(), ...getDynamicTargets()];
    targets.forEach((el) => {
      if (el.dataset.modalField === "githubUrl" || el.dataset.modalField === "dashboardUrl" || el.dataset.modalField === "liveUrl") {
        // Links in modal also editable text + href
      }
      if (active) {
        el.setAttribute("contenteditable", "true");
        el.setAttribute("spellcheck", "false");
      } else {
        el.removeAttribute("contenteditable");
        el.removeAttribute("spellcheck");
      }
    });

    if (!active) {
      selectedAttrTarget = null;
      attrPanel.hidden = true;
    }
    bar.classList.toggle("is-editing", active);
    toggleBtn.title = active ? "Selesai Edit" : "Edit Konten";
    toggleBtn.setAttribute("aria-label", toggleBtn.title);
    toggleBtn.setAttribute("aria-pressed", String(active));
    updateResetVisibility();
  }

  // Inject minimal styles & floating toolbar
  const style = document.createElement("style");
  style.setAttribute("data-editor-ui", "true");
  style.textContent = `
    .editor-active [contenteditable="true"]:hover { outline: 1.5px dashed #2563eb; outline-offset: 2px; cursor: text; }
    .editor-active [contenteditable="true"]:focus { outline: 2px solid #2563eb; outline-offset: 2px; background: rgba(37,99,235,0.07); border-radius: 3px; }
    .editor-active img:hover { outline: 2px dashed #2563eb; outline-offset: 2px; cursor: pointer; }
    .editor-bar { position: fixed; bottom: 16px; right: 16px; z-index: 9999; display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 4px; border-radius: 9999px; background: rgba(15,23,42,0.75); color: #f8fafc; font: 500 12px/1.2 Inter, system-ui, sans-serif; border: 1px solid rgba(255,255,255,0.16); backdrop-filter: blur(6px); opacity: 0.32; transition: opacity 0.18s ease; touch-action: none; user-select: none; -webkit-user-select: none; cursor: grab; }
    .editor-btn-main svg { pointer-events: none; }
    .editor-bar:hover, .editor-bar.is-editing { opacity: 0.95; }
    .editor-bar.is-dragging { cursor: grabbing; opacity: 0.95; }
    .editor-bar button { cursor: pointer; border: 0; border-radius: 9999px; font: 600 12px/1 Inter, system-ui, sans-serif; }
    .editor-btn-main { width: 32px; height: 32px; padding: 0; display: inline-flex; align-items: center; justify-content: center; background: transparent; color: #f8fafc; }
    .editor-bar.is-editing .editor-btn-main { background: #2563eb; color: #fff; }
    .editor-btn-reset { background: #334155; color: #f8fafc; padding: 6px 10px; }
    .editor-attr { display: flex; align-items: center; gap: 6px; padding: 0 6px; border-left: 1px solid rgba(255,255,255,0.2); }
    .editor-attr[hidden] { display: none; }
    .editor-attr input { width: 200px; max-width: 45vw; padding: 4px 8px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #fff; font-size: 12px; }
  `;
  document.head.appendChild(style);

  const bar = document.createElement("div");
  bar.className = "editor-bar";
  bar.setAttribute("data-editor-ui", "true");
  bar.innerHTML = `
    <button type="button" class="editor-btn-main" id="editor-toggle-btn" aria-pressed="false" aria-label="Edit Konten" title="Edit Konten">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
        <path d="m15 5 4 4"/>
      </svg>
    </button>
    <button type="button" class="editor-btn-reset" id="editor-reset-btn" hidden>Reset</button>
    <div class="editor-attr" id="editor-attr-panel" hidden>
      <span id="editor-attr-label">URL:</span>
      <input type="text" id="editor-attr-input" />
    </div>
  `;
  document.body.appendChild(bar);

  const toggleBtn = bar.querySelector("#editor-toggle-btn");
  const resetBtn = bar.querySelector("#editor-reset-btn");
  const attrPanel = bar.querySelector("#editor-attr-panel");
  const attrLabel = bar.querySelector("#editor-attr-label");
  const attrInput = bar.querySelector("#editor-attr-input");

  function hasSavedChanges() {
    const store = window.__portfolioStore;
    const hasStatic = Boolean(state.texts || state.attrs);
    const hasDynamic = Boolean(store && localStorage.getItem(store.storageKey));
    return hasStatic || hasDynamic;
  }

  function updateResetVisibility() {
    resetBtn.hidden = !(editMode && hasSavedChanges());
  }

  let suppressClick = false;
  bar.addEventListener("pointerdown", (e) => {
    if (e.target instanceof Element && e.target.closest("input")) return;
    const rect = bar.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;
    const origLeft = rect.left;
    const origTop = rect.top;
    let moved = false;

    const onMove = (ev) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (!moved && Math.hypot(dx, dy) < 4) return;
      moved = true;
      bar.classList.add("is-dragging");
      bar.style.bottom = "auto";
      bar.style.right = "auto";
      bar.style.left = Math.max(0, Math.min(window.innerWidth - bar.offsetWidth, origLeft + dx)) + "px";
      bar.style.top = Math.max(0, Math.min(window.innerHeight - bar.offsetHeight, origTop + dy)) + "px";
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      bar.classList.remove("is-dragging");
      if (moved) {
        suppressClick = true;
        setTimeout(() => { suppressClick = false; }, 0);
      }
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  });

  toggleBtn.addEventListener("click", () => {
    if (!suppressClick) setEditableState(!editMode);
  });

  resetBtn.addEventListener("click", () => {
    localStorage.removeItem(PAGE_KEY);
    if (window.__portfolioStore) localStorage.removeItem(window.__portfolioStore.storageKey);
    location.reload();
  });

  attrInput.addEventListener("input", () => {
    if (!selectedAttrTarget) return;
    const { el, type } = selectedAttrTarget;
    const val = attrInput.value;
    if (type === "src") el.setAttribute("src", val);
    if (type === "href") el.setAttribute("href", val);
    if (type === "email") el.dataset.email = val;

    if (el.dataset.modalField || el.dataset.projectField) {
      syncDynamicField(el);
    } else {
      captureStaticEdits();
    }
  });

  document.addEventListener("input", (e) => {
    if (!editMode) return;
    const target = e.target;
    if (!(target instanceof HTMLElement) || target.closest("[data-editor-ui]")) return;
    if (target.dataset.projectField || target.dataset.modalField) {
      syncDynamicField(target);
    } else {
      captureStaticEdits();
    }
  });

  // Intercept link/image/email clicks in Edit Mode so user can edit without navigating
  document.addEventListener("click", (e) => {
    if (!editMode) return;
    const el = e.target instanceof Element ? e.target : null;
    if (!el || el.closest("[data-editor-ui]")) return;

    const img = el.closest("img");
    if (img) {
      e.preventDefault();
      e.stopPropagation();
      selectedAttrTarget = { el: img, type: "src" };
      attrLabel.textContent = "Image URL:";
      attrInput.value = img.getAttribute("src") || "";
      attrPanel.hidden = false;
      return;
    }

    const emailEl = el.closest("[data-email]");
    if (emailEl) {
      e.preventDefault();
      e.stopPropagation();
      selectedAttrTarget = { el: emailEl, type: "email" };
      attrLabel.textContent = "Email:";
      attrInput.value = emailEl.dataset.email || "";
      attrPanel.hidden = false;
      return;
    }

    const link = el.closest("a");
    if (link) {
      e.preventDefault();
      e.stopPropagation();
      selectedAttrTarget = { el: link, type: "href" };
      attrLabel.textContent = "Link URL:";
      attrInput.value = link.getAttribute("href") || "";
      attrPanel.hidden = false;
      return;
    }

    // In portfolio-2, clicking text inside .project-card edits inline instead of opening modal
    if (el.closest(".project-card") && el.closest("[data-project-field]")) {
      e.stopPropagation();
    }
  }, true);

  // Re-apply contenteditable when dynamic cards/modal render while in Edit Mode
  window.__refreshEditor = () => {
    if (editMode) setEditableState(true);
    updateResetVisibility();
  };

  document.addEventListener("DOMContentLoaded", () => {
    applySavedStaticEdits();
    updateResetVisibility();
  });
})();
