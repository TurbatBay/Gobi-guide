/* App: language toggle, tweaks, persistence */

(function () {
  const LS_LANG = "gobi_lang";
  const LS_TWEAKS = "gobi_tweaks";

  // ——— Language ———
  function setLang(lang) {
    document.body.setAttribute("data-lang", lang);
    // swap text for bilingual nodes
    document.querySelectorAll("[data-mn][data-en]").forEach(node => {
      const val = node.getAttribute("data-" + lang);
      if (val !== null) node.textContent = val;
    });
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.setAttribute("aria-pressed", btn.dataset.lang === lang ? "true" : "false");
    });
    try { localStorage.setItem(LS_LANG, lang); } catch (e) {}
  }

  // ——— Tweaks ———
  const PALETTES = [
    { id: "sand", label: "Sand", sw: "#c9a06e" },
    { id: "dusk", label: "Dusk", sw: "#7f5aa8" },
    { id: "bone", label: "Bone", sw: "#b9ad94" },
    { id: "ember", label: "Ember", sw: "#c4391a" },
  ];
  const TYPES = [
    { id: "editorial", label: "Editorial" },
    { id: "modern", label: "Modern" },
    { id: "contrast", label: "Contrast" },
  ];
  const DENSITIES = [
    { id: "compact", label: "Compact" },
    { id: "comfortable", label: "Comfort" },
    { id: "airy", label: "Airy" },
  ];
  const PAPERS = [
    { id: "bone", label: "Bone" },
    { id: "ivory", label: "Ivory" },
    { id: "kraft", label: "Kraft" },
    { id: "cloud", label: "Cloud" },
  ];

  function currentTweaks() {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(LS_TWEAKS) || "{}"); } catch (e) {}
    return { ...window.__TWEAK_DEFAULTS, ...saved };
  }
  function applyTweaks(t) {
    document.body.setAttribute("data-palette", t.palette);
    document.body.setAttribute("data-type", t.type);
    document.body.setAttribute("data-density", t.density);
    document.body.setAttribute("data-paper", t.paper);
  }
  function saveTweaks(t) {
    try { localStorage.setItem(LS_TWEAKS, JSON.stringify(t)); } catch (e) {}
    try {
      window.parent.postMessage({ type: "__edit_mode_set_keys", edits: t }, "*");
    } catch (e) {}
  }

  function buildSwatchRow(containerId, options, currentId, onPick, useSwatch) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";
    options.forEach(opt => {
      const btn = document.createElement("button");
      if (useSwatch) {
        btn.className = "tweak-swatch";
        btn.style.setProperty("--sw", opt.sw);
        btn.title = opt.label;
      } else {
        btn.className = "tweak-seg";
        btn.textContent = opt.label;
      }
      btn.setAttribute("aria-pressed", opt.id === currentId ? "true" : "false");
      btn.addEventListener("click", () => onPick(opt.id));
      container.appendChild(btn);
    });
  }

  function refreshTweaks() {
    const t = currentTweaks();
    applyTweaks(t);
    buildSwatchRow("tw-palette", PALETTES, t.palette, id => { const nt = { ...currentTweaks(), palette: id }; saveTweaks(nt); refreshTweaks(); }, true);
    buildSwatchRow("tw-type", TYPES, t.type, id => { const nt = { ...currentTweaks(), type: id }; saveTweaks(nt); refreshTweaks(); }, false);
    buildSwatchRow("tw-density", DENSITIES, t.density, id => { const nt = { ...currentTweaks(), density: id }; saveTweaks(nt); refreshTweaks(); }, false);
    buildSwatchRow("tw-paper", PAPERS, t.paper, id => { const nt = { ...currentTweaks(), paper: id }; saveTweaks(nt); refreshTweaks(); }, false);
  }

  // ——— Edit mode protocol ———
  window.addEventListener("message", e => {
    const msg = e.data || {};
    if (msg.type === "__activate_edit_mode") {
      document.getElementById("tweaks").classList.remove("hidden");
    } else if (msg.type === "__deactivate_edit_mode") {
      document.getElementById("tweaks").classList.add("hidden");
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    // Build pages
    document.getElementById("book").innerHTML = window.buildPages();

    // Init language
    let lang = "mn";
    try { lang = localStorage.getItem(LS_LANG) || "mn"; } catch (e) {}
    setLang(lang);

    // Lang buttons
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.addEventListener("click", () => setLang(btn.dataset.lang));
    });

    // Tweaks
    refreshTweaks();
    document.getElementById("tweaks-close").addEventListener("click", () => {
      document.getElementById("tweaks").classList.add("hidden");
    });

    // Announce edit mode available
    try {
      window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    } catch (e) {}
  });
})();
