(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (min-width: 801px)").matches;

  const progress = document.querySelector(".scroll-progress");
  const glow = document.querySelector(".cursor-glow");
  const touchLayer = document.getElementById("touch-layer");
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  const navLinks = Array.from(document.querySelectorAll(".nav a[data-nav]"));
  const soundToggle = document.getElementById("sound-toggle");
  const soundLabel = document.getElementById("sound-label");

  /* --- Web Audio UI & Arcade Synthesizer --- */
  const sfx = (() => {
    let ctx = null;
    let enabled = true;

    try {
      const saved = localStorage.getItem("eram_sfx");
      if (saved === "0") enabled = false;
    } catch (_) {}

    function syncButton() {
      if (!soundToggle) return;
      soundToggle.classList.toggle("muted", !enabled);
      soundToggle.setAttribute("aria-pressed", String(enabled));
      if (soundLabel) soundLabel.textContent = enabled ? "SFX ON" : "SFX OFF";
    }

    function ensureContext() {
      if (!enabled) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function tone({ freq = 520, endFreq = null, duration = 0.06, type = "sine", gain = 0.045, delay = 0 }) {
      const ac = ensureContext();
      if (!ac) return;
      const now = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
      }
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(gain, now + Math.min(0.012, duration * 0.25));
      g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(now);
      osc.stop(now + duration + 0.01);
    }

    syncButton();

    return {
      isEnabled: () => enabled,
      toggle: () => {
        enabled = !enabled;
        try {
          localStorage.setItem("eram_sfx", enabled ? "1" : "0");
        } catch (_) {}
        syncButton();
        if (enabled) {
          ensureContext();
          tone({ freq: 587, endFreq: 784, duration: 0.08, type: "triangle", gain: 0.05 });
        }
      },
      click: () => tone({ freq: 620, endFreq: 310, duration: 0.045, type: "triangle", gain: 0.038 }),
      hoverTick: () => tone({ freq: 880, endFreq: 960, duration: 0.025, type: "sine", gain: 0.014 }),
      drawerOpen: () => tone({ freq: 480, endFreq: 720, duration: 0.075, type: "sine", gain: 0.036 }),
      drawerClose: () => tone({ freq: 640, endFreq: 380, duration: 0.065, type: "sine", gain: 0.03 }),
      openFrame: () => {
        tone({ freq: 440, endFreq: 660, duration: 0.09, type: "sine", gain: 0.045 });
        tone({ freq: 660, endFreq: 880, duration: 0.11, type: "triangle", gain: 0.03, delay: 0.05 });
      },
      closeFrame: () => tone({ freq: 540, endFreq: 280, duration: 0.09, type: "sine", gain: 0.038 }),
      shutterBoot: () => {
        tone({ freq: 190, endFreq: 72, duration: 0.11, type: "sawtooth", gain: 0.04 });
        tone({ freq: 330, endFreq: 660, duration: 0.12, type: "square", gain: 0.032, delay: 0.07 });
        tone({ freq: 660, endFreq: 990, duration: 0.14, type: "square", gain: 0.03, delay: 0.16 });
      }
    };
  })();

  if (soundToggle) {
    soundToggle.addEventListener("click", () => sfx.toggle());
  }

  /* --- Subtle Action Ripple (Only on Explicit [data-ripple] Triggers) --- */
  function spawnActionRipple(x, y, isArcade) {
    if (!touchLayer || reducedMotion) return;
    const ring = document.createElement("span");
    ring.className = isArcade ? "touch-ring arcade" : "touch-ring";
    ring.style.left = x + "px";
    ring.style.top = y + "px";
    touchLayer.appendChild(ring);
    setTimeout(() => ring.remove(), 440);
  }

  document.querySelectorAll("[data-ripple]").forEach((el) => {
    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      const isArcade = Boolean(el.closest && el.closest("#play"));
      spawnActionRipple(e.clientX, e.clientY, isArcade);
    }, { passive: true });
  });

  /* --- Scroll Progress, Active Nav & Smooth Photo Motion --- */
  const trackedSections = navLinks
    .map((link) => {
      const id = link.dataset.nav;
      const el = id ? document.getElementById(id) : null;
      return el ? { id, el, link } : null;
    })
    .filter(Boolean);

  const motionTargets = [
    ...Array.from(document.querySelectorAll("[data-parallax]")),
    ...Array.from(document.querySelectorAll(".detail-image"))
  ].map((el, i) => ({
    el,
    img: el.querySelector("img"),
    phase: i * 1.35,
    px: 0,
    py: 0,
    tx: 0,
    tyScroll: 0,
    tyHover: 0
  }));

  const galleryCards = Array.from(document.querySelectorAll(".photo-card")).map((card, i) => ({
    card,
    img: card.querySelector("img"),
    phase: i * 0.9,
    mx: 0,
    my: 0,
    tmX: 0,
    tmY: 0,
    hovered: false
  }));

  function updateScrollState() {
    const scrollY = window.scrollY;
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? Math.min(100, Math.max(0, (scrollY / max) * 100)) : 0) + "%";
    }

    if (trackedSections.length) {
      const marker = scrollY + window.innerHeight * 0.34;
      let activeId = "";
      for (const item of trackedSections) {
        const top = item.el.offsetTop;
        const bottom = top + item.el.offsetHeight;
        if (marker >= top && marker < bottom) {
          activeId = item.id;
          break;
        }
      }
      trackedSections.forEach(({ id, link }) => {
        link.classList.toggle("is-active", id === activeId);
      });
    }

    if (!reducedMotion) {
      const vh = window.innerHeight || 800;
      motionTargets.forEach((item) => {
        const rect = item.el.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(-1, (rect.top + rect.height * 0.5 - vh * 0.5) / vh));
        item.tyScroll = ratio * -24;
      });
    }
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  window.addEventListener("resize", updateScrollState, { passive: true });
  updateScrollState();

  /* --- Damped Cursor Glow & Photo Motion Loop --- */
  let glowTargetX = -400;
  let glowTargetY = -400;
  let glowCurrentX = -400;
  let glowCurrentY = -400;
  let glowActive = false;

  if (glow && window.matchMedia("(hover: hover)").matches && !reducedMotion) {
    window.addEventListener("pointermove", (e) => {
      glowTargetX = e.clientX;
      glowTargetY = e.clientY;
      if (!glowActive) {
        glowCurrentX = glowTargetX;
        glowCurrentY = glowTargetY;
        glowActive = true;
      }
      glow.style.opacity = "1";
    }, { passive: true });

    document.body.addEventListener("pointerleave", () => {
      glow.style.opacity = "0";
    });
  }

  if (finePointer && !reducedMotion) {
    motionTargets.forEach((item) => {
      if (!item.img) return;
      item.el.addEventListener("pointermove", (e) => {
        const r = item.el.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        item.tx = nx * -16;
        item.tyHover = ny * -10;
      });
      item.el.addEventListener("pointerleave", () => {
        item.tx = 0;
        item.tyHover = 0;
      });
    });

    galleryCards.forEach((entry) => {
      if (!entry.img) return;
      entry.card.addEventListener("pointerenter", () => {
        entry.hovered = true;
      });
      entry.card.addEventListener("pointermove", (e) => {
        const r = entry.card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        entry.tmX = nx * -12;
        entry.tmY = ny * -12;
      });
      entry.card.addEventListener("pointerleave", () => {
        entry.hovered = false;
        entry.tmX = 0;
        entry.tmY = 0;
      });
    });
  }

  if (!reducedMotion) {
    const startTime = performance.now();
    const animateFluid = (now) => {
      const t = (now - startTime) * 0.001;

      if (glow && glowActive) {
        glowCurrentX += (glowTargetX - glowCurrentX) * 0.14;
        glowCurrentY += (glowTargetY - glowCurrentY) * 0.14;
        glow.style.left = glowCurrentX.toFixed(1) + "px";
        glow.style.top = glowCurrentY.toFixed(1) + "px";
      }

      motionTargets.forEach((item) => {
        if (!item.img) return;
        const driftX = Math.sin(t * 0.55 + item.phase) * 5;
        const driftY = Math.cos(t * 0.42 + item.phase) * 3.5;
        const targetX = item.tx + driftX;
        const targetY = item.tyScroll + item.tyHover + driftY;
        const pulseScale = 1.18 + Math.sin(t * 0.48 + item.phase) * 0.015;
        item.px += (targetX - item.px) * 0.11;
        item.py += (targetY - item.py) * 0.11;
        item.img.style.transform = `scale(${pulseScale.toFixed(3)}) translate3d(${item.px.toFixed(1)}px, ${item.py.toFixed(1)}px, 0)`;
      });

      galleryCards.forEach((entry) => {
        if (!entry.img) return;
        const idleX = entry.hovered ? 0 : Math.sin(t * 0.65 + entry.phase) * 4;
        const idleY = entry.hovered ? 0 : Math.cos(t * 0.52 + entry.phase) * 3;
        entry.mx += ((entry.tmX + idleX) - entry.mx) * 0.12;
        entry.my += ((entry.tmY + idleY) - entry.my) * 0.12;
        const scale = entry.hovered ? 1.16 : 1.12 + Math.sin(t * 0.6 + entry.phase) * 0.012;
        const tilt = entry.hovered ? (entry.tmX * -0.035) : Math.sin(t * 0.4 + entry.phase) * 0.25;
        entry.img.style.transform = `scale(${scale.toFixed(3)}) translate3d(${entry.mx.toFixed(1)}px, ${entry.my.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg)`;
      });

      requestAnimationFrame(animateFluid);
    };
    requestAnimationFrame(animateFluid);
  }

  /* --- Mobile Menu, Portrait Tap & Interest Drawers --- */
  if (menu && nav) {
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
      sfx.click();
    });
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
        sfx.click();
      });
    });
  }

  const portraitCard = document.getElementById("portrait-card");
  const portraitNote = document.getElementById("portrait-note");
  if (portraitCard && portraitNote) {
    const lines = [
      "Usually looking for the next frame.",
      "Rajshahi light hits different late afternoon.",
      "Camera in one hand, problem set in the other."
    ];
    let lineIdx = 0;
    portraitCard.addEventListener("click", () => {
      lineIdx = (lineIdx + 1) % lines.length;
      portraitNote.textContent = lines[lineIdx];
      portraitCard.classList.remove("is-tapped");
      void portraitCard.offsetWidth;
      portraitCard.classList.add("is-tapped");
      sfx.drawerOpen();
    });
  }

  document.querySelectorAll(".interest-drawer-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(expanded));
      if (expanded) {
        sfx.drawerOpen();
      } else {
        sfx.drawerClose();
      }
    });
  });

  document.querySelectorAll(".pill, .under-link, a.interest-row").forEach((el) => {
    el.addEventListener("click", () => sfx.click(), { passive: true });
    if (finePointer) {
      el.addEventListener("pointerenter", () => sfx.hoverTick(), { passive: true });
    }
  });

  /* --- Smooth Section Entrance Choreography --- */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  revealEls.forEach((el, idx) => {
    el.classList.add("visible");
    if (!reducedMotion && "IntersectionObserver" in window) {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.94) {
        el.classList.add("prep");
        el.style.transitionDelay = `${Math.min((idx % 4) * 65, 220)}ms`;
      } else {
        el.classList.add("is-in");
      }
    }
  });

  if (!reducedMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => {
      if (el.classList.contains("prep") && !el.classList.contains("is-in")) {
        io.observe(el);
      }
    });
  }

  /* --- Lightbox --- */
  const lightbox = document.querySelector(".lightbox");
  const lightboxImg = lightbox ? lightbox.querySelector("img") : null;
  if (lightbox && lightboxImg) {
    document.querySelectorAll(".photo-card").forEach((card) => {
      card.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        spawnActionRipple(e.clientX, e.clientY, false);
      }, { passive: true });

      card.addEventListener("click", () => {
        lightboxImg.src = card.dataset.full || "";
        const img = card.querySelector("img");
        lightboxImg.alt = img ? img.alt : "Expanded photograph";
        lightbox.hidden = false;
        requestAnimationFrame(() => lightbox.classList.add("open"));
        document.body.style.overflow = "hidden";
        sfx.openFrame();
      });
    });

    const closeLightbox = () => {
      if (!lightbox.classList.contains("open")) return;
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
      sfx.closeFrame();
      setTimeout(() => {
        if (!lightbox.classList.contains("open")) {
          lightbox.hidden = true;
        }
      }, 320);
    };

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox || e.target.classList.contains("lightbox-close")) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }

  /* --- 1-Bit Saw-Blade Arcade Lab --- */
  const rig = document.getElementById("play-rig");
  const gameFrame = document.getElementById("game-frame");
  const gameStage = document.getElementById("game-stage");
  const gameCover = document.getElementById("game-cover");
  const gameStart = document.getElementById("game-start");
  const gameRestart = document.getElementById("game-restart");
  const gameFullscreen = document.getElementById("game-fullscreen");
  const gameStatus = document.getElementById("game-status-text");
  const gameClock = document.getElementById("game-clock");
  const gameDot = document.getElementById("game-dot");

  let runTimer = null;
  let secondsElapsed = 0;
  let isLive = false;

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `RUN ${m}:${s}`;
  }

  function startRunClock(reset) {
    if (reset) secondsElapsed = 0;
    if (gameClock) gameClock.textContent = formatTime(secondsElapsed);
    if (runTimer) clearInterval(runTimer);
    runTimer = setInterval(() => {
      secondsElapsed += 1;
      if (gameClock) gameClock.textContent = formatTime(secondsElapsed);
    }, 1000);
  }

  function triggerShutter() {
    if (!gameStage) return;
    gameStage.classList.remove("booting");
    void gameStage.offsetWidth;
    gameStage.classList.add("booting");
    setTimeout(() => gameStage && gameStage.classList.remove("booting"), 550);
  }

  function launchGame(forceReload) {
    if (!gameFrame) return;
    const baseSrc = gameFrame.dataset.src || "game/index.html";
    sfx.shutterBoot();
    triggerShutter();

    if (forceReload || !gameFrame.getAttribute("src")) {
      gameFrame.src = forceReload ? `${baseSrc}?v=${Date.now()}` : baseSrc;
    }

    if (gameCover) gameCover.classList.add("hidden");
    if (gameStage) {
      gameStage.classList.add("is-live");
      gameStage.style.transform = "";
    }
    if (gameDot) gameDot.classList.add("live");
    if (gameStatus) gameStatus.textContent = "ACTIVE · USE ARROW KEYS";

    isLive = true;
    startRunClock(true);

    try {
      gameFrame.focus();
    } catch (_) {}
  }

  if (rig && gameStage && finePointer && !reducedMotion) {
    rig.addEventListener("pointermove", (e) => {
      if (isLive || document.fullscreenElement) return;
      const r = rig.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      gameStage.style.transform = `rotateY(${(nx * 4.5).toFixed(2)}deg) rotateX(${(ny * -4.5).toFixed(2)}deg)`;
    });

    rig.addEventListener("pointerleave", () => {
      gameStage.style.transform = "";
    });
  }

  if (gameStart) {
    gameStart.addEventListener("click", () => launchGame(false));
  }

  if (gameRestart) {
    gameRestart.addEventListener("click", () => launchGame(true));
  }

  if (gameFullscreen && gameStage) {
    gameFullscreen.addEventListener("click", () => {
      sfx.click();
      if (!isLive) launchGame(false);
      const target = gameStage.requestFullscreen ? gameStage : gameFrame;
      if (target && target.requestFullscreen) {
        target.requestFullscreen().catch(() => {});
      }
    });
  }
})();
    
