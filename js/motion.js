/**
 * Motion & Micro-Interaction Engine — Rose-Gold Temple Garden
 * - Ambient Drifting Petals Canvas (jasmine + rose petals, paused when hidden)
 * - Pointer Aura & Cursor/Touch Trails (5-petal blossoms, hearts, gold glitter)
 * - Card 3D Perspective Tilt (±3°) + Rose-Gold Sheen (--mx, --my) + Icon Shift (--ix, --iy)
 * - Magnetic Buttons (desktop hover), Tap Ripple, Subtle Haptics
 * - Scroll Progress Bar, Scroll Reveal & Self-Drawing Vine Dividers
 * - Instant High-Volume Multi-Wave Celebration Burst for Footer Medallion
 * - Strictly honors prefers-reduced-motion: reduce
 */
(function () {
  "use strict";

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isTouchDevice = () =>
    window.matchMedia("(hover: none), (pointer: coarse)").matches;

  function prefersReduced() {
    return reducedMotionQuery.matches;
  }

  function haptic(ms) {
    try {
      if (
        navigator.vibrate &&
        (!navigator.userActivation || navigator.userActivation.isActive)
      ) {
        navigator.vibrate(ms || 12);
      }
    } catch (_) {
      /* Ignore unsupported haptic APIs */
    }
  }

  /* ==========================================================================
     1. INLINE SVG PARTICLE SHAPES (5-Petal Blossom, Heart, Gold Glitter)
     ========================================================================== */
  const PARTICLE_COLORS = [
    "#E58FA2", // baby rose pink
    "#F2A689", // warm peach
    "#C96F66", // rose-gold coral
    "#9E485B", // deep rosewood accent
    "#F7B8C5", // soft blush pink
  ];

  function createParticleSvg(kind, color) {
    if (kind === "blossom") {
      return (
        `<svg viewBox="0 0 24 24" aria-hidden="true">` +
        `<g fill="${color}" transform="translate(12 12)">` +
        `<ellipse cx="0" cy="-5.2" rx="2.9" ry="4.6" transform="rotate(0)" />` +
        `<ellipse cx="0" cy="-5.2" rx="2.9" ry="4.6" transform="rotate(72)" />` +
        `<ellipse cx="0" cy="-5.2" rx="2.9" ry="4.6" transform="rotate(144)" />` +
        `<ellipse cx="0" cy="-5.2" rx="2.9" ry="4.6" transform="rotate(216)" />` +
        `<ellipse cx="0" cy="-5.2" rx="2.9" ry="4.6" transform="rotate(288)" />` +
        `<circle cx="0" cy="0" r="2.2" fill="#FFF6F0" />` +
        `</g></svg>`
      );
    }
    if (kind === "heart") {
      return (
        `<svg viewBox="0 0 24 24" aria-hidden="true">` +
        `<path d="M12 20.5c-.4 0-.8-.2-1.1-.4C5.4 15.6 2.5 12.6 2.5 8.9 2.5 6 4.7 3.8 7.5 3.8c1.7 0 3.4.9 4.5 2.4 1.1-1.5 2.8-2.4 4.5-2.4 2.8 0 5 2.2 5 5.1 0 3.7-2.9 6.7-8.4 11.2-.3.2-.7.4-1.1.4z" fill="${color}" />` +
        `</svg>`
      );
    }
    /* Gold glitter star / diamond */
    return (
      `<svg viewBox="0 0 24 24" aria-hidden="true">` +
      `<path d="M12 1.5 L14.4 9.6 L22.5 12 L14.4 14.4 L12 22.5 L9.6 14.4 L1.5 12 L9.6 9.6 Z" fill="${color}" />` +
      `</svg>`
    );
  }

  let fxLayer = null;
  let activeParticles = 0;
  const MAX_PARTICLES = 150;

  function spawnParticle(opts) {
    if (prefersReduced()) return;
    if (!fxLayer) fxLayer = document.getElementById("fx-layer");
    if (!fxLayer || activeParticles >= MAX_PARTICLES) return;

    const kind = opts.kind || ["blossom", "heart", "glitter"][Math.floor(Math.random() * 3)];
    const color = opts.color || PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
    const size = opts.size || (kind === "blossom" ? 13 + Math.random() * 8 : kind === "heart" ? 10 + Math.random() * 6 : 8 + Math.random() * 7);

    const el = document.createElement("span");
    el.className = "fx-particle";
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.innerHTML = createParticleSvg(kind, color);
    fxLayer.appendChild(el);
    activeParticles += 1;

    const startX = opts.x;
    const startY = opts.y;
    const vx = opts.vx;
    const vy = opts.vy;
    const gravity = opts.gravity != null ? opts.gravity : 240;
    const rotStart = Math.random() * 360;
    const rotSpeed = (Math.random() - 0.5) * 320;
    const duration = opts.duration || (850 + Math.random() * 550);
    const swayAmp = opts.swayAmp != null ? opts.swayAmp : 12 + Math.random() * 18;
    const swayFreq = 3 + Math.random() * 3;
    const t0 = performance.now();

    function frame(now) {
      const elapsed = now - t0;
      const p = elapsed / duration;
      if (p >= 1) {
        el.remove();
        activeParticles = Math.max(0, activeParticles - 1);
        return;
      }
      const sec = elapsed / 1000;
      const easeOut = 1 - Math.pow(1 - p, 2);
      const x = startX + vx * sec * (1 - p * 0.28) + Math.sin(sec * swayFreq) * swayAmp * p;
      const y = startY + vy * sec + 0.5 * gravity * sec * sec;
      const scale = opts.scaleEnd != null ? (1 - p * (1 - opts.scaleEnd)) : (0.55 + easeOut * 0.55) * (1 - p * 0.35);
      const opacity = p < 0.14 ? p / 0.14 : Math.max(0, 1 - (p - 0.14) / 0.86);
      const rot = rotStart + rotSpeed * sec;
      el.style.transform = `translate3d(${x - size / 2}px, ${y - size / 2}px, 0) rotate(${rot}deg) scale(${scale})`;
      el.style.opacity = opacity.toFixed(3);
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  function spawnMiniBurst(x, y, count) {
    if (prefersReduced()) return;
    const n = count || 6;
    for (let i = 0; i < n; i++) {
      const angle = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.55;
      const speed = 55 + Math.random() * 85;
      spawnParticle({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 45,
        gravity: 190,
        duration: 720 + Math.random() * 380,
      });
    }
  }

  /* Multi-wave high-volume fountain burst for the footer raised crest medallion */
  function celebrateBurst(originEl) {
    haptic(28);
    if (!originEl) return;

    originEl.classList.remove("is-bursting");
    void originEl.offsetWidth; // restart CSS spring halo animation
    originEl.classList.add("is-bursting");
    window.setTimeout(() => originEl.classList.remove("is-bursting"), 1150);

    if (prefersReduced()) return;

    const rect = originEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const launchWave = (count, spreadSpeed, liftMin, liftMax, delay) => {
      window.setTimeout(() => {
        for (let i = 0; i < count; i++) {
          const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.15;
          const speed = spreadSpeed * (0.45 + Math.random() * 0.85);
          const lift = liftMin + Math.random() * (liftMax - liftMin);
          const kinds = ["blossom", "heart", "glitter", "blossom", "glitter"];
          spawnParticle({
            x: cx + (Math.random() - 0.5) * 26,
            y: cy + (Math.random() - 0.5) * 18,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - lift,
            gravity: 255,
            duration: 1450 + Math.random() * 900,
            kind: kinds[i % kinds.length],
            size: 11 + Math.random() * 14,
            swayAmp: 16 + Math.random() * 28,
            scaleEnd: 0.35,
          });
        }
      }, delay);
    };

    /* 3 immediate joyous waves (~72 particles total) */
    launchWave(30, 310, 90, 210, 0);
    launchWave(24, 240, 140, 260, 130);
    launchWave(18, 360, 60, 175, 260);
  }

  /* ==========================================================================
     2. AMBIENT DRIFTING PETALS CANVAS (Jasmine & Rose Petals)
     ========================================================================== */
  function initDriftingPetals() {
    const canvas = document.getElementById("ambient-canvas");
    if (!canvas || prefersReduced()) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let petals = [];
    let rafId = null;
    let lastTime = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = width < 520 ? 18 : 28;
      if (petals.length < count) {
        while (petals.length < count) petals.push(makePetal(true));
      } else if (petals.length > count) {
        petals = petals.slice(0, count);
      }
    }

    function makePetal(randomY) {
      const isJasmine = Math.random() < 0.48;
      return {
        x: Math.random() * (width || 400),
        y: randomY ? Math.random() * (height || 800) : -24,
        r: isJasmine ? 3.5 + Math.random() * 3.5 : 5 + Math.random() * 5.5,
        vy: isJasmine ? 16 + Math.random() * 14 : 20 + Math.random() * 18,
        vx: -8 + Math.random() * 16,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.6 + Math.random() * 0.9,
        swayAmp: 12 + Math.random() * 20,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.9,
        alpha: isJasmine ? 0.56 + Math.random() * 0.28 : 0.40 + Math.random() * 0.28,
        kind: isJasmine ? "jasmine" : "rose",
        tint: isJasmine ? "#FFFFFF" : (Math.random() < 0.55 ? "#F2A5B7" : "#F3BA9C"),
      };
    }

    function drawPetal(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.tint;

      if (p.kind === "jasmine") {
        /* Soft 5-petal tiny jasmine blossom with delicate peach edge */
        ctx.strokeStyle = "rgba(212, 138, 120, 0.35)";
        ctx.lineWidth = 0.6;
        for (let i = 0; i < 5; i++) {
          ctx.rotate((Math.PI * 2) / 5);
          ctx.beginPath();
          ctx.ellipse(0, -p.r * 0.72, p.r * 0.34, p.r * 0.62, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.fillStyle = "#E59882";
        ctx.beginPath();
        ctx.arc(0, 0, p.r * 0.28, 0, Math.PI * 2);
        ctx.fill();
      } else {
        /* Soft teardrop rose petal */
        ctx.beginPath();
        ctx.moveTo(0, -p.r);
        ctx.bezierCurveTo(p.r * 0.95, -p.r * 0.35, p.r * 0.8, p.r * 0.78, 0, p.r);
        ctx.bezierCurveTo(-p.r * 0.8, p.r * 0.78, -p.r * 0.95, -p.r * 0.35, 0, -p.r);
        ctx.fill();
      }

      ctx.restore();
    }

    function tick(now) {
      if (document.hidden || prefersReduced()) {
        rafId = null;
        return;
      }
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.swayPhase += p.swaySpeed * dt;
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(p.swayPhase) * p.swayAmp * 0.5) * dt;
        p.rot += p.rotSpeed * dt;

        if (p.y > height + 30) {
          petals[i] = makePetal(false);
        } else if (p.x < -30) {
          p.x = width + 24;
        } else if (p.x > width + 30) {
          p.x = -24;
        }
        drawPetal(petals[i]);
      }

      rafId = requestAnimationFrame(tick);
    }

    function start() {
      if (rafId || document.hidden || prefersReduced()) return;
      lastTime = 0;
      rafId = requestAnimationFrame(tick);
    }

    function stop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    resize();
    start();

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
      else start();
    });
    reducedMotionQuery.addEventListener("change", () => {
      if (prefersReduced()) {
        stop();
        ctx.clearRect(0, 0, width, height);
      } else {
        start();
      }
    });
  }

  /* ==========================================================================
     3. POINTER GLOW AURA + DESKTOP/MOBILE PARTICLE TRAILS
     ========================================================================== */
  function initPointerAndTrails() {
    if (prefersReduced()) return;
    const aura = document.getElementById("pointer-aura");
    let targetX = -400;
    let targetY = -400;
    let curX = -400;
    let curY = -400;
    let lastTrailAt = 0;

    if (aura && !isTouchDevice()) {
      function auraLoop() {
        if (!prefersReduced() && !document.hidden) {
          curX += (targetX - curX) * 0.14;
          curY += (targetY - curY) * 0.14;
          aura.style.transform = `translate3d(${curX - 140}px, ${curY - 140}px, 0)`;
        }
        requestAnimationFrame(auraLoop);
      }
      requestAnimationFrame(auraLoop);
    }

    document.addEventListener(
      "pointermove",
      (e) => {
        if (prefersReduced()) return;
        targetX = e.clientX;
        targetY = e.clientY;
        if (aura && e.pointerType === "mouse") aura.classList.add("is-active");

        const now = performance.now();
        if (now - lastTrailAt > (e.pointerType === "mouse" ? 68 : 85)) {
          lastTrailAt = now;
          spawnParticle({
            x: e.clientX + (Math.random() - 0.5) * 10,
            y: e.clientY + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * 34,
            vy: -24 - Math.random() * 24,
            gravity: 78,
            duration: 680 + Math.random() * 320,
            size: 8 + Math.random() * 6,
          });
        }
      },
      { passive: true }
    );

    document.addEventListener(
      "pointerover",
      (e) => {
        if (prefersReduced() || e.pointerType !== "mouse") return;
        const interactive = e.target.closest("button, a, [role='tab']");
        if (!interactive) return;
        const r = interactive.getBoundingClientRect();
        spawnParticle({
          x: e.clientX || r.left + r.width / 2,
          y: e.clientY || r.top + r.height / 2,
          vx: (Math.random() - 0.5) * 48,
          vy: -36 - Math.random() * 30,
          gravity: 95,
          kind: "glitter",
          duration: 620,
          size: 10,
        });
      },
      { passive: true }
    );

    document.addEventListener(
      "pointerleave",
      () => {
        if (aura) aura.classList.remove("is-active");
      },
      { passive: true }
    );

    /* Touch trail on mobile */
    document.addEventListener(
      "touchmove",
      (e) => {
        if (prefersReduced() || !e.touches || !e.touches[0]) return;
        const now = performance.now();
        if (now - lastTrailAt < 70) return;
        lastTrailAt = now;
        const t = e.touches[0];
        spawnParticle({
          x: t.clientX,
          y: t.clientY,
          vx: (Math.random() - 0.5) * 40,
          vy: -28 - Math.random() * 28,
          gravity: 90,
          duration: 650 + Math.random() * 260,
          size: 10 + Math.random() * 6,
        });
      },
      { passive: true }
    );

    /* Mini-burst on pointerdown anywhere (skips if tapping footer medallion which launches mega-burst) */
    document.addEventListener(
      "pointerdown",
      (e) => {
        if (prefersReduced()) return;
        if (e.target.closest("#crest-medallion")) return;
        spawnMiniBurst(e.clientX, e.clientY, 5);
      },
      { passive: true }
    );
  }

  /* ==========================================================================
     4. CARD 3D TILT (±3°), CURSOR SHEEN (--mx, --my) & ICON SHIFT (--ix, --iy)
     ========================================================================== */
  function initTiltCards() {
    if (prefersReduced() || isTouchDevice()) return;

    document.querySelectorAll("[data-tilt-card]").forEach((card) => {
      card.addEventListener(
        "pointermove",
        (e) => {
          if (e.pointerType !== "mouse" || prefersReduced()) return;
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          const rotY = (px - 0.5) * 6; // ±3°
          const rotX = (0.5 - py) * 6; // ±3°
          card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
          card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
          card.style.setProperty("--ix", `${((px - 0.5) * 10).toFixed(1)}px`);
          card.style.setProperty("--iy", `${((py - 0.5) * 10).toFixed(1)}px`);
          card.style.transform = `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
        },
        { passive: true }
      );

      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
        card.style.setProperty("--ix", "0px");
        card.style.setProperty("--iy", "0px");
      });
    });
  }

  /* ==========================================================================
     5. MAGNETIC BUTTONS, TAP RIPPLE & HAPTICS
     ========================================================================== */
  function initButtons() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn-primary, .btn-secondary, .venue-tab, .util-pill");
      if (!btn) return;
      haptic(12);
      if (prefersReduced()) return;

      const r = btn.getBoundingClientRect();
      const size = Math.max(r.width, r.height);
      const ripple = document.createElement("span");
      ripple.className = "tap-ripple";
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${(e.clientX || r.left + r.width / 2) - r.left - size / 2}px`;
      ripple.style.top = `${(e.clientY || r.top + r.height / 2) - r.top - size / 2}px`;
      btn.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 680);
    });

    if (prefersReduced() || isTouchDevice()) return;

    document.querySelectorAll(".btn-magnetic").forEach((btn) => {
      btn.addEventListener(
        "pointermove",
        (e) => {
          if (e.pointerType !== "mouse" || prefersReduced()) return;
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.2;
          btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        },
        { passive: true }
      );
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* ==========================================================================
     6. SCROLL PROGRESS BAR, REVEAL & SELF-DRAWING VINE DIVIDERS
     ========================================================================== */
  function initScrollEffects() {
    const bar = document.getElementById("scroll-progress-bar");
    if (bar) {
      let ticking = false;
      const updateBar = () => {
        const doc = document.documentElement;
        const max = Math.max(1, doc.scrollHeight - window.innerHeight);
        const ratio = Math.min(1, Math.max(0, window.scrollY / max));
        bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
        ticking = false;
      };
      updateBar();
      window.addEventListener(
        "scroll",
        () => {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateBar);
          }
        },
        { passive: true }
      );
    }

    const targets = document.querySelectorAll(".reveal, [data-vine-reveal]");
    if (!targets.length) return;

    if (prefersReduced() || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach((el) => io.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    initDriftingPetals();
    initPointerAndTrails();
    initTiltCards();
    initButtons();
    initScrollEffects();
  });

  window.InviteMotion = {
    celebrateBurst,
    spawnMiniBurst,
    haptic,
    prefersReduced,
  };
})();
