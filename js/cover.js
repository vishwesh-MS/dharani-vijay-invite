/**
 * Cover Page Controller (index.html)
 * - Quick skippable blooming lotus loader (< 1.5s)
 * - Populates all copy from window.INVITE (zero hardcoded event text)
 * - Safely displays ?to=GuestName personalized greeting (escaped, <= 40 chars)
 * - Iris Gold Dissolve transition into invitation.html preserving ?lang= and ?to=
 */
(function () {
  "use strict";

  const core = window.InviteCore;
  const cfg = window.INVITE;
  let navigating = false;

  function renderCover() {
    if (!cfg || !core) return;
    const t = core.t;

    const loaderMono = document.getElementById("loader-monogram");
    if (loaderMono) loaderMono.textContent = cfg.monogram.text;

    const loaderHint = document.getElementById("loader-hint");
    if (loaderHint) loaderHint.textContent = t(cfg.copy.skipLoader);

    const coverMono = document.getElementById("cover-monogram");
    if (coverMono) coverMono.textContent = cfg.monogram.text;

    const invText = t(cfg.invocation).trim();
    const invEl = document.getElementById("cover-invocation");
    if (invEl) {
      if (invText) {
        invEl.textContent = invText;
        invEl.hidden = false;
      } else {
        invEl.hidden = true;
      }
    }

    const kicker = document.getElementById("cover-kicker");
    if (kicker) kicker.textContent = t(cfg.copy.coverKicker);

    const brideEl = document.getElementById("cover-bride");
    if (brideEl) brideEl.textContent = t(cfg.couple.bride.displayName);

    const connEl = document.getElementById("cover-connector");
    if (connEl) connEl.textContent = t(cfg.couple.connector);

    const groomEl = document.getElementById("cover-groom");
    if (groomEl) groomEl.textContent = t(cfg.couple.groom.displayName);

    const ribbon = document.getElementById("cover-ribbon");
    if (ribbon) ribbon.textContent = t(cfg.copy.coverRibbon);

    const openLabel = document.getElementById("open-invite-label");
    if (openLabel) openLabel.textContent = t(cfg.copy.openCta);

    /* Personalized ?to=GuestName greeting (safely HTML-escaped via textContent, capped at 40 chars) */
    const guestName = core.getGuestName();
    const guestWrap = document.getElementById("cover-guest");
    const guestText = document.getElementById("cover-guest-text");
    if (guestWrap && guestText) {
      if (guestName) {
        const prefix = t(cfg.copy.guestGreetingPrefix).trim();
        const suffix = t(cfg.copy.guestGreetingSuffix).trim();
        const safeName = core.escapeHtml(guestName);
        guestText.innerHTML = [prefix, safeName, suffix].filter(Boolean).join(" ");
        guestWrap.hidden = false;
      } else {
        guestWrap.hidden = true;
      }
    }

    core.updateDocumentMeta();
  }

  function initLoader() {
    const loader = document.getElementById("lotus-loader");
    if (!loader) return;

    let dismissed = false;
    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      loader.classList.add("is-done");
      loader.setAttribute("aria-hidden", "true");
      window.setTimeout(() => {
        loader.style.display = "none";
      }, 480);
    };

    const delay = window.InviteMotion && window.InviteMotion.prefersReduced() ? 220 : 1220;
    const timer = window.setTimeout(dismiss, delay);

    loader.addEventListener("click", () => {
      window.clearTimeout(timer);
      dismiss();
    });

    loader.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
        e.preventDefault();
        window.clearTimeout(timer);
        dismiss();
      }
    });
  }

  function initOpenTransition() {
    const btn = document.getElementById("open-invite-btn");
    const iris = document.getElementById("iris-overlay");
    if (!btn) return;

    btn.addEventListener("click", () => {
      if (navigating) return;
      navigating = true;

      if (window.InviteAudio) {
        window.InviteAudio.markIntentToPlay();
      }

      const target = `${core.buildPageHref("invitation.html")}&iris=1`;
      if (!iris || (window.InviteMotion && window.InviteMotion.prefersReduced())) {
        window.location.href = target;
        return;
      }

      iris.classList.add("is-closing");
      window.setTimeout(() => {
        window.location.href = target;
      }, 540);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderCover();
    initLoader();
    initOpenTransition();
    window.addEventListener("invite:langchange", renderCover);
  });
})();
