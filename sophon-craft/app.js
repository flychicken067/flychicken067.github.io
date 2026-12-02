/**
 * [INPUT]: 依赖 index.html 中的 WAI-ARIA tablist、智子五阶倒金字塔 SVG 节点与三体贴纸切换控件
 * [OUTPUT]: 提供方向键切幕、View Transitions 平滑过渡、金字塔聚光交互、三体贴纸切换与可变轴实时调参
 * [POS]: poteto-slide-craft 的前端交互控制器，零第三方运行时依赖
 * [PROTOCOL]: Update this header on change, then check GEMINI.md
 */

const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
const panels = tabs.map((tab) =>
  document.querySelector(`[role="tabpanel"][aria-labelledby="${tab.id}"]`)
);

/* === 1. ACCESSIBLE TAB SELECTION + VIEW TRANSITIONS === */
function applyTabState(selectedIndex, { moveFocusToTab = false, routeHeadingFocus = false } = {}) {
  tabs.forEach((tab, idx) => {
    const isSelected = idx === selectedIndex;
    tab.setAttribute("aria-selected", String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
    const panel = panels[idx];
    if (isSelected) {
      panel.removeAttribute("hidden");
    } else {
      panel.setAttribute("hidden", "until-found");
    }
  });

  if (moveFocusToTab) {
    tabs[selectedIndex].focus();
    tabs[selectedIndex].scrollIntoView({ block: "nearest", inline: "nearest" });
  } else if (routeHeadingFocus) {
    panels[selectedIndex].querySelector("h1, h2")?.focus();
  }
}

function selectTab(index, opts = {}) {
  const clamped = (index + tabs.length) % tabs.length;
  const currentIdx = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
  if (clamped === currentIdx) return;

  if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    applyTabState(clamped, opts);
    return;
  }

  const transition = document.startViewTransition(() => {
    applyTabState(clamped, { moveFocusToTab: opts.moveFocusToTab, routeHeadingFocus: false });
  });

  if (opts.routeHeadingFocus) {
    transition.finished.finally(() => {
      panels[clamped].querySelector("h1, h2")?.focus();
    });
  }
}

tabs.forEach((tab, idx) => {
  tab.addEventListener("click", () => selectTab(idx, { routeHeadingFocus: true }));
  tab.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectTab(idx + 1, { moveFocusToTab: true });
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectTab(idx - 1, { moveFocusToTab: true });
    } else if (e.key === "Home") {
      e.preventDefault();
      selectTab(0, { moveFocusToTab: true });
    } else if (e.key === "End") {
      e.preventDefault();
      selectTab(tabs.length - 1, { moveFocusToTab: true });
    }
  });
});

// Sync selection if browser Find-in-Page reveals a hidden="until-found" panel
panels.forEach((panel, idx) => {
  panel.addEventListener("beforematch", () => applyTabState(idx));
});

// Next-act storyline progression buttons ("[data-goto-tab]")
document.querySelectorAll("[data-goto-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const nextIdx = Number(btn.dataset.gotoTab);
    if (!Number.isNaN(nextIdx)) {
      selectTab(nextIdx, { routeHeadingFocus: true });
    }
  });
});

window.addEventListener("keydown", (e) => {
  const tag = document.activeElement?.tagName;
  if (document.activeElement?.isContentEditable || tag === "INPUT" || document.activeElement?.getAttribute("role") === "tab") {
    return;
  }
  const currentIdx = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
  if (e.key === "ArrowRight") {
    e.preventDefault();
    selectTab(currentIdx + 1, { routeHeadingFocus: true });
  } else if (e.key === "ArrowLeft") {
    e.preventDefault();
    selectTab(currentIdx - 1, { routeHeadingFocus: true });
  }
});

/* === 2. SOPHON 5-TIER PYRAMID FOCUS-DIMMING (SLIDE 01) === */
const pyrTiers = Array.from(document.querySelectorAll(".pyr-tier"));
const presetBtns = Array.from(document.querySelectorAll("[data-pyr-preset]"));

const PRESETS = {
  all: [0, 1, 2, 3, 4],
  top2: [0, 1],
  mid2: [2, 3],
  apex: [4],
};

function setActiveTiers(activeIndices, activePresetKey = null) {
  pyrTiers.forEach((tierEl, idx) => {
    tierEl.classList.toggle("is-dimmed", !activeIndices.includes(idx));
  });
  presetBtns.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.pyrPreset === activePresetKey));
  });
}

presetBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.pyrPreset;
    setActiveTiers(PRESETS[key] || PRESETS.top2, key);
  });
});

pyrTiers.forEach((tierEl, idx) => {
  tierEl.addEventListener("click", () => {
    setActiveTiers([idx], null);
  });
});

/* === 2B. SOPHON x IVAN STICKER SWITCHER (SLIDE 02) === */
const sophonHeroImg = document.getElementById("sophon-hero-img");
const sophonViewBtns = Array.from(document.querySelectorAll("[data-sophon-view]"));
const SOPHON_VIEWS = {
  sophon: { src: "./assets/stickers/ivan_sophon.png", rawPhoto: false },
  gates: { src: "./assets/stickers/ivan_gatekeeper.png", rawPhoto: false },
  photo: { src: "./assets/stickers/ivan_google_photo_ref.jpg", rawPhoto: true },
};

sophonViewBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = btn.dataset.sophonView;
    const cfg = SOPHON_VIEWS[mode] || SOPHON_VIEWS.sophon;
    sophonHeroImg.src = cfg.src;
    sophonHeroImg.classList.toggle("no-multiply", cfg.rawPhoto);
    sophonViewBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
  });
});

/* === 3. LIVE VARIABLE FONT & MULTIPLY STICKER LAB (SLIDE 04) === */
const rootStyle = document.documentElement.style;
const ctrlInfm = document.getElementById("ctrl-infm");
const ctrlBnce = document.getElementById("ctrl-bnce");
const ctrlWght = document.getElementById("ctrl-wght");
const valInfm = document.getElementById("val-infm");
const valBnce = document.getElementById("val-bnce");
const valWght = document.getElementById("val-wght");
const btnToggleCalt = document.getElementById("btn-toggle-calt");
const btnResetFont = document.getElementById("btn-reset-font");
const btnTogglePaper = document.getElementById("btn-toggle-paper");
const btnToggleBlend = document.getElementById("btn-toggle-blend");
const labSlideFrame = document.getElementById("lab-slide-frame");

if (ctrlInfm && ctrlBnce && ctrlWght) {
  function syncFontVars() {
    rootStyle.setProperty("--infm", ctrlInfm.value);
    rootStyle.setProperty("--bnce", ctrlBnce.value);
    rootStyle.setProperty("--wght", ctrlWght.value);
    valInfm.textContent = ctrlInfm.value;
    valBnce.textContent = ctrlBnce.value;
    valWght.textContent = ctrlWght.value;
  }

  [ctrlInfm, ctrlBnce, ctrlWght].forEach((input) => {
    input.addEventListener("input", syncFontVars);
  });

  let caltEnabled = true;
  btnToggleCalt?.addEventListener("click", () => {
    caltEnabled = !caltEnabled;
    rootStyle.setProperty("--calt-on", caltEnabled ? "1" : "0");
    btnToggleCalt.setAttribute("aria-pressed", String(caltEnabled));
    btnToggleCalt.textContent = `OpenType 随机字形 (calt): ${caltEnabled ? "ON" : "OFF"}`;
  });

  btnResetFont?.addEventListener("click", () => {
    ctrlInfm.value = "100";
    ctrlBnce.value = "25";
    ctrlWght.value = "700";
    caltEnabled = true;
    rootStyle.setProperty("--calt-on", "1");
    btnToggleCalt.setAttribute("aria-pressed", "true");
    btnToggleCalt.textContent = "OpenType 随机字形 (calt): ON";
    syncFontVars();
  });

  let warmPaper = false;
  btnTogglePaper?.addEventListener("click", () => {
    warmPaper = !warmPaper;
    labSlideFrame.classList.toggle("warm-paper", warmPaper);
    btnTogglePaper.setAttribute("aria-pressed", String(warmPaper));
  });

  let multiplyOn = true;
  btnToggleBlend?.addEventListener("click", () => {
    multiplyOn = !multiplyOn;
    labSlideFrame.classList.toggle("raw-alpha", !multiplyOn);
    btnToggleBlend.setAttribute("aria-pressed", String(multiplyOn));
    btnToggleBlend.textContent = `mix-blend-mode: multiply (${multiplyOn ? "ON" : "OFF · 露出白底方块"})`;
  });
}

function applyHashSlide() {
  const match = location.hash.match(/slide=(\d)/);
  if (match) {
    const idx = Math.max(0, Math.min(tabs.length - 1, Number(match[1]) - 1));
    applyTabState(idx);
  }
}
window.addEventListener("hashchange", applyHashSlide);
applyHashSlide();
