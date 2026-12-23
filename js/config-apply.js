/**
 * Shared configuration applier, i18n, URL param utilities, and safe escaping.
 * Single source of truth: window.INVITE (from data/invite.config.js).
 */
(function () {
  "use strict";

  const STORAGE_KEY = "dv_invite_lang";

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (_) {
      /* Ignore storage quota or private-mode restrictions */
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getParams() {
    return new URLSearchParams(window.location.search);
  }

  function sanitizeGuestName(raw) {
    if (!raw) return "";
    const cleaned = String(raw)
      .replace(/[\u0000-\u001F\u007F]/g, "")
      .replace(/\s+/g, " ")
      .trim();
    return cleaned.slice(0, 40);
  }

  function getGuestName() {
    return sanitizeGuestName(getParams().get("to") || "");
  }

  function resolveInitialLang() {
    const cfg = window.INVITE || {};
    const paramLang = (getParams().get("lang") || "").toLowerCase();
    if (paramLang === "en" || paramLang === "ta") {
      safeStorageSet(STORAGE_KEY, paramLang);
      return paramLang;
    }
    const stored = (safeStorageGet(STORAGE_KEY) || "").toLowerCase();
    if (stored === "en" || stored === "ta") {
      return stored;
    }
    return (cfg.meta && cfg.meta.defaultLang) || "en";
  }

  let currentLang = resolveInitialLang();

  function applyThemeTokens() {
    const colors = window.INVITE && window.INVITE.theme && window.INVITE.theme.colors;
    if (!colors) return;
    const root = document.documentElement.style;
    const map = {
      primary: "--emerald",
      deepBg: "--emerald-deep",
      nightBg: "--emerald-night",
      primarySoft: "--emerald-soft",
      accent: "--rose-gold",
      accentLight: "--rose-gold-light",
      accentDeep: "--rose-gold-deep",
      blush: "--blush",
      blushSoft: "--blush-soft",
      ivory: "--ivory",
      ivoryWarm: "--ivory-warm",
      inkLight: "--ink-light",
      inkMuted: "--ink-muted",
      inkDark: "--ink-dark",
    };
    Object.keys(map).forEach((k) => {
      if (colors[k]) root.setProperty(map[k], colors[k]);
    });
  }

  function t(val, lang) {
    const target = lang || currentLang;
    if (val == null) return "";
    if (typeof val === "string") return val;
    if (typeof val === "object") {
      return val[target] != null ? val[target] : (val.en != null ? val.en : "");
    }
    return String(val);
  }

  function setLang(lang) {
    if (lang !== "en" && lang !== "ta") return;
    currentLang = lang;
    safeStorageSet(STORAGE_KEY, lang);
    document.documentElement.setAttribute("lang", lang);

    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    } catch (_) {
      /* file:// or restricted history */
    }

    updateLangButtons();
    window.dispatchEvent(new CustomEvent("invite:langchange", { detail: { lang } }));
  }

  function toggleLang() {
    setLang(currentLang === "en" ? "ta" : "en");
  }

  function updateLangButtons() {
    const cfg = window.INVITE || {};
    const copy = cfg.copy || {};
    document.querySelectorAll("[data-lang-opt]").forEach((el) => {
      const code = el.getAttribute("data-lang-opt");
      el.textContent = code === "ta" ? (copy.langLabelTa || "தமிழ்") : (copy.langLabelEn || "EN");
      el.classList.toggle("is-active", code === currentLang);
    });
  }

  function buildPageHref(page) {
    const params = new URLSearchParams();
    params.set("lang", currentLang);
    const guest = getGuestName();
    if (guest) params.set("to", guest);
    return `${page}?${params.toString()}`;
  }

  function buildShareUrl() {
    const base = window.location.origin + window.location.pathname.replace(/invitation\.html$/i, "index.html");
    const params = new URLSearchParams();
    params.set("lang", currentLang);
    const guest = getGuestName();
    if (guest) params.set("to", guest);
    return `${base}?${params.toString()}`;
  }

  function getVenueMapsUrl(venue) {
    if (venue.mapsUrl && venue.mapsUrl.trim()) return venue.mapsUrl.trim();
    const query = venue.queryName || `${t(venue.name, "en")} Kalayarkovil`;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  function getVenueEmbedUrl(venue) {
    if (venue.embedUrl && venue.embedUrl.trim()) return venue.embedUrl.trim();
    const query = venue.queryName || `${t(venue.name, "en")} Kalayarkovil`;
    return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  }

  function bindMonograms() {
    const mono = (window.INVITE && window.INVITE.monogram && window.INVITE.monogram.text) || "";
    document.querySelectorAll("[data-bind-monogram]").forEach((el) => {
      el.textContent = mono;
    });
  }

  function updateDocumentMeta() {
    const cfg = window.INVITE;
    if (!cfg || !cfg.meta) return;
    const page = document.body.getAttribute("data-page") || "cover";
    const titleObj = cfg.meta.title && cfg.meta.title[page];
    if (titleObj) document.title = t(titleObj);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme && cfg.meta.themeColor) {
      metaTheme.setAttribute("content", cfg.meta.themeColor);
    }
  }

  applyThemeTokens();
  document.documentElement.setAttribute("lang", currentLang);

  document.addEventListener("DOMContentLoaded", () => {
    updateLangButtons();
    bindMonograms();
    updateDocumentMeta();
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        if (window.InviteMotion && window.InviteMotion.haptic) {
          window.InviteMotion.haptic(10);
        }
        toggleLang();
      });
    }
  });

  window.InviteCore = {
    getLang: () => currentLang,
    setLang,
    toggleLang,
    t,
    escapeHtml,
    getGuestName,
    buildPageHref,
    buildShareUrl,
    getVenueMapsUrl,
    getVenueEmbedUrl,
    updateLangButtons,
    updateDocumentMeta,
  };
})();
