(() => {
  const progress = document.querySelector(".scroll-progress");
  const glow = document.querySelector(".cursor-glow");
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  const scrollParallaxEls = Array.from(document.querySelectorAll("[data-scroll-parallax]"));

  function updateScrollParallax() {
    const vh = window.innerHeight || 800;
    scrollParallaxEls.forEach((el) => {
      const speed = parseFloat(el.dataset.parallaxSpeed || "0.1");
      const rect = el.getBoundingClientRect();
      const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      const shiftY = Math.max(-44, Math.min(44, -centerOffset * speed * 140));
      const target = el.tagName === "IMG" || el.classList.contains("hero-bg")
        ? el
        : el.querySelector("img");
      if (target) {
        target.style.setProperty("--py", shiftY.toFixed(1) + "px");
      }
    });
  }

  let ticking = false;
  function onScroll() {
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    }
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        updateScrollParallax();
        ticking = false;
      });
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateScrollParallax, { passive: true });
  onScroll();

  if (glow && window.matchMedia("(hover: hover)").matches) {
    window.addEventListener("pointermove", (e) => {
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
      glow.style.opacity = "1";
    }, { passive: true });
    document.body.addEventListener("pointerleave", () => {
      glow.style.opacity = "0";
    });
  }

  if (menu && nav) {
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));

  // Tap pulse on eyebrows & kickers
  document.querySelectorAll("[data-tap-pulse]").forEach((el) => {
    el.addEventListener("click", () => {
      el.classList.remove("pinged");
      void el.offsetWidth;
      el.classList.add("pinged");
      setTimeout(() => el.classList.remove("pinged"), 320);
    });
  });

  // Interactive profile portrait cycle on click/tap
  const portraitBtn = document.getElementById("portrait-btn");
  const portraitTag = document.getElementById("portrait-tag");
  const portraitNote = document.getElementById("portrait-note");
  if (portraitBtn && portraitTag && portraitNote) {
    const states = [
      {
        cls: "",
        tag: "THE PERSON BEHIND THE LENS",
        note: "Usually looking for the next frame."
      },
      {
        cls: "alt-a",
        tag: "FUJIFILM X-M5 · STILLS ONLY",
        note: "Chasing light in Rajshahi."
      },
      {
        cls: "alt-b",
        tag: "1-BIT ARCADE BUILDER",
        note: "Dodging saw blades past midnight."
      }
    ];
    let idx = 0;
    portraitBtn.addEventListener("click", () => {
      idx = (idx + 1) % states.length;
      const next = states[idx];
      portraitBtn.classList.remove("alt-a", "alt-b", "pop");
      if (next.cls) portraitBtn.classList.add(next.cls);
      void portraitBtn.offsetWidth;
      portraitBtn.classList.add("pop");
      portraitTag.textContent = next.tag;
      portraitNote.textContent = next.note;
      setTimeout(() => portraitBtn.classList.remove("pop"), 280);
    });
  }

  // Interactive interest rows (02-04)
  document.querySelectorAll(".interest-btn").forEach((btn) => {
    const baseLabel = btn.dataset.note || "PINNED";
    let timer = null;
    btn.addEventListener("click", () => {
      const badge = btn.querySelector("b");
      btn.classList.add("active-note");
      if (badge) badge.textContent = baseLabel;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        btn.classList.remove("active-note");
        if (badge) {
          if (btn.querySelector("h3")?.textContent === "Mathematics") badge.textContent = "✦";
          else if (btn.querySelector("h3")?.textContent === "Music") badge.textContent = "♪";
          else badge.textContent = "↗";
        }
      }, 1300);
    });
  });

  // Click/tap parallax nudge on photo cards & parallax containers
  document.querySelectorAll(".photo-card").forEach((card) => {
    const img = card.querySelector("img");
    card.addEventListener("pointerdown", (e) => {
      if (!img) return;
      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      img.style.setProperty("--px", (nx * -18).toFixed(1) + "px");
      img.style.setProperty("--py", (ny * -18).toFixed(1) + "px");
    }, { passive: true });
  });

  document.querySelectorAll("[data-parallax]").forEach((el) => {
    const img = el.querySelector("img");
    if (!img) return;
    if (window.matchMedia("(hover: hover) and (min-width: 801px)").matches) {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        img.style.setProperty("--px", (x * -16).toFixed(1) + "px");
      });
    }
    el.addEventListener("pointerdown", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      img.style.setProperty("--px", (x * -22).toFixed(1) + "px");
    }, { passive: true });
  });

  // Lightbox
  const lightbox = document.querySelector(".lightbox");
  const lightboxImg = lightbox ? lightbox.querySelector("img") : null;
  if (lightbox && lightboxImg) {
    document.querySelectorAll(".photo-card").forEach((card) => {
      card.addEventListener("click", () => {
        lightboxImg.src = card.dataset.full || "";
        const img = card.querySelector("img");
        lightboxImg.alt = img ? img.alt : "Expanded photograph";
        lightbox.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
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

  // Arcade Lab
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

  function pingDot() {
    if (!gameDot) return;
    gameDot.classList.remove("ping");
    void gameDot.offsetWidth;
    gameDot.classList.add("ping");
    setTimeout(() => gameDot && gameDot.classList.remove("ping"), 220);
  }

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
    pingDot();
    triggerShutter();

    if (forceReload || !gameFrame.getAttribute("src")) {
      gameFrame.src = forceReload ? `${baseSrc}?v=${Date.now()}` : baseSrc;
    }

    if (gameCover) gameCover.classList.add("hidden");
    if (gameStage) {
      gameStage.classList.add("is-live");
      gameStage.classList.remove("touch-press");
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

  if (rig && gameStage) {
    const canHoverTilt = window.matchMedia("(hover: hover) and (min-width: 801px)").matches;
    if (canHoverTilt) {
      rig.addEventListener("pointermove", (e) => {
        if (isLive || document.fullscreenElement) return;
        const r = rig.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        gameStage.style.transform = `rotateY(${nx * 4.5}deg) rotateX(${ny * -4.5}deg)`;
      });

      rig.addEventListener("pointerleave", () => {
        gameStage.style.transform = "";
      });
    }

    gameStage.addEventListener("pointerdown", () => {
      if (isLive || document.fullscreenElement) return;
      gameStage.classList.add("touch-press");
    }, { passive: true });

    ["pointerup", "pointercancel", "pointerleave"].forEach((evt) => {
      gameStage.addEventListener(evt, () => {
        gameStage.classList.remove("touch-press");
      }, { passive: true });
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
      pingDot();
      if (!isLive) launchGame(false);
      const target = gameStage.requestFullscreen ? gameStage : gameFrame;
      if (target && target.requestFullscreen) {
        target.requestFullscreen().catch(() => {});
      }
    });
  }
})();
