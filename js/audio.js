/**
 * Optional Background Audio Controller.
 * - Never autoplays before a user tap.
 * - When INVITE.audio.enabled is false, keeps button hidden with zero network
 *   requests (prevents 404 console errors when theme.mp3 is absent).
 * - When enabled: true, probes the file via HEAD and auto-hides on 404/error.
 */
(function () {
  "use strict";

  const INTENT_KEY = "dv_invite_audio_intent";
  const STATE_KEY = "dv_invite_audio_muted";
  let audioEl = null;
  let available = false;
  let isPlaying = false;

  function safeSessionGet(k) {
    try { return window.sessionStorage.getItem(k); } catch (_) { return null; }
  }
  function safeSessionSet(k, v) {
    try { window.sessionStorage.setItem(k, v); } catch (_) { /* ignore */ }
  }

  function updateButton() {
    const btn = document.getElementById("music-toggle");
    const label = document.getElementById("music-label");
    if (!btn) return;
    if (!available) {
      btn.hidden = true;
      return;
    }
    btn.hidden = false;
    btn.classList.toggle("is-muted", !isPlaying);
    btn.setAttribute("aria-pressed", String(isPlaying));
    const core = window.InviteCore;
    const copy = (window.INVITE && window.INVITE.copy) || {};
    const txt = core
      ? core.t(isPlaying ? copy.musicPauseLabel : copy.musicPlayLabel)
      : (isPlaying ? "Mute" : "Play");
    btn.setAttribute("aria-label", txt);
    if (label) label.textContent = txt;
  }

  function markIntentToPlay() {
    safeSessionSet(INTENT_KEY, "1");
    safeSessionSet(STATE_KEY, "0");
  }

  async function init() {
    const cfg = window.INVITE && window.INVITE.audio;
    const btn = document.getElementById("music-toggle");
    if (!cfg || !cfg.enabled || !cfg.src) {
      if (btn) btn.hidden = true;
      return;
    }

    try {
      const res = await fetch(cfg.src, { method: "HEAD", cache: "no-store" });
      if (!res.ok) {
        if (btn) btn.hidden = true;
        return;
      }
    } catch (_) {
      if (btn) btn.hidden = true;
      return;
    }

    available = true;
    audioEl = new Audio(cfg.src);
    audioEl.loop = true;
    audioEl.preload = "none";
    audioEl.volume = typeof cfg.volume === "number" ? cfg.volume : 0.42;

    if (btn) {
      btn.addEventListener("click", () => {
        if (!audioEl) return;
        if (isPlaying) {
          audioEl.pause();
          isPlaying = false;
          safeSessionSet(STATE_KEY, "1");
        } else {
          audioEl.play().then(() => {
            isPlaying = true;
            safeSessionSet(STATE_KEY, "0");
            updateButton();
          }).catch(() => {
            isPlaying = false;
            updateButton();
          });
        }
        updateButton();
      });
    }

    /* Resume only if user already tapped "Open Invitation" on the cover page */
    if (safeSessionGet(INTENT_KEY) === "1" && safeSessionGet(STATE_KEY) !== "1") {
      audioEl.play().then(() => {
        isPlaying = true;
        updateButton();
      }).catch(() => {
        isPlaying = false;
        updateButton();
      });
    }

    updateButton();
    window.addEventListener("invite:langchange", updateButton);
  }

  document.addEventListener("DOMContentLoaded", init);

  window.InviteAudio = {
    markIntentToPlay,
  };
})();
