/**
 * Invitation Page Controller (invitation.html)
 * - Iris-open entrance transition when navigated from cover
 * - Populates all 7 editorial sections from window.INVITE
 * - Live IST countdown with "Celebrating Today" and "Thank You" states
 * - Dual-venue accessible tabs + lazy-loaded Google Maps embeds
 * - Web Share API + copy-link toast fallback
 * - Instant multi-wave celebration burst on single tap of the footer medallion
 */
(function () {
  "use strict";

  const core = window.InviteCore;
  const cfg = window.INVITE;
  let activeVenueIndex = 0;
  let countdownTimer = null;
  let toastTimer = null;
  const loadedEmbeds = new Set();
  let mapSectionEntered = false;

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function playIrisOpen() {
    const iris = document.getElementById("iris-overlay");
    if (!iris) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("iris") !== "1" || (window.InviteMotion && window.InviteMotion.prefersReduced())) {
      return;
    }

    iris.classList.add("is-covering");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        iris.classList.remove("is-covering");
        iris.classList.add("is-opening");
        window.setTimeout(() => {
          iris.classList.remove("is-opening");
        }, 900);
      });
    });

    try {
      const url = new URL(window.location.href);
      url.searchParams.delete("iris");
      window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    } catch (_) {
      /* ignore */
    }
  }

  function renderInvitation() {
    if (!cfg || !core) return;
    const t = core.t;

    /* Floating controls */
    const backLink = document.getElementById("back-cover-link");
    if (backLink) backLink.setAttribute("href", core.buildPageHref("index.html"));
    setText("back-cover-label", t(cfg.copy.backToCover));
    setText("print-banner", t(cfg.copy.printBanner));

    /* Section 1 — Folio Card */
    const invText = t(cfg.invocation).trim();
    const invEl = document.getElementById("folio-invocation");
    if (invEl) {
      invEl.textContent = invText;
      invEl.hidden = !invText;
    }

    const guestName = core.getGuestName();
    const guestEl = document.getElementById("folio-guest-line");
    if (guestEl) {
      if (guestName) {
        const parts = [
          t(cfg.copy.guestGreetingPrefix).trim(),
          core.escapeHtml(guestName),
          t(cfg.copy.guestGreetingSuffix).trim(),
        ].filter(Boolean);
        guestEl.innerHTML = parts.join(" ");
        guestEl.hidden = false;
      } else {
        guestEl.hidden = true;
      }
    }

    setText("folio-invite-sentence", t(cfg.copy.headlineInvite));
    setText("folio-bride-name", t(cfg.couple.bride.fullName));
    setText("folio-bride-qual", t(cfg.couple.bride.qualification));
    setText("folio-connector", t(cfg.couple.connector));
    setText("folio-groom-name", t(cfg.couple.groom.fullName));
    setText("folio-groom-qual", t(cfg.couple.groom.qualification));

    /* Parent panels: Line 1 = person1, Line 2 = "& person2" (each nowrap) */
    setText("bride-parents-heading", t(cfg.parents.bride.heading));
    setText("bride-parents-relation", t(cfg.parents.bride.relation));
    setText("bride-parent-1", t(cfg.parents.bride.person1));
    setText("bride-parent-2", `${cfg.parents.bride.amp} ${t(cfg.parents.bride.person2)}`);

    setText("groom-parents-heading", t(cfg.parents.groom.heading));
    setText("groom-parents-relation", t(cfg.parents.groom.relation));
    setText("groom-parent-1", t(cfg.parents.groom.person1));
    setText("groom-parent-2", `${cfg.parents.groom.amp} ${t(cfg.parents.groom.person2)}`);

    /* Section 2 — Countdown labels */
    setText("countdown-heading", t(cfg.copy.countdownHeading));
    setText("countdown-sub", t(cfg.copy.countdownSub));
    setText("cd-label-days", t(cfg.copy.countdownUnits.days));
    setText("cd-label-hours", t(cfg.copy.countdownUnits.hours));
    setText("cd-label-minutes", t(cfg.copy.countdownUnits.minutes));
    setText("cd-label-seconds", t(cfg.copy.countdownUnits.seconds));
    setText("countdown-quote", t(cfg.copy.countdownQuote));
    updateCountdown();

    /* Section 3 — When & Where */
    setText("when-where-eyebrow", t(cfg.copy.whenWhereEyebrow));
    setText("when-where-heading", t(cfg.copy.whenWhereHeading));
    setText("card-date-label", t(cfg.copy.cards.date.label));
    setText("card-date-primary", t(cfg.copy.cards.date.primary));
    setText("card-date-highlight", t(cfg.copy.cards.date.highlight));
    setText("card-date-detail", t(cfg.copy.cards.date.detail));

    const temple = cfg.venues[0];
    const mahal = cfg.venues[1];
    setText("card-muh-label", t(cfg.copy.cards.muhurtham.label));
    setText("card-muh-time", t(cfg.copy.cards.muhurtham.time));
    setText("card-muh-venue", t(temple.name));
    setText("card-muh-address", t(temple.addressLine));

    setText("card-rec-label", t(cfg.copy.cards.reception.label));
    setText("card-rec-time", t(cfg.copy.cards.reception.time));
    setText("card-rec-venue", t(mahal.name));
    setText("card-rec-address", t(mahal.addressLine));
    setText("card-rec-lunch", t(cfg.copy.cards.reception.lunch));
    setText("schedule-directions-label", t(cfg.copy.getDirections));

    /* Section 4 — Pull Quote */
    setText("pull-quote", t(cfg.copy.pullQuote));
    setText("pull-quote-attr", t(cfg.copy.pullQuoteAttr));

    /* Section 5 — Location & Maps */
    setText("location-eyebrow", t(cfg.copy.locationEyebrow));
    setText("location-heading", t(cfg.copy.locationHeading));
    renderVenueTabsAndPanels();

    /* Section 6 — Actions */
    setText("actions-heading", t(cfg.copy.actionsHeading));
    setText("actions-sub", t(cfg.copy.actionsSub));
    setText("action-directions-label", t(cfg.copy.getDirections));
    setText("action-share-label", t(cfg.copy.shareInvite));
    syncDirectionsBtn();

    /* Section 7 — Interactive Footer */
    setText("footer-monogram", cfg.monogram.text);
    const crestBtn = document.getElementById("crest-medallion");
    if (crestBtn) crestBtn.setAttribute("aria-label", t(cfg.monogram.ariaLabel));
    setText("footer-hashtag", cfg.hashtag);
    setText("compliments-heading", t(cfg.copy.complimentsHeading));
    setText("compliments-line", t(cfg.copy.complimentsLine));
    setText("footer-closing", t(cfg.copy.closingLine));

    core.updateDocumentMeta();
  }

  /* ==========================================================================
     LIVE IST COUNTDOWN (20 Jan 2027, 09:00 IST)
     ========================================================================== */
  function pad2(n) {
    return String(Math.max(0, Math.floor(n))).padStart(2, "0");
  }

  function updateCountdown() {
    const grid = document.getElementById("countdown-grid");
    const stateWrap = document.getElementById("countdown-state");
    const stateTitle = document.getElementById("countdown-state-title");
    const stateBody = document.getElementById("countdown-state-body");
    if (!grid || !stateWrap || !cfg) return;

    const now = Date.now();
    const startMs = Date.parse(cfg.schedule.muhurthamStartIso);
    const endMs = Date.parse(cfg.schedule.celebrationEndIso);
    const t = core.t;

    if (now < startMs) {
      const diff = startMs - now;
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);
      setText("cd-days", pad2(days));
      setText("cd-hours", pad2(hours));
      setText("cd-minutes", pad2(minutes));
      setText("cd-seconds", pad2(seconds));
      grid.hidden = false;
      stateWrap.hidden = true;
    } else if (now <= endMs) {
      grid.hidden = true;
      stateWrap.hidden = false;
      if (stateTitle) stateTitle.textContent = t(cfg.copy.countdownStates.todayTitle);
      if (stateBody) stateBody.textContent = t(cfg.copy.countdownStates.todayBody);
    } else {
      grid.hidden = true;
      stateWrap.hidden = false;
      if (stateTitle) stateTitle.textContent = t(cfg.copy.countdownStates.afterTitle);
      if (stateBody) stateBody.textContent = t(cfg.copy.countdownStates.afterBody);
    }
  }

  /* ==========================================================================
     DUAL-VENUE TABS & LAZY-LOADED GOOGLE MAPS IFRAMES
     ========================================================================== */
  function loadVenueIframe(venueId) {
    if (loadedEmbeds.has(venueId)) return;
    const holder = document.querySelector(`.venue-map-wrap[data-venue-id="${venueId}"]`);
    if (!holder) return;
    const venue = cfg.venues.find((v) => v.id === venueId);
    if (!venue) return;

    const iframe = document.createElement("iframe");
    iframe.className = "venue-map-iframe";
    iframe.loading = "lazy";
    iframe.referrerPolicy = "no-referrer-when-downgrade";
    iframe.title = `${core.t(venue.name)} map`;
    iframe.src = core.getVenueEmbedUrl(venue);
    iframe.allowFullscreen = true;
    holder.appendChild(iframe);
    loadedEmbeds.add(venueId);
  }

  function syncDirectionsBtn() {
    const btn = document.getElementById("action-directions-btn");
    if (!btn || !cfg.venues[activeVenueIndex]) return;
    btn.setAttribute("href", core.getVenueMapsUrl(cfg.venues[activeVenueIndex]));
  }

  function selectVenueTab(idx) {
    activeVenueIndex = idx;
    const tabs = document.querySelectorAll(".venue-tab");
    const panels = document.querySelectorAll(".venue-panel");
    tabs.forEach((tab, i) => {
      const selected = i === idx;
      tab.setAttribute("aria-selected", String(selected));
      tab.setAttribute("tabindex", selected ? "0" : "-1");
    });
    panels.forEach((panel, i) => {
      panel.hidden = i !== idx;
    });
    const activeVenue = cfg.venues[idx];
    if (activeVenue && mapSectionEntered) {
      loadVenueIframe(activeVenue.id);
    }
    syncDirectionsBtn();
  }

  function renderVenueTabsAndPanels() {
    const tabList = document.getElementById("venue-tabs");
    const panelsWrap = document.getElementById("venue-panels");
    if (!tabList || !panelsWrap || !cfg.venues) return;
    const t = core.t;
    const esc = core.escapeHtml;

    /* Preserve loaded iframe elements across language switch by rebuilding only if empty */
    if (!panelsWrap.children.length) {
      tabList.innerHTML = "";
      panelsWrap.innerHTML = "";

      cfg.venues.forEach((venue, i) => {
        const tab = document.createElement("button");
        tab.type = "button";
        tab.id = `tab-${venue.id}`;
        tab.className = "venue-tab";
        tab.setAttribute("role", "tab");
        tab.setAttribute("aria-controls", `panel-${venue.id}`);
        tab.setAttribute("aria-selected", String(i === activeVenueIndex));
        tab.setAttribute("tabindex", i === activeVenueIndex ? "0" : "-1");
        tab.addEventListener("click", () => selectVenueTab(i));
        tab.addEventListener("keydown", (e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            const next = (i + (e.key === "ArrowRight" ? 1 : -1) + cfg.venues.length) % cfg.venues.length;
            selectVenueTab(next);
            const nextTab = document.getElementById(`tab-${cfg.venues[next].id}`);
            if (nextTab) nextTab.focus();
          }
        });
        tabList.appendChild(tab);

        const panel = document.createElement("div");
        panel.id = `panel-${venue.id}`;
        panel.className = "venue-panel";
        panel.setAttribute("role", "tabpanel");
        panel.setAttribute("aria-labelledby", `tab-${venue.id}`);
        panel.hidden = i !== activeVenueIndex;
        panel.innerHTML =
          `<div class="venue-panel-head">` +
          `<p class="venue-role" data-v-role></p>` +
          `<h3 class="venue-name" data-v-name></h3>` +
          `<p class="venue-address" data-v-addr></p>` +
          `<p class="venue-time" data-v-time></p>` +
          `</div>` +
          `<div class="venue-map-wrap" data-venue-id="${esc(venue.id)}">` +
          `<p class="venue-map-placeholder" data-v-hint></p>` +
          `</div>` +
          `<div class="venue-panel-foot">` +
          `<a class="btn-secondary btn-magnetic" data-v-link target="_blank" rel="noopener noreferrer">` +
          `<svg class="btn-icon" viewBox="0 0 24 24" aria-hidden="true">` +
          `<path d="M12 21s7-5.9 7-11a7 7 0 1 0-14 0c0 5.1 7 11 7 11Z" fill="none" stroke="currentColor" stroke-width="1.7" />` +
          `<circle cx="12" cy="10" r="2.6" fill="none" stroke="currentColor" stroke-width="1.7" />` +
          `</svg>` +
          `<span class="btn-label" data-v-btn></span>` +
          `</a>` +
          `</div>`;
        panelsWrap.appendChild(panel);
      });
    }

    cfg.venues.forEach((venue) => {
      const tab = document.getElementById(`tab-${venue.id}`);
      if (tab) tab.textContent = t(venue.tabLabel);

      const panel = document.getElementById(`panel-${venue.id}`);
      if (!panel) return;
      panel.querySelector("[data-v-role]").textContent = t(venue.role);
      panel.querySelector("[data-v-name]").textContent = t(venue.name);
      panel.querySelector("[data-v-addr]").textContent = t(venue.addressLine);
      panel.querySelector("[data-v-time]").textContent = t(venue.time);
      panel.querySelector("[data-v-hint]").textContent = t(cfg.copy.mapLoadingHint);
      panel.querySelector("[data-v-btn]").textContent = t(cfg.copy.openInMaps);
      panel.querySelector("[data-v-link]").setAttribute("href", core.getVenueMapsUrl(venue));
    });
  }

  function observeMapSection() {
    const loc = document.getElementById("section-location");
    if (!loc) return;
    if (!("IntersectionObserver" in window)) {
      mapSectionEntered = true;
      loadVenueIframe(cfg.venues[activeVenueIndex].id);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          mapSectionEntered = true;
          loadVenueIframe(cfg.venues[activeVenueIndex].id);
          io.disconnect();
        }
      },
      { rootMargin: "360px 0px" }
    );
    io.observe(loc);
  }

  /* ==========================================================================
     SHARE INVITATION & TOAST
     ========================================================================== */
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add("is-shown"));
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-shown");
      window.setTimeout(() => {
        toast.hidden = true;
      }, 320);
    }, 2800);
  }

  function initShare() {
    const btn = document.getElementById("action-share-btn");
    if (!btn) return;
    btn.addEventListener("click", async () => {
      const shareUrl = core.buildShareUrl();
      const shareData = {
        title: core.t(cfg.copy.shareTitle),
        text: core.t(cfg.copy.shareText),
        url: shareUrl,
      };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(shareUrl);
          showToast(core.t(cfg.copy.copiedToast));
          return;
        } catch (_) {
          /* fall through */
        }
      }

      try {
        const tmp = document.createElement("textarea");
        tmp.value = shareUrl;
        tmp.setAttribute("readonly", "");
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        const ok = document.execCommand("copy");
        tmp.remove();
        showToast(core.t(ok ? cfg.copy.copiedToast : cfg.copy.copyFailToast));
      } catch (_) {
        showToast(core.t(cfg.copy.copyFailToast));
      }
    });
  }

  /* ==========================================================================
     INTERACTIVE FOOTER CREST MEDALLION (SINGLE TAP -> MEGA BURST)
     ========================================================================== */
  function initCrestMedallion() {
    const btn = document.getElementById("crest-medallion");
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (window.InviteMotion && window.InviteMotion.celebrateBurst) {
        window.InviteMotion.celebrateBurst(btn);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    playIrisOpen();
    renderInvitation();
    observeMapSection();
    initShare();
    initCrestMedallion();
    countdownTimer = window.setInterval(updateCountdown, 1000);
    window.addEventListener("invite:langchange", renderInvitation);
    window.addEventListener("beforeunload", () => {
      if (countdownTimer) window.clearInterval(countdownTimer);
    });
  });
})();
