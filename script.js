(() => {
  document.documentElement.classList.add("js");
  const root = document.documentElement;
  const introScreen = document.getElementById("intro-screen");
  const introEnter = document.getElementById("intro-enter");
  const introSkip = document.getElementById("intro-skip");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function leaveIntro() {
    if (!introScreen || !root.classList.contains("intro-active")) return;
    root.classList.add("intro-leaving");
    root.classList.remove("intro-active");
    try { sessionStorage.setItem("eram-intro-seen", "1"); } catch (_) {}
    window.setTimeout(() => {
      root.classList.remove("intro-leaving");
      if (introScreen) introScreen.setAttribute("aria-hidden", "true");
    }, 950);
  }

  if (introScreen) {
    let seen = false;
    try { seen = sessionStorage.getItem("eram-intro-seen") === "1"; } catch (_) {}
    if (!seen && !reduceMotion) {
      root.classList.add("intro-active");
      introScreen.setAttribute("aria-hidden", "false");
      if (introEnter) introEnter.addEventListener("click", leaveIntro);
      if (introSkip) introSkip.addEventListener("click", leaveIntro);
      introScreen.addEventListener("keydown", (event) => {
        if (event.key === "Escape" || event.key === "Enter") leaveIntro();
      });
    } else {
      introScreen.setAttribute("aria-hidden", "true");
      try { sessionStorage.setItem("eram-intro-seen", "1"); } catch (_) {}
    }
  }

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  let audioCtx = null;
  let soundEnabled = true;

  const soundToggle = document.getElementById("sound-toggle");

  function ensureAudioContext() {
    if (!soundEnabled || !AudioCtx) return null;
    if (!audioCtx) {
      try {
        audioCtx = new AudioCtx();
      } catch (_) {
        return null;
      }
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone({ freq = 520, endFreq = null, duration = 0.045, type = "triangle", gainPeak = 0.045, delay = 0 }) {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.015);
  }

  const sfx = {
    tick() {
      playTone({ freq: 680, endFreq: 520, duration: 0.025, type: "sine", gainPeak: 0.022 });
    },
    click() {
      playTone({ freq: 440, endFreq: 620, duration: 0.055, type: "triangle", gainPeak: 0.05 });
    },
    nav() {
      playTone({ freq: 520, endFreq: 740, duration: 0.045, type: "sine", gainPeak: 0.035 });
    },
    open() {
      playTone({ freq: 360, endFreq: 540, duration: 0.06, type: "triangle", gainPeak: 0.045, delay: 0 });
      playTone({ freq: 540, endFreq: 780, duration: 0.07, type: "sine", gainPeak: 0.035, delay: 0.045 });
    },
    close() {
      playTone({ freq: 600, endFreq: 320, duration: 0.06, type: "sine", gainPeak: 0.035 });
    },
    boot() {
      playTone({ freq: 220, endFreq: 440, duration: 0.08, type: "square", gainPeak: 0.03, delay: 0 });
      playTone({ freq: 440, endFreq: 880, duration: 0.11, type: "square", gainPeak: 0.03, delay: 0.065 });
    }
  };

  if (soundToggle) {
    soundToggle.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      soundToggle.setAttribute("aria-pressed", String(soundEnabled));
      soundToggle.classList.toggle("is-muted", !soundEnabled);
      soundToggle.textContent = soundEnabled ? "SFX: ON" : "SFX: OFF";
      if (soundEnabled) {
        ensureAudioContext();
        sfx.nav();
      }
    });
  }

  document.querySelectorAll("a, button").forEach((el) => {
    if (el.id === "sound-toggle" || el.id === "game-start" || el.id === "game-restart") return;
    el.addEventListener("pointerenter", () => {
      if (window.matchMedia("(hover: hover)").matches) {
        sfx.tick();
      }
    }, { passive: true });
    el.addEventListener("click", () => {
      if (el.classList.contains("photo-card") || el.classList.contains("movie-poster")) return;
      if (el.closest(".nav")) sfx.nav();
      else sfx.click();
    });
  });

  const progress = document.querySelector(".scroll-progress");
  const topbar = document.getElementById("topbar");
  const glow = document.querySelector(".cursor-glow");
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  const navLinks = Array.from(document.querySelectorAll(".nav a[data-nav]"));
  const trackedSections = ["about", "gallery", "interests", "play", "movies", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const heroSection = document.querySelector(".hero");
  const heroBg = document.querySelector(".hero-bg");
  const heroCopy = document.querySelector(".hero-copy");

  const parallaxItems = Array.from(document.querySelectorAll("[data-parallax]"))
    .map((el) => ({
      el,
      img: el.querySelector("img"),
      range: 36,
      scale: 1.1
    }))
    .filter((item) => Boolean(item.img));

  let parallaxRaf = null;

  function applyScrollParallax() {
    parallaxRaf = null;
    const vh = window.innerHeight || 1;

    if (heroSection && heroBg) {
      const heroRect = heroSection.getBoundingClientRect();
      const heroHeight = Math.max(1, heroSection.offsetHeight);
      const scrolledPast = Math.max(0, Math.min(1, -heroRect.top / heroHeight));
      const heroOffsetY = scrolledPast * 110;
      const heroScale = 1.12 + scrolledPast * 0.16;
      const blurPx = 4 + scrolledPast * 6;
      heroBg.style.transform = `translate3d(0, ${heroOffsetY.toFixed(1)}px, 0) scale(${heroScale.toFixed(3)})`;
      heroBg.style.filter = `blur(${blurPx.toFixed(1)}px) saturate(${(0.88 + scrolledPast * 0.22).toFixed(2)})`;
      if (heroCopy) {
        const copyShiftY = scrolledPast * -48;
        const copyOpacity = Math.max(0.1, 1 - scrolledPast * 0.85);
        heroCopy.style.transform = `translate3d(0, ${copyShiftY.toFixed(1)}px, 0)`;
        heroCopy.style.opacity = copyOpacity.toFixed(2);
      }
    }

    for (const item of parallaxItems) {
      const rect = item.el.getBoundingClientRect();
      if (rect.bottom < -160 || rect.top > vh + 160) continue;
      const progressRatio = (vh - rect.top) / (vh + rect.height);
      const centered = Math.max(-0.5, Math.min(0.5, progressRatio - 0.5));
      const offsetY = -centered * 2 * item.range;
      item.img.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0) scale(${item.scale})`;
    }
  }

  function scheduleScrollParallax() {
    if (reduceMotion || parallaxRaf !== null) return;
    parallaxRaf = window.requestAnimationFrame(applyScrollParallax);
  }

  function updateScrollState() {
    const scrollY = window.scrollY;
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
    }
    if (topbar) {
      topbar.classList.toggle("is-scrolled", scrollY > 48);
    }
    scheduleScrollParallax();
    if (navLinks.length && trackedSections.length) {
      const marker = scrollY + window.innerHeight * 0.35;
      let activeId = "";
      for (const sec of trackedSections) {
        if (sec.offsetTop <= marker) activeId = sec.id;
      }
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", Boolean(activeId) && link.dataset.nav === activeId);
      });
    }
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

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

  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -44px 0px" });
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("visible"));
  }

  const lightbox = document.querySelector(".lightbox");
  const lightboxImg = lightbox ? lightbox.querySelector("img") : null;
  const lightboxCounter = lightbox ? lightbox.querySelector(".lightbox-counter") : null;
  const lightboxTitle = lightbox ? lightbox.querySelector(".lightbox-title") : null;
  const prevBtn = lightbox ? lightbox.querySelector(".lightbox-prev") : null;
  const nextBtn = lightbox ? lightbox.querySelector(".lightbox-next") : null;
  const photoCards = Array.from(document.querySelectorAll(".photo-card"));
  const moviePosters = Array.from(document.querySelectorAll(".movie-poster"));
  let activeCollection = photoCards;
  let currentItemIndex = -1;
  let lastFocusedEl = null;

  function showItemAt(index) {
    if (!lightbox || !lightboxImg || !activeCollection.length) return;
    const count = activeCollection.length;
    currentItemIndex = ((index % count) + count) % count;
    const item = activeCollection[currentItemIndex];
    const thumb = item.querySelector("img");
    const photoLabel = item.querySelector(".photo-meta b");

    lightboxImg.src = item.dataset.full || item.dataset.poster || (thumb ? thumb.src : "");
    lightboxImg.alt = thumb ? thumb.alt : "Expanded image";
    if (lightboxCounter) {
      lightboxCounter.textContent = `${String(currentItemIndex + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
    }
    if (lightboxTitle) {
      lightboxTitle.textContent = item.dataset.title || (photoLabel ? photoLabel.textContent.trim() : "");
    }
  }

  function openLightboxAt(collection, index, triggerEl) {
    if (!lightbox || !collection.length) return;
    activeCollection = collection;
    lastFocusedEl = triggerEl || document.activeElement;
    showItemAt(index);
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
    sfx.open();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
    currentItemIndex = -1;
    sfx.close();
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      try {
        lastFocusedEl.focus();
      } catch (_) {}
    }
    lastFocusedEl = null;
  }

  if (lightbox && lightboxImg) {
    photoCards.forEach((card, idx) => {
      card.addEventListener("click", () => openLightboxAt(photoCards, idx, card));
    });

    moviePosters.forEach((poster, idx) => {
      poster.addEventListener("click", () => openLightboxAt(moviePosters, idx, poster));
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        sfx.nav();
        showItemAt(currentItemIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        sfx.nav();
        showItemAt(currentItemIndex + 1);
      });
    }

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox || e.target.classList.contains("lightbox-close")) {
        closeLightbox();
      }
    });

    let touchStartX = 0;
    let touchStartY = 0;
    lightbox.addEventListener("touchstart", (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });
    lightbox.addEventListener("touchend", (e) => {
      if (!e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
        sfx.nav();
        showItemAt(currentItemIndex + (dx < 0 ? 1 : -1));
      }
    }, { passive: true });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") {
        sfx.nav();
        showItemAt(currentItemIndex + 1);
      } else if (e.key === "ArrowLeft") {
        sfx.nav();
        showItemAt(currentItemIndex - 1);
      }
    });
  }

  const tiltCards = Array.from(document.querySelectorAll(".photo-card"));
  if (window.matchMedia("(hover:hover) and (pointer:fine)").matches && !reduceMotion) {
    tiltCards.forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty("--tilt-x", `${(x - .5) * 2.2}deg`);
        card.style.setProperty("--tilt-y", `${(.5 - y) * 2.2}deg`);
        card.style.setProperty("--spot-x", `${x * 100}%`);
        card.style.setProperty("--spot-y", `${y * 100}%`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      });
    });
  }

  const rig = document.getElementById("play-rig");
  const gameFrame = document.getElementById("game-frame");
  const gameStage = document.getElementById("game-stage");
  const gameCover = document.getElementById("game-cover");
  const gameStart = document.getElementById("game-start");
  const gameRestart = document.getElementById("game-restart");
  const gameFullscreen = document.getElementById("game-fullscreen");
  const gameStatus = document.getElementById("game-status-text");
  const gameClock = document.getElementById("game-clock");
  const gameBestSep = document.getElementById("game-best-sep");
  const gameBest = document.getElementById("game-best");
  const gameDot = document.getElementById("game-dot");

  let runTimer = null;
  let secondsElapsed = 0;
  let bestSeconds = 0;
  let isLive = false;

  function formatClock(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function recordBestIfNeeded() {
    if (secondsElapsed > bestSeconds) {
      bestSeconds = secondsElapsed;
      if (gameBest && gameBestSep) {
        gameBest.textContent = `BEST ${formatClock(bestSeconds)}`;
        gameBest.hidden = false;
        gameBestSep.hidden = false;
      }
    }
  }

  function startRunClock(reset) {
    if (reset) {
      recordBestIfNeeded();
      secondsElapsed = 0;
    }
    if (gameClock) gameClock.textContent = `RUN ${formatClock(secondsElapsed)}`;
    if (runTimer) clearInterval(runTimer);
    runTimer = setInterval(() => {
      secondsElapsed += 1;
      if (gameClock) gameClock.textContent = `RUN ${formatClock(secondsElapsed)}`;
      recordBestIfNeeded();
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
    sfx.boot();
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

  window.addEventListener("keydown", (e) => {
    if (!isLive || !gameStage || document.fullscreenElement) return;
    if (lightbox && lightbox.classList.contains("open")) return;
    if (["ArrowUp", "ArrowDown", " "].includes(e.key)) {
      const rect = gameStage.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.85 && rect.bottom > window.innerHeight * 0.15;
      if (inView) {
        e.preventDefault();
      }
    }
  });

  if (rig && gameStage && window.matchMedia("(hover: hover) and (min-width: 801px)").matches) {
    rig.addEventListener("pointermove", (e) => {
      if (isLive || document.fullscreenElement) return;
      const r = rig.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      gameStage.style.transform = `rotateY(${nx * 4}deg) rotateX(${ny * -4}deg)`;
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
      if (!isLive) launchGame(false);
      const target = gameStage.requestFullscreen ? gameStage : gameFrame;
      if (target && target.requestFullscreen) {
        target.requestFullscreen().catch(() => {});
      }
    });
  }
})();
                                            
