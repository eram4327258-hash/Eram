(() => {
  const progress = document.querySelector(".scroll-progress");
  const glow = document.querySelector(".cursor-glow");
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  function onScroll() {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  }

  window.addEventListener("scroll", onScroll, { passive: true });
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

  if (window.matchMedia("(hover: hover) and (min-width: 801px)").matches) {
    document.querySelectorAll("[data-parallax]").forEach((el) => {
      const img = el.querySelector("img");
      if (!img) return;
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        img.style.transform = `scale(1.07) translate(${x * -9}px, ${y * -9}px)`;
      });
      el.addEventListener("pointerleave", () => {
        img.style.transform = "";
      });
    });
  }

  const gameFrame = document.getElementById("game-frame");
  const gameStage = document.getElementById("game-stage");
  const gameCover = document.getElementById("game-cover");
  const gameStart = document.getElementById("game-start");
  const gameRestart = document.getElementById("game-restart");
  const gameFullscreen = document.getElementById("game-fullscreen");
  const gameStatus = document.getElementById("game-status-text");

  function launchGame(forceReload) {
    if (!gameFrame) return;
    const baseSrc = gameFrame.dataset.src || "game/index.html";
    if (forceReload || !gameFrame.getAttribute("src")) {
      gameFrame.src = forceReload ? `${baseSrc}?v=${Date.now()}` : baseSrc;
    }
    if (gameCover) gameCover.classList.add("hidden");
    if (gameStatus) gameStatus.textContent = "LIVE · CLICK INSIDE STAGE TO FOCUS CONTROLS";
    try {
      gameFrame.focus();
    } catch (_) {}
  }

  if (gameStart) {
    gameStart.addEventListener("click", () => launchGame(false));
  }

  if (gameRestart) {
    gameRestart.addEventListener("click", () => launchGame(true));
  }

  if (gameFullscreen && gameStage) {
    gameFullscreen.addEventListener("click", () => {
      launchGame(false);
      const target = gameStage.requestFullscreen ? gameStage : gameFrame;
      if (target && target.requestFullscreen) {
        target.requestFullscreen().catch(() => {});
      }
    });
  }
})();
