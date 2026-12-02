import { createFileRoute } from "@tanstack/react-router";
import { useEffect, type CSSProperties, type ReactNode } from "react";
import { initPortfolioFx } from "@/lib/portfolio-fx";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ERAM — Personal Visual Journal" },
      { name: "description", content: "Eram Eshmam Ahmed — a personal visual journal of photography, games, maths, football, music and everyday life." },
      { name: "theme-color", content: "#222c25" },
      { property: "og:title", content: "ERAM — Personal Visual Journal" },
      { property: "og:description", content: "Photography, games, maths, football, music and the moments in between." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

function Lines({ lines, delay = 0 }: { lines: ReactNode[]; delay?: number }) {
  return (
    <>
      {lines.map((l, i) => (
        <span className="ln" key={i}>
          <span style={v({ "--i": i, "--d": `${delay}ms` })}>{l}</span>
        </span>
      ))}
    </>
  );
}

function Chars({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {Array.from(text).map((c, i) => (
        <span className="ch" key={i} style={v({ "--i": start + i })}>
          {c === " " ? "\u00a0" : c}
        </span>
      ))}
    </>
  );
}

function Blob({ style }: { style: Record<string, string | number> }) {
  return <div className="blob" aria-hidden="true" style={v(style)} />;
}

const photos = [
  { cls: "card-river", src: "riverbank", alt: "Green hillside above a rocky river", label: "RIVERBANK", aria: "riverbank" },
  { cls: "card-boat", src: "boat-journey", alt: "View from a wooden boat on turquoise water", label: "ON THE WATER", aria: "boat journey" },
  { cls: "card-lily", src: "lily-pond", alt: "Pink water lily in a pond", label: "QUIET WATERS", aria: "lily pond" },
  { cls: "card-leaves", src: "backlit-leaves", alt: "Sunlight shining through leaves", label: "CHASING LIGHT", aria: "backlit leaves" },
  { cls: "card-mountain", src: "mountain-dusk", alt: "Layered hills at dusk", label: "LAST LIGHT", aria: "mountain dusk" },
  { cls: "card-monkeys", src: "monkeys-in-trees", alt: "Monkeys among sunlit branches", label: "UNEXPECTED COMPANY", aria: "monkeys in trees" },
];

const interests = [
  { title: "Gaming", text: "Worlds to explore, stories to get lost in — try my saw-blade run below.", href: "#play", img: "mountain-dusk" },
  { title: "Mathematics", text: "Patterns, puzzles and the satisfaction of a solution.", img: "tea-garden" },
  { title: "Music", text: "A soundtrack for pretty much everything.", img: "lily-pond" },
  { title: "Football", text: "Pitch time, quick footwork, reading the game and playing hard.", img: "opening-landscape" },
  { title: "Cinema", text: "Stories, atmosphere and frames that stick after the credits.", href: "#movies", img: "inception" },
  { title: "Good company", text: "Hanging out, spontaneous plans, real life.", img: "sand-boats" },
];

const movies = [
  { img: "shutter", full: "SHUTTER ISLAND (2010)", name: "Shutter Island", alt: "Shutter Island", tag: "SCORSESE", year: "2010 · MYSTERY / THRILLER", note: "Rain-soaked paranoia and a twist that reframes every frame." },
  { img: "inception", full: "INCEPTION (2010)", name: "Inception", alt: "Inception", tag: "NOLAN", year: "2010 · SCI-FI / HEIST", note: "Layered dream architecture, clockwork pacing and Zimmer's score." },
  { img: "phoenix", full: "HARRY POTTER AND THE ORDER OF THE PHOENIX (2007)", name: "Order of the Phoenix", alt: "Harry Potter and the Order of the Phoenix", tag: "YATES", year: "2007 · FANTASY / ADVENTURE", note: "Darker stakes at Hogwarts, Dumbledore's Army and the Ministry duel." },
  { img: "se7en", full: "SE7EN (1995)", name: "Se7en", alt: "Se7en", tag: "FINCHER", year: "1995 · NEO-NOIR / THRILLER", note: "Gritty noir tension, relentless rain and an unforgettable ending." },
  { img: "shawshank", full: "THE SHAWSHANK REDEMPTION (1994)", name: "The Shawshank Redemption", alt: "The Shawshank Redemption", tag: "DARABONT", year: "1994 · DRAMA", note: "Quiet patience, enduring friendship and hope behind stone walls." },
  { img: "lotr", full: "THE LORD OF THE RINGS: THE RETURN OF THE KING (2003)", name: "The Return of the King", alt: "The Lord of the Rings: The Return of the King", tag: "JACKSON", year: "2003 · EPIC / FANTASY", note: "Massive scale, the charge of the Rohirrim and an earned finale." },
  { img: "city-of-god", full: "CITY OF GOD (2002)", name: "City of God", alt: "City of God", tag: "MEIRELLES", year: "2002 · CRIME / DRAMA", note: "Razor-sharp editing, raw energy and a camera right in the street." },
  { img: "slumdog", full: "SLUMDOG MILLIONAIRE (2008)", name: "Slumdog Millionaire", alt: "Slumdog Millionaire", tag: "BOYLE", year: "2008 · DRAMA / ROMANCE", note: "Fast-cut storytelling, A.R. Rahman's music and every memory linking up." },
  { img: "monpura", full: "MONPURA (2009)", name: "Monpura", alt: "Monpura", tag: "SELIM", year: "2009 · BENGALI FOLK DRAMA", note: "River-island folklore, soulful songs and classic Bengali cinema." },
];

const pad = (n: number) => String(n).padStart(2, "0");
const INSTAGRAM = "https://www.instagram.com/passive.eram/";
const GITHUB = "https://github.com/eram4327258-hash/Eram";

function Marquee({ items, alt, dir }: { items: string[]; alt?: boolean; dir?: "right" }) {
  const group = (hidden: boolean) => (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <span key={i} style={{ display: "contents" }}>
          {i % 2 ? <em>{t}</em> : <span>{t}</span>}
          <span className="star">✺</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee${alt ? " alt" : ""}`} data-dir={dir} aria-hidden="true">
      <div className="marquee-track">
        {group(false)}
        {group(true)}
        {group(true)}
      </div>
    </div>
  );
}

function Index() {
  useEffect(() => initPortfolioFx(), []);

  return (
    <div className="eram">
      <div className="preloader" id="preloader" aria-hidden="true">
        <div className="preloader-word">
          {Array.from("ERAM.").map((c, i) => (
            <span key={i} style={v({ "--i": i })}>{c}</span>
          ))}
        </div>
        <div className="preloader-meta">
          <span>A PERSONAL VISUAL JOURNAL</span>
          <span id="pre-count">000</span>
        </div>
        <div className="preloader-bar" />
      </div>

      <div className="grain" aria-hidden="true" />
      <div className="scroll-progress" id="scroll-progress" aria-hidden="true" />
      <div className="cursor-glow" id="cursor-glow" aria-hidden="true" />
      <div className="cursor-ring" id="cursor-ring" aria-hidden="true"><span id="cursor-label">VIEW</span></div>
      <div className="cursor-dot" id="cursor-dot" aria-hidden="true" />
      <div className="interest-preview" id="interest-preview" aria-hidden="true"><img src="/assets/tea-garden.jpg" alt="" /></div>

      <header className="topbar" id="topbar">
        <a className="wordmark" href="#home" aria-label="ERAM, back to top">
          {Array.from("ERAM.").map((c, i) => (
            <i key={i} style={v({ "--i": i })}>{c}</i>
          ))}
        </a>
        <button type="button" className="menu-toggle" aria-label="Open menu" aria-expanded="false">
          <span /><span />
        </button>
        <nav className="nav" aria-label="Primary">
          {[["about", "About"], ["gallery", "Photography"], ["interests", "Interests"], ["play", "Play"], ["movies", "Movies"]].map(([id, label], i) => (
            <a key={id} href={`#${id}`} data-nav={id} style={v({ "--i": i })}>{label}</a>
          ))}
          <a href="#contact" className="nav-contact" data-nav="contact" style={v({ "--i": 5 })}>Say hello <span>↗</span></a>
          <button type="button" className="sound-toggle" id="sound-toggle" aria-pressed="true" aria-label="Toggle UI sound" style={v({ "--i": 6 })}>
            <span className="sound-bars" aria-hidden="true"><i /><i /><i /></span>
            <span id="sound-label">SFX: ON</span>
          </button>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-bg" role="img" aria-label="Sunlight filtering through green leaves" />
          <div className="hero-shade" />
          <div className="viewfinder hero-fade" aria-hidden="true" style={v({ "--d": ".2s" })}>
            <i className="vf-c tl" /><i className="vf-c tr" /><i className="vf-c bl" /><i className="vf-c br" />
            <span className="vf-rec"><b /> REC</span>
            <span className="vf-exp">f/2.8 · 1/250 · ISO 200</span>
            <span className="vf-focus" />
          <span className="vf-time" />
          </div>
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow hero-fade" style={v({ "--d": ".25s" })}><i /> A PERSONAL VISUAL JOURNAL</p>
              <h1>
                <span className="row"><Chars text="Hey, I'm" /></span>
                <span className="row"><em><Chars text="Eram." start={8} /></em></span>
              </h1>
              <p className="hero-intro hero-fade" style={v({ "--d": "1s" })}>
                I collect moments, chase good light, get lost in games, maths, music and the occasional spontaneous plan.
              </p>
              <div className="hero-actions hero-fade" style={v({ "--d": "1.15s" })}>
                <a className="pill pill-light" href="#gallery" data-magnetic>Explore my world <span>↓</span></a>
                <a className="text-link" href="#about">A little about me ↗</a>
              </div>
            </div>
          </div>
          <div className="hero-bottom hero-fade" style={v({ "--d": "1.3s" })}>
            <span>RAJSHAHI, BANGLADESH</span>
            <span className="scroll-cue"><b />SCROLL TO EXPLORE</span>
            <span>EST. CURIOUS</span>
          </div>
        </section>

        <Marquee items={["Photography", "Gaming", "Mathematics", "Music", "Football", "Cinema", "Good company", "Spontaneous plans"]} />

        <section className="intro section-pad" id="about">
          <Blob style={{ width: "420px", height: "420px", right: "-120px", top: "-80px", background: "var(--olive)", "--o": 0.28, "--blur": "70px" }} />
          <div className="section-kicker"><span>01</span> / A QUICK INTRO</div>
          <div className="intro-grid">
            <h2 data-reveal="lines"><Lines lines={["Not just one", <>kind of <em>person.</em></>]} /></h2>
            <div className="intro-text" data-reveal="up" style={v({ "--d": "150ms" })}>
              <div className="about-portrait">
                <div className="portrait-frame">
                  <img src="/assets/portrait.jpg" alt="Portrait of Eram Eshmam Ahmed" draggable={false} />
                </div>
                <span><b>ERAM ESHMAM AHMED</b><small>Class XI · RAJCPSC</small></span>
              </div>
              <p>I'm Eram Eshmam Ahmed, a Class XI student at RAJCPSC. Some days you'll find me behind a camera; other days I'm deep into a game, stuck on a maths problem, building a playlist or out on the pitch.</p>
              <p>This is my little corner of the internet — a mix of things I make, things I like, and moments worth keeping.</p>
              <a className="under-link" href="#contact">Have something to say? <span>↗</span></a>
            </div>
          </div>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <Blob style={{ width: "520px", height: "520px", left: "-180px", top: "30%", background: "var(--lime)", "--o": 0.1, "--blur": "90px", "--dur": "24s" }} />
          <div className="gallery-heading">
            <div>
              <div className="section-kicker"><span>02</span> / THROUGH MY LENS</div>
              <h2 data-reveal="lines"><Lines lines={["Little pieces", <>of <em>everywhere.</em></>]} /></h2>
            </div>
            <p data-reveal="up" style={v({ "--d": "200ms" })}>A few frames from days out, quiet corners and places that made me stop for a second.</p>
          </div>
          <div className="mosaic">
            {photos.map((p, i) => (
              <button
                key={p.src}
                type="button"
                className={`photo-card ${p.cls}`}
                data-full={`/assets/${p.src}.jpg`}
                data-cursor="VIEW"
                aria-label={`View ${p.aria} photograph`}
                style={v({ "--d": `${i * 110}ms` })}
              >
                <img src={`/assets/${p.src}.jpg`} alt={p.alt} loading="lazy" draggable={false} />
                <span className="glare" />
                <span className="photo-meta">{pad(i + 1)} <b>{p.label}</b><i>↗</i></span>
              </button>
            ))}
          </div>
          <p className="gallery-footnote">ALL PHOTOGRAPHS SHOT BY ERAM · TAP ANY FRAME TO EXPAND · ← → TO CYCLE IN VIEWER</p>
        </section>

        <section className="story-banner" data-parallax="70">
          <img src="/assets/sand-boats.jpg" alt="Workers and wooden boats along the river" loading="lazy" draggable={false} />
          <div className="story-overlay" />
          <div className="story-content">
            <span data-reveal="up">THE WORLD KEEPS MOVING</span>
            <h2 data-reveal="lines"><Lines lines={["Stories happen", <>in the <em>in-between.</em></>]} /></h2>
            <p data-reveal="up" style={v({ "--d": "250ms" })}>People, places, passing moments. That's what keeps me reaching for the camera.</p>
          </div>
        </section>

        <section className="details-strip">
          <div className="detail-image" data-parallax="50">
            <img src="/assets/boat-workers.jpg" alt="A moment from the river" loading="lazy" draggable={false} />
          </div>
          <div className="detail-copy">
            <div className="spin-badge float-y" aria-hidden="true">
              <svg viewBox="0 0 100 100">
                <defs><path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
                <text><textPath href="#circ">THROUGH MY LENS · OUT THERE · </textPath></text>
              </svg>
              <b>e.</b>
            </div>
            <div className="section-kicker"><span>03</span> / OUT THERE</div>
            <h2 data-reveal="lines"><Lines lines={["More than", <>a <em>viewfinder.</em></>]} /></h2>
            <p data-reveal="up" style={v({ "--d": "200ms" })}>I'm drawn to the little details — the colour of the water, the rhythm of a place, the people who give it character.</p>
          </div>
        </section>

        <section className="interests section-pad" id="interests">
          <Blob style={{ width: "460px", height: "460px", right: "-160px", bottom: "-120px", background: "var(--copper)", "--o": 0.25, "--blur": "80px", "--dur": "22s" }} />
          <div className="section-kicker"><span>04</span> / OFF-CAMERA</div>
          <div className="interests-head">
            <h2 data-reveal="lines"><Lines lines={["Other tabs", <>always <em>open.</em></>]} /></h2>
            <p data-reveal="up" style={v({ "--d": "200ms" })}>My interests don't fit into one category. That's kind of the point.</p>
          </div>
          <div className="interest-list">
            {interests.map((it, i) => {
              const inner = (
                <>
                  <span>{pad(i + 1)}</span>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                  <b aria-hidden="true">{it.href ? "↓" : "·"}</b>
                </>
              );
              const props = { className: "interest-row", "data-reveal": "up", "data-img": `/assets/${it.img}.jpg`, style: v({ "--d": `${i * 70}ms` }) };
              return it.href ? <a key={it.title} href={it.href} {...props}>{inner}</a> : <div key={it.title} {...props}>{inner}</div>;
            })}
          </div>
        </section>

        <Marquee alt dir="right" items={["Dodge the blades", "beat the clock", "Made in Construct 3", "stay alive"]} />

        <section className="play-section section-pad" id="play">
          <div className="play-stripe" aria-hidden="true" />
          <Blob style={{ width: "380px", height: "380px", left: "60%", top: "-120px", background: "var(--sun)", "--o": 0.1, "--blur": "90px" }} />
          <div className="section-kicker"><span>05</span> / ARCADE LAB</div>
          <div className="play-head">
            <h2 data-reveal="lines"><Lines lines={[<>Dodge the <em>blades,</em></>, "beat the clock."]} /></h2>
            <p data-reveal="up" style={v({ "--d": "200ms" })}>A stark black-and-white survival build I made in Construct 3. Move with arrow keys, watch the saw blades, and stay alive as long as you can.</p>
          </div>

          <figure className="play-rig" id="play-rig" data-reveal="scale">
            <div className="play-deck" id="game-stage">
              <span className="reg-mark tl" aria-hidden="true">+</span>
              <span className="reg-mark tr" aria-hidden="true">+</span>
              <span className="reg-mark bl" aria-hidden="true">+</span>
              <span className="reg-mark br" aria-hidden="true">+</span>
              <iframe
                id="game-frame"
                data-src="/game/index.html"
                title="Saw blade survival game by Eram"
                allow="autoplay; fullscreen; gamepad"
                sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-forms"
              />
              <div className="play-shutter" aria-hidden="true" />
              <div className="play-splash" id="game-cover">
                <div className="play-splash-grid" aria-hidden="true" />
                <div className="play-splash-inner">
                  <div className="blade-emblem" aria-hidden="true">
                    <svg viewBox="0 0 80 80" width="68" height="68">
                      <path fill="currentColor" d="M36 4h8l2 9.4a27.5 27.5 0 0 1 6.7 2.8l7.9-5.3 5.7 5.7-5.3 7.9a27.5 27.5 0 0 1 2.8 6.7L76 36v8l-9.4 2a27.5 27.5 0 0 1-2.8 6.7l5.3 7.9-5.7 5.7-7.9-5.3a27.5 27.5 0 0 1-6.7 2.8L44 76h-8l-2-9.4a27.5 27.5 0 0 1-6.7-2.8l-7.9 5.3-5.7-5.7 5.3-7.9a27.5 27.5 0 0 1-2.8-6.7L4 44v-8l9.4-2a27.5 27.5 0 0 1 2.8-6.7l-5.3-7.9 5.7-5.7 7.9 5.3a27.5 27.5 0 0 1 6.7-2.8L36 4zm4 22a14 14 0 1 0 0 28 14 14 0 0 0 0-28z" />
                    </svg>
                  </div>
                  <span className="splash-kicker">1-BIT SURVIVAL · ARROW KEYS + JUMP</span>
                  <h3>Stay out of<br />the <em>saw's</em> way.</h3>
                  <button type="button" className="hazard-btn" id="game-start">
                    <span>Drop into run</span>
                    <b>▶</b>
                  </button>
                </div>
              </div>
            </div>
            <figcaption className="play-hud">
              <div className="hud-left">
                <span className="hud-dot" id="game-dot" aria-hidden="true" />
                <span id="game-status-text">STANDBY · READY TO LAUNCH</span>
                <span className="hud-sep">/</span>
                <span id="game-clock">RUN 00:00</span>
                <span className="hud-sep" id="game-best-sep" hidden>/</span>
                <span id="game-best" hidden>BEST 00:00</span>
              </div>
              <div className="hud-right">
                <button type="button" className="hud-btn" id="game-restart">Restart ↺</button>
                <button type="button" className="hud-btn" id="game-fullscreen">Fullscreen ↗</button>
              </div>
            </figcaption>
          </figure>
        </section>

        <section className="movies-section section-pad" id="movies">
          <Blob style={{ width: "500px", height: "500px", right: "-200px", top: "20%", background: "var(--lime)", "--o": 0.08, "--blur": "90px" }} />
          <div className="movies-head">
            <div>
              <div className="section-kicker"><span>06</span> / ON SCREEN</div>
              <h2 data-reveal="lines"><Lines lines={["Films that", <><em>stay</em> with me.</>]} /></h2>
            </div>
            <p data-reveal="up" style={v({ "--d": "200ms" })}>Nine favourites I keep coming back to — for the atmosphere, the tension, or the way they end.</p>
          </div>
          <div className="movie-grid">
            {movies.map((m, i) => (
              <article key={m.img} className="movie-card" data-reveal="up" style={v({ "--d": `${(i % 3) * 120}ms` })}>
                <button type="button" className="movie-poster" data-poster={`/assets/${m.img}.jpg`} data-title={m.full} data-cursor="OPEN" aria-label={`View ${m.alt} poster`}>
                  <img src={`/assets/${m.img}.jpg`} alt={`${m.alt} theatrical poster`} loading="lazy" draggable={false} />
                  <span className="glare" />
                  <span className="movie-tag">{pad(i + 1)} · {m.tag}</span>
                </button>
                <div className="movie-info">
                  <h3>{m.name}</h3>
                  <p className="movie-year">{m.year}</p>
                  <p className="movie-note">{m.note}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="gallery-footnote">CURATED FAVOURITES · TAP ANY POSTER TO VIEW FULL ARTWORK</p>
        </section>

        <section className="closing" id="contact">
          <div className="closing-bg" data-parallax="60"><img src="/assets/opening-landscape.jpg" alt="" loading="lazy" draggable={false} /></div>
          <div className="closing-overlay" />
          <div className="closing-content">
            <p className="eyebrow" data-reveal="up"><i /> THAT'S A LITTLE ABOUT ME</p>
            <h2 data-reveal="lines"><Lines lines={["Let's make", <em key="e">something</em>, "happen."]} /></h2>
            <p data-reveal="up" style={v({ "--d": "300ms" })}>Got a project, an idea, or just want to talk? Hit me up on Instagram or check out my repos on GitHub.</p>
            <div className="closing-actions" data-reveal="up" style={v({ "--d": "420ms" })}>
              <a className="pill pill-light" href={INSTAGRAM} target="_blank" rel="noreferrer" data-magnetic>Instagram <span>↗</span></a>
              <a className="pill pill-ghost" href={GITHUB} target="_blank" rel="noreferrer" data-magnetic>GitHub <span>↗</span></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <span className="foot-giant" aria-hidden="true">ERAM.</span>
        <div className="foot-row">
          <p className="foot-meta">MADE OF MOMENTS &amp; CURIOSITY.</p>
          <div className="socials">
            <a href={INSTAGRAM} target="_blank" rel="noreferrer">INSTAGRAM ↗</a>
            <a href={GITHUB} target="_blank" rel="noreferrer">GITHUB ↗</a>
          </div>
          <span className="copyright">© 2026 ERAM</span>
          <button type="button" className="to-top" id="to-top" aria-label="Back to top" data-magnetic>↑</button>
        </div>
      </footer>

      <div className="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Expanded image" aria-hidden="true">
        <button type="button" className="lightbox-close" aria-label="Close image">×</button>
        <button type="button" className="lightbox-nav lightbox-prev" id="lightbox-prev" aria-label="Previous image">‹</button>
        <figure className="lightbox-stage">
          <img src="/assets/riverbank.jpg" alt="Expanded image" />
          <figcaption className="lightbox-caption">
            <span className="lightbox-counter" id="lightbox-counter">01 / 06</span>
            <span className="lightbox-title" id="lightbox-title" />
          </figcaption>
        </figure>
        <button type="button" className="lightbox-nav lightbox-next" id="lightbox-next" aria-label="Next image">›</button>
      </div>
    </div>
  );
}
