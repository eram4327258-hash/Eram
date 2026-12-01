(() => {
  const progress = document.querySelector(".scroll-progress");
  const topbar = document.getElementById("topbar");
  const glow = document.querySelector(".cursor-glow");
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  const navLinks = Array.from(document.querySelectorAll(".nav a[data-nav]"));
  const trackedSections = ["photography", "about", "interests", "play", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateScrollState() {
    const scrollY = window.scrollY;
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
    }
    if (topbar) {
      topbar.classList.toggle("is-scrolled", scrollY > 48);
    }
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

  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));

  const lightbox = document.querySelector(".lightbox");
  const lightboxImg = lightbox ? lightbox.querySelector("img") : null;
  const lightboxCounter = lightbox ? lightbox.querySelector(".lightbox-counter") : null;
  const lightboxTitle = lightbox ? lightbox.querySelector(".lightbox-title") : null;
  const prevBtn = lightbox ? lightbox.querySelector(".lightbox-prev") : null;
  const nextBtn = lightbox ? lightbox.querySelector(".lightbox-next") : null;
  const photoCards = Array.from(document.querySelectorAll(".photo-card"));
  let currentPhotoIndex = -1;
  let lastFocusedCard = null;

  function showPhotoAt(index) {
    if (!lightbox || !lightboxImg || !photoCards.length) return;
    const count = photoCards.length;
    currentPhotoIndex = ((index % count) + count) % count;
    const card = photoCards[currentPhotoIndex];
    const thumb = card.querySelector("img");
    const label = card.querySelector(".photo-meta b");

    lightboxImg.src = card.dataset.full || (thumb ? thumb.src : "");
    lightboxImg.alt = thumb ? thumb.alt : "Expanded photograph";
    if (lightboxCounter) {
      lightboxCounter.textContent = `${String(currentPhotoIndex + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
    }
    if (lightboxTitle) {
      lightboxTitle.textContent = label ? label.textContent.trim() : "";
    }
  }

  function openLightboxAt(index, triggerEl) {
    if (!lightbox) return;
    lastFocusedCard = triggerEl || document.activeElement;
    showPhotoAt(index);
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
    currentPhotoIndex = -1;
    if (lastFocusedCard && typeof lastFocusedCard.focus === "function") {
      try {
        lastFocusedCard.focus();
      } catch (_) {}
    }
    lastFocusedCard = null;
  }

  if (lightbox && lightboxImg && photoCards.length) {
    photoCards.forEach((card, idx) => {
      card.addEventListener("click", () => openLightboxAt(idx, card));
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        showPhotoAt(currentPhotoIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        showPhotoAt(currentPhotoIndex + 1);
      });
    }

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox || e.target.classList.contains("lightbox-close")) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") showPhotoAt(currentPhotoIndex + 1);
      else if (e.key === "ArrowLeft") showPhotoAt(currentPhotoIndex - 1);
    });
  }

  if (window.matchMedia("(hover: hover) and (min-width: 801px)").matches) {
    document.querySelectorAll("[data-parallax]").forEach((el) => {
      const img = el.querySelector("img");
      if (!img) return;
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        img.style.transform = `scale(1.03) translate(${x * -6}px, ${y * -6}px)`;
      });
      el.addEventListener("pointerleave", () => {
        img.style.transform = "";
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
      gameStage.style.transform = `rotateY(${nx * 4.5}deg) rotateX(${ny * -4.5}deg)`;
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
