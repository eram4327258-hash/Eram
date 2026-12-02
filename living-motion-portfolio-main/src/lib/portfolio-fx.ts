// Browser-only effects for the portfolio page. Call initPortfolioFx() from useEffect; it returns a cleanup.
type Cleanup = () => void;

export function initPortfolioFx(): Cleanup {
  const root = document.documentElement;
  const ac = new AbortController();
  const sig = { signal: ac.signal } as const;
  const passive = { signal: ac.signal, passive: true } as const;
  const cleanups: Cleanup[] = [];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T & Element>(s) as T | null;
  const $$ = <T extends Element = HTMLElement>(s: string) => Array.from(document.querySelectorAll(s)) as T[];

  const frameHooks: Array<() => void> = [];
  root.classList.add("anim");

  /* ---------------- sound ---------------- */
  const AudioCtx =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  let audioCtx: AudioContext | null = null;
  let soundEnabled = true;
  const ensureAudio = () => {
    if (!soundEnabled || !AudioCtx) return null;
    if (!audioCtx) {
      try { audioCtx = new AudioCtx(); } catch { return null; }
    }
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    return audioCtx;
  };
  const tone = (freq: number, endFreq: number | null, duration: number, type: OscillatorType, peak: number, delay = 0) => {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.015);
  };
  const sfx = {
    tick: () => tone(680, 520, 0.025, "sine", 0.022),
    click: () => tone(440, 620, 0.055, "triangle", 0.05),
    nav: () => tone(520, 740, 0.045, "sine", 0.035),
    open: () => { tone(360, 540, 0.06, "triangle", 0.045); tone(540, 780, 0.07, "sine", 0.035, 0.045); },
    close: () => tone(600, 320, 0.06, "sine", 0.035),
    boot: () => { tone(220, 440, 0.08, "square", 0.03); tone(440, 880, 0.11, "square", 0.03, 0.065); },
  };
  const soundToggle = $<HTMLButtonElement>("#sound-toggle");
  const soundLabel = $("#sound-label");
  soundToggle?.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggle.setAttribute("aria-pressed", String(soundEnabled));
    soundToggle.classList.toggle("is-muted", !soundEnabled);
    if (soundLabel) soundLabel.textContent = soundEnabled ? "SFX: ON" : "SFX: OFF";
    if (soundEnabled) { ensureAudio(); sfx.nav(); }
  }, sig);
  $$("a, button").forEach((el) => {
    if (["sound-toggle", "game-start", "game-restart"].includes(el.id)) return;
    el.addEventListener("pointerenter", () => { if (finePointer) sfx.tick(); }, passive);
    el.addEventListener("click", () => {
      if (el.classList.contains("photo-card") || el.classList.contains("movie-poster")) return;
      if (el.closest(".nav")) sfx.nav(); else sfx.click();
    }, sig);
  });

  /* ---------------- smooth scroll ---------------- */
  type LenisLike = { raf: (t: number) => void; stop: () => void; start: () => void; destroy: () => void; scrollTo: (t: number | HTMLElement, o?: object) => void };
  let lenis: LenisLike | null = null;
  let rafId = 0;
  if (!reduced) {
    import("lenis").then(({ default: Lenis }) => {
      if (ac.signal.aborted) return;
      lenis = new Lenis({ duration: 1.15, easing: (t: number) => 1 - Math.pow(1 - t, 4), anchors: { offset: -70 }, prevent: (node: HTMLElement) => node.tagName === "IFRAME" }) as unknown as LenisLike;
    }).catch(() => {});
  }

  /* ---------------- preloader ---------------- */
  const pre = $("#preloader");
  const preCount = $("#pre-count");
  const preStart = performance.now();
  const preDur = reduced ? 200 : 1500;
  let loaded = false;
  const finishLoad = () => {
    if (loaded) return;
    loaded = true;
    root.classList.add("loaded");
    window.setTimeout(() => pre?.setAttribute("hidden", ""), 1300);
  };

  /* ---------------- reveals ---------------- */
  // Clipped elements (photos, detail image) report no intersection, so watch a wrapper and reveal its targets.
  const targets = new Map<Element, Element[]>();
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      (targets.get(e.target) ?? [e.target]).forEach((t) => t.classList.add("in"));
      io.unobserve(e.target);
    }
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0.01 });
  $$("[data-reveal], .section-kicker").forEach((el) => io.observe(el));
  const mosaic = $(".mosaic");
  if (mosaic) { targets.set(mosaic, $$(".photo-card")); io.observe(mosaic); }
  const strip = $(".details-strip");
  const detailImg = $(".detail-image");
  if (strip && detailImg) { targets.set(strip, [detailImg]); io.observe(strip); }
  cleanups.push(() => io.disconnect());

  /* ---------------- cursor ---------------- */
  const dot = $("#cursor-dot");
  const ring = $("#cursor-ring");
  const ringLabel = $("#cursor-label");
  const glow = $("#cursor-glow");
  const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  const ringPos = { x: mouse.x, y: mouse.y };
  const glowPos = { x: mouse.x, y: mouse.y };
  if (finePointer) {
    addEventListener("pointermove", (e) => {
      mouse.x = e.clientX; mouse.y = e.clientY;
      root.classList.add("cursor-on");
    }, passive);
    document.addEventListener("pointerleave", () => root.classList.remove("cursor-on"), sig);
    document.addEventListener("pointerover", (e) => {
      const t = e.target as HTMLElement | null;
      if (!t || !ring) return;
      const view = t.closest<HTMLElement>("[data-cursor]");
      const inter = t.closest("a, button, [role=button]");
      const iframe = t.closest("iframe");
      ring.classList.toggle("is-view", Boolean(view));
      ring.classList.toggle("is-hover", !view && Boolean(inter));
      ring.classList.toggle("is-hidden", Boolean(iframe));
      dot?.classList.toggle("is-hidden", Boolean(iframe) || Boolean(view));
      if (ringLabel && view) ringLabel.textContent = view.dataset["cursor"] ?? "";
    }, sig);
  }

  /* ---------------- magnetic ---------------- */
  if (finePointer && !reduced) {
    $$("[data-magnetic]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.3;
        const y = (e.clientY - r.top - r.height / 2) * 0.4;
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      }, passive);
      el.addEventListener("pointerleave", () => { el.style.transform = ""; }, passive);
    });

    /* tilt + glare */
    $$(".photo-card, .movie-poster").forEach((el) => {
      const isPoster = el.classList.contains("movie-poster");
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width;
        const ny = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", `${(nx * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(ny * 100).toFixed(1)}%`);
        if (isPoster) {
          el.style.setProperty("--px", `${((nx - 0.5) * -14).toFixed(1)}px`);
          el.style.setProperty("--py", `${((ny - 0.5) * -14).toFixed(1)}px`);
        } else {
          el.style.setProperty("--ry", `${((nx - 0.5) * 8).toFixed(2)}deg`);
          el.style.setProperty("--rx", `${((ny - 0.5) * -8).toFixed(2)}deg`);
        }
      }, passive);
      el.addEventListener("pointerleave", () => {
        ["--rx", "--ry", "--px", "--py"].forEach((p) => el.style.removeProperty(p));
      }, passive);
    });

    /* interest hover preview */
    const preview = $("#interest-preview");
    const previewImg = preview?.querySelector("img") ?? null;
    let pv = { x: 0, y: 0, on: false };
    $$(".interest-row").forEach((row, i) => {
      row.addEventListener("pointerenter", () => {
        const src = row.dataset["img"];
        if (!preview || !previewImg || !src) return;
        previewImg.src = src;
        preview.style.setProperty("--rot", `${i % 2 ? 4 : -4}deg`);
        preview.classList.add("on");
        pv.on = true;
      }, passive);
      row.addEventListener("pointerleave", () => { preview?.classList.remove("on"); pv.on = false; }, passive);
    });
    cleanups.push(() => { pv = { x: 0, y: 0, on: false }; });
    const tickPreview = () => {
      if (!preview) return;
      pv.x += (mouse.x + 140 - pv.x) * 0.14;
      pv.y += (mouse.y - pv.y) * 0.14;
      preview.style.translate = `${pv.x.toFixed(1)}px ${pv.y.toFixed(1)}px`;
    };
    frameHooks.push(tickPreview);
  }

  /* ---------------- scroll-driven ---------------- */
  const progress = $("#scroll-progress");
  const topbar = $("#topbar");
  const navLinks = $$<HTMLAnchorElement>(".nav a[data-nav]");
  const sections = ["about", "gallery", "interests", "play", "movies", "contact"]
    .map((id) => document.getElementById(id)).filter((x): x is HTMLElement => Boolean(x));
  const hero = $("#home");
  const heroBg = $(".hero-bg");
  const heroCopy = $(".hero-copy");
  const heroShapes = $(".hero-shapes");
  const parallax = $$("[data-parallax]").map((el) => ({ el, img: el.querySelector<HTMLElement>("img"), range: Number(el.dataset["parallax"]) || 60 }));
  const marquees = $$(".marquee").map((el) => ({
    track: el.querySelector<HTMLElement>(".marquee-track"),
    group: el.querySelector<HTMLElement>(".marquee-group"),
    dir: el.dataset["dir"] === "right" ? 1 : -1,
    x: 0,
  }));
  let lastY = scrollY;
  let velocity = 0;
  let heroMx = 0, heroMy = 0, heroTx = 0, heroTy = 0;
  if (finePointer && hero) {
    hero.addEventListener("pointermove", (e) => {
      heroTx = e.clientX / innerWidth - 0.5;
      heroTy = e.clientY / innerHeight - 0.5;
    }, passive);
  }

  const onScrollState = () => {
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? (y / max).toFixed(4) : 0})`;
    if (topbar) {
      topbar.classList.toggle("is-scrolled", y > 48);
      const menuOpen = document.querySelector(".nav.open");
      if (!menuOpen) topbar.classList.toggle("is-hidden", y > 400 && y > lastY + 2);
      if (y < lastY - 2) topbar.classList.remove("is-hidden");
    }
    if (navLinks.length) {
      const marker = y + innerHeight * 0.35;
      let active = "";
      for (const s of sections) if (s.offsetTop <= marker) active = s.id;
      navLinks.forEach((l) => l.classList.toggle("is-active", Boolean(active) && l.dataset["nav"] === active));
    }
  };


  const loop = (t: number) => {
    rafId = requestAnimationFrame(loop);
    lenis?.raf(t);

    if (!loaded) {
      const p = Math.min(1, (t - preStart) / preDur);
      const eased = 1 - Math.pow(1 - p, 3);
      if (preCount) preCount.textContent = String(Math.round(eased * 100)).padStart(3, "0");
      pre?.style.setProperty("--p", eased.toFixed(3));
      if (p >= 1) finishLoad();
    }

    const y = scrollY;
    const dy = y - lastY;
    velocity += (dy - velocity) * 0.12;
    if (Math.abs(dy) > 0.5) onScrollState();
    lastY = y;

    if (finePointer) {
      ringPos.x += (mouse.x - ringPos.x) * 0.18;
      ringPos.y += (mouse.y - ringPos.y) * 0.18;
      glowPos.x += (mouse.x - glowPos.x) * 0.07;
      glowPos.y += (mouse.y - glowPos.y) * 0.07;
      if (dot) dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      if (ring) ring.style.transform = `translate3d(${ringPos.x.toFixed(1)}px, ${ringPos.y.toFixed(1)}px, 0)`;
      if (glow) glow.style.transform = `translate3d(${glowPos.x.toFixed(1)}px, ${glowPos.y.toFixed(1)}px, 0)`;
    }

    if (reduced) return;
    const vh = innerHeight || 1;

    if (hero && heroBg) {
      heroMx += (heroTx - heroMx) * 0.05;
      heroMy += (heroTy - heroMy) * 0.05;
      const past = Math.max(0, Math.min(1, y / Math.max(1, hero.offsetHeight)));
      if (past < 1) {
        heroBg.style.transform = `translate3d(${(heroMx * -24).toFixed(1)}px, ${(past * 120 + heroMy * -18).toFixed(1)}px, 0) scale(${(1.12 + past * 0.14).toFixed(3)})`;
        if (heroCopy) {
          heroCopy.style.transform = `translate3d(${(heroMx * 10).toFixed(1)}px, ${(past * -70).toFixed(1)}px, 0)`;
          heroCopy.style.opacity = Math.max(0, 1 - past * 1.1).toFixed(3);
        }
        if (heroShapes) heroShapes.style.transform = `translate3d(${(heroMx * 50).toFixed(1)}px, ${(heroMy * 40 - past * 200).toFixed(1)}px, 0)`;
      }
    }

    for (const p of parallax) {
      if (!p.img) continue;
      const r = p.el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) continue;
      const c = Math.max(-0.5, Math.min(0.5, (vh - r.top) / (vh + r.height) - 0.5));
      p.img.style.transform = `translate3d(0, ${(-c * 2 * p.range).toFixed(1)}px, 0) scale(1.08)`;
    }

    const boost = Math.min(18, Math.abs(velocity) * 0.6);
    for (const m of marquees) {
      if (!m.track || !m.group) continue;
      const w = m.group.offsetWidth;
      if (!w) continue;
      const dir = velocity < -0.5 ? -m.dir : m.dir;
      m.x += dir * (0.6 + boost);
      if (m.x <= -w) m.x += w;
      if (m.x > 0) m.x -= w;
      m.track.style.transform = `translate3d(${m.x.toFixed(1)}px, 0, 0) skewX(${(-velocity * 0.15).toFixed(2)}deg)`;
    }

    const vel = Math.max(-1, Math.min(1, velocity / 40));
    if (Math.abs(vel - lastVel) > 0.002) { root.style.setProperty("--vel", vel.toFixed(3)); lastVel = vel; }

    for (const h of frameHooks) h();
  };
  let lastVel = 0;

  /* live Rajshahi time in the viewfinder */
  const vfTime = $(".vf-time");
  if (vfTime) {
    const tick = () => {
      vfTime.textContent = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(new Date()) + " · RAJSHAHI";
    };
    tick();
    const id = setInterval(tick, 1000);
    cleanups.push(() => clearInterval(id));
  }

  /* kicker numbers scramble in when seen */
  if (!reduced) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target as HTMLElement;
      const final = el.textContent ?? "";
      let n = 0;
      const id = setInterval(() => {
        n++;
        el.textContent = n > 10 ? final : final.replace(/\d/g, () => String(Math.floor(Math.random() * 10)));
        if (n > 10) clearInterval(id);
      }, 45);
      cleanups.push(() => clearInterval(id));
    }), { threshold: 1 });
    document.querySelectorAll(".section-kicker span").forEach((k) => io.observe(k));
    cleanups.push(() => io.disconnect());
  }
  rafId = requestAnimationFrame(loop);
  onScrollState();

  /* ---------------- menu ---------------- */
  const menu = $<HTMLButtonElement>(".menu-toggle");
  const nav = $(".nav");
  if (menu && nav) {
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }, sig);
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-label", "Open menu");
    }, sig));
  }
  $("#to-top")?.addEventListener("click", () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 }); else scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }, sig);

  /* ---------------- lightbox ---------------- */
  const lightbox = $("#lightbox");
  const lbImg = lightbox?.querySelector("img") ?? null;
  const lbCounter = $("#lightbox-counter");
  const lbTitle = $("#lightbox-title");
  const photoCards = $$(".photo-card");
  const posters = $$(".movie-poster");
  let collection = photoCards;
  let idx = -1;
  let lastFocus: HTMLElement | null = null;
  let swapTimer = 0;
  const show = (i: number, dir = 0) => {
    if (!lbImg || !collection.length) return;
    const n = collection.length;
    idx = ((i % n) + n) % n;
    const item = collection[idx];
    if (!item) return;
    const thumb = item.querySelector("img");
    const apply = () => {
      lbImg.src = item.dataset["full"] ?? item.dataset["poster"] ?? thumb?.src ?? "";
      lbImg.alt = thumb?.alt ?? "Expanded image";
      if (lbCounter) lbCounter.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
      if (lbTitle) lbTitle.textContent = item.dataset["title"] ?? item.querySelector(".photo-meta b")?.textContent?.trim() ?? "";
    };
    clearTimeout(swapTimer);
    if (dir === 0 || reduced) { apply(); lbImg.classList.remove("swap"); return; }
    lbImg.style.setProperty("--sx", `${dir * -30}px`);
    lbImg.classList.add("swap");
    swapTimer = window.setTimeout(() => {
      apply();
      lbImg.style.setProperty("--sx", `${dir * 30}px`);
      const reveal = () => requestAnimationFrame(() => lbImg.classList.remove("swap"));
      if (lbImg.complete) reveal(); else lbImg.addEventListener("load", reveal, { once: true });
    }, 220);
  };
  const open = (c: HTMLElement[], i: number, trigger: HTMLElement) => {
    if (!lightbox) return;
    collection = c;
    lastFocus = trigger;
    show(i);
    lightbox.classList.add("open");
    lightbox.removeAttribute("aria-hidden");
    document.body.style.overflow = "hidden";
    lenis?.stop();
    sfx.open();
    lightbox.querySelector<HTMLButtonElement>(".lightbox-close")?.focus({ preventScroll: true });
  };
  const close = () => {
    if (!lightbox?.classList.contains("open")) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lenis?.start();
    idx = -1;
    sfx.close();
    lastFocus?.focus({ preventScroll: true });
    lastFocus = null;
  };
  photoCards.forEach((c, i) => c.addEventListener("click", () => open(photoCards, i, c), sig));
  posters.forEach((p, i) => p.addEventListener("click", () => open(posters, i, p), sig));
  $("#lightbox-prev")?.addEventListener("click", (e) => { e.stopPropagation(); sfx.nav(); show(idx - 1, -1); }, sig);
  $("#lightbox-next")?.addEventListener("click", (e) => { e.stopPropagation(); sfx.nav(); show(idx + 1, 1); }, sig);
  lightbox?.addEventListener("click", (e) => {
    const t = e.target as HTMLElement;
    if (t === lightbox || t.closest(".lightbox-close")) close();
  }, sig);
  let touchX: number | null = null;
  lightbox?.addEventListener("touchstart", (e) => { touchX = e.touches[0]?.clientX ?? null; }, passive);
  lightbox?.addEventListener("touchend", (e) => {
    const end = e.changedTouches[0]?.clientX;
    if (touchX === null || end === undefined) return;
    const d = end - touchX;
    if (Math.abs(d) > 50) show(idx + (d < 0 ? 1 : -1), d < 0 ? 1 : -1);
    touchX = null;
  }, passive);
  document.addEventListener("keydown", (e) => {
    if (!lightbox?.classList.contains("open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight") { sfx.nav(); show(idx + 1, 1); }
    else if (e.key === "ArrowLeft") { sfx.nav(); show(idx - 1, -1); }
  }, sig);

  /* ---------------- game ---------------- */
  const rig = $("#play-rig");
  const frame = $<HTMLIFrameElement>("#game-frame");
  const stage = $("#game-stage");
  const cover = $("#game-cover");
  const status = $("#game-status-text");
  const clock = $("#game-clock");
  const bestSep = $("#game-best-sep");
  const best = $("#game-best");
  const gameDot = $("#game-dot");
  let runTimer = 0, secs = 0, bestSecs = 0, live = false;
  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const recordBest = () => {
    if (secs > bestSecs) {
      bestSecs = secs;
      if (best && bestSep) { best.textContent = `BEST ${fmt(bestSecs)}`; best.hidden = false; bestSep.hidden = false; }
    }
  };
  const startClock = () => {
    recordBest();
    secs = 0;
    if (clock) clock.textContent = `RUN ${fmt(secs)}`;
    clearInterval(runTimer);
    runTimer = window.setInterval(() => { secs += 1; if (clock) clock.textContent = `RUN ${fmt(secs)}`; recordBest(); }, 1000);
  };
  cleanups.push(() => clearInterval(runTimer));
  const shutter = () => {
    if (!stage) return;
    stage.classList.remove("booting");
    void stage.offsetWidth;
    stage.classList.add("booting");
    window.setTimeout(() => stage.classList.remove("booting"), 650);
  };
  const launch = (reload: boolean) => {
    if (!frame) return;
    const base = frame.dataset["src"] ?? "/game/index.html";
    sfx.boot();
    shutter();
    if (reload || !frame.getAttribute("src")) frame.src = reload ? `${base}?v=${Date.now()}` : base;
    cover?.classList.add("hidden");
    if (stage) { stage.classList.add("is-live"); stage.style.transform = ""; }
    gameDot?.classList.add("live");
    if (status) status.textContent = "ACTIVE · USE ARROW KEYS";
    live = true;
    startClock();
    try { frame.focus(); } catch { /* ignore */ }
  };
  addEventListener("keydown", (e) => {
    if (!live || !stage || document.fullscreenElement) return;
    if (lightbox?.classList.contains("open")) return;
    if (["ArrowUp", "ArrowDown", " "].includes(e.key)) {
      const r = stage.getBoundingClientRect();
      if (r.top < innerHeight * 0.85 && r.bottom > innerHeight * 0.15) e.preventDefault();
    }
  }, sig);
  if (rig && stage && finePointer && innerWidth > 800) {
    rig.addEventListener("pointermove", (e) => {
      if (live || document.fullscreenElement) return;
      const r = rig.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      stage.style.transform = `rotateY(${(nx * 6).toFixed(2)}deg) rotateX(${(ny * -6).toFixed(2)}deg)`;
    }, passive);
    rig.addEventListener("pointerleave", () => { stage.style.transform = ""; }, passive);
  }
  $("#game-start")?.addEventListener("click", () => launch(false), sig);
  $("#game-restart")?.addEventListener("click", () => launch(true), sig);
  $("#game-fullscreen")?.addEventListener("click", () => {
    if (!live) launch(false);
    const target = stage?.requestFullscreen ? stage : frame;
    target?.requestFullscreen?.().catch(() => {});
  }, sig);

  return () => {
    ac.abort();
    cancelAnimationFrame(rafId);
    cleanups.forEach((c) => c());
    lenis?.destroy();
    root.classList.remove("anim", "loaded", "cursor-on");
  };
}
