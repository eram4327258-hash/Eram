:root{
  --ease-out:cubic-bezier(.22,1,.36,1);
  --ease-spring:cubic-bezier(.34,1.4,.64,1);
  --ease-snap:cubic-bezier(.7,.02,.28,1);
}

*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:#222c25;color:#e8e4d7;font-family:"DM Sans",sans-serif;overflow-x:hidden;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
button{font:inherit;touch-action:manipulation}
:focus-visible{outline:2px solid #b9d68e;outline-offset:3px}

.scroll-progress{position:fixed;z-index:1000;top:0;left:0;height:3px;width:0;background:linear-gradient(90deg,#b6d28b,#f4c430);transition:width .08s linear}
.cursor-glow{position:fixed;z-index:1;pointer-events:none;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(190,216,151,.15),rgba(182,210,139,.04) 42%,transparent 70%);transform:translate(-50%,-50%);opacity:0;transition:opacity .45s var(--ease-out);will-change:left,top,opacity}

.topbar{position:absolute;z-index:20;top:0;left:0;width:100%;padding:25px 5.5vw;display:flex;align-items:center;justify-content:space-between;gap:16px;color:#fff}
.topbar-right{display:flex;align-items:center;gap:24px}
.wordmark{font-size:22px;font-weight:700;letter-spacing:-1.5px;transition:transform .35s var(--ease-spring)}
.wordmark:hover{transform:scale(1.04)}
.wordmark span{color:#b9d68e}

.nav{display:flex;gap:30px;align-items:center;font-size:12px;letter-spacing:.08em;text-transform:uppercase}
.nav a{position:relative;opacity:.84;transition:opacity .25s var(--ease-out),transform .25s var(--ease-out)}
.nav a:not(.nav-contact)::after{content:"";position:absolute;left:0;right:0;bottom:-6px;height:1.5px;background:#b9d68e;transform:scaleX(0);transform-origin:right center;transition:transform .32s var(--ease-out)}
.nav a:not(.nav-contact):hover,.nav a:not(.nav-contact).is-active{opacity:1}
.nav a:not(.nav-contact):hover::after,.nav a:not(.nav-contact).is-active::after{transform:scaleX(1);transform-origin:left center}
.nav-contact{border:1px solid #ffffff75;border-radius:30px;padding:10px 16px;transition:border-color .25s,background .25s,color .25s,transform .3s var(--ease-spring)}
.nav-contact:hover{border-color:#e9eddf;background:#e9eddf;color:#1d2b20;transform:translateY(-2px)}
.nav-contact span{padding-left:10px;display:inline-block;transition:transform .25s var(--ease-out)}
.nav-contact:hover span{transform:translate(2px,-2px)}

.sound-toggle{display:inline-flex;align-items:center;gap:8px;padding:8px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.28);background:rgba(16,28,21,.42);backdrop-filter:blur(8px);color:#eef3e7;font-family:"DM Mono",monospace;font-size:9px;letter-spacing:.14em;cursor:pointer;transition:border-color .25s,background .25s,transform .3s var(--ease-spring)}
.sound-toggle:hover{border-color:#b9d68e;background:rgba(29,46,35,.78);transform:translateY(-1px)}
.sound-toggle:active{transform:scale(.96)}
.sound-toggle.muted{opacity:.65;border-color:rgba(255,255,255,.16)}
.sound-bars{display:inline-flex;align-items:flex-end;gap:2px;height:11px;width:12px}
.sound-bars span{flex:1;background:#b9d68e;border-radius:1px;transition:height .25s var(--ease-out),background .25s}
.sound-bars span:nth-child(1){height:5px}
.sound-bars span:nth-child(2){height:10px}
.sound-bars span:nth-child(3){height:7px}
.sound-toggle:not(.muted) .sound-bars span:nth-child(1){animation:eqBar 1.1s ease-in-out infinite}
.sound-toggle:not(.muted) .sound-bars span:nth-child(2){animation:eqBar .85s ease-in-out .15s infinite}
.sound-toggle:not(.muted) .sound-bars span:nth-child(3){animation:eqBar 1.05s ease-in-out .3s infinite}
.sound-toggle.muted .sound-bars span{height:3px;background:#9aa697;animation:none}
.menu-toggle{display:none}

.hero{min-height:760px;height:100svh;max-height:1000px;position:relative;color:#fff;overflow:hidden;background:#26382d}
.hero-bg,.hero-shade{position:absolute;inset:0}
.hero-bg{background:url("assets/opening-landscape.jpg") center 52%/cover;filter:blur(4px) saturate(.82);transform:scale(1.08);animation:heroDrift 24s ease-in-out infinite alternate;will-change:transform}
.hero-shade{background:linear-gradient(90deg,rgba(13,27,21,.78),rgba(19,36,27,.42) 58%,rgba(12,25,18,.28)),linear-gradient(0deg,rgba(10,22,15,.56),transparent 42%)}
.hero-inner{position:relative;z-index:2;max-width:1180px;height:100%;margin:auto;padding:145px 7vw 100px 10vw;display:grid;grid-template-columns:minmax(0,1fr);align-items:center}
.hero-copy{max-width:720px}

.eyebrow,.section-kicker,.hero-bottom,.portrait-index,.feature-caption,.photo-meta,.gallery-footnote,.story-content>span,footer p,footer .socials,.copyright{font-family:"DM Mono",monospace;font-size:10px;letter-spacing:.13em}
.eyebrow{display:flex;align-items:center;gap:10px}
.eyebrow i{width:7px;height:7px;border-radius:50%;background:#c1dc99;box-shadow:0 0 14px #c1dc99;animation:pulseDot 2.6s ease-in-out infinite}

.hero h1{font-size:clamp(88px,13vw,170px);line-height:.82;letter-spacing:-.09em;margin:34px 0 27px;font-weight:600}
.hero h1 em,.intro h2 em,.gallery-heading h2 em,.story-content h2 em,.detail-copy h2 em,.interests-head h2 em,.play-head h2 em,.closing h2 em{font-family:"Playfair Display",serif;font-weight:500}
.hero-intro{max-width:490px;line-height:1.8;font-size:15px;color:#e2e9df}
.hero-actions{display:flex;align-items:center;gap:25px;margin-top:34px;flex-wrap:wrap}

.pill{display:inline-flex;align-items:center;gap:24px;padding:15px 22px;border-radius:50px;font-size:11px;letter-spacing:.03em;transition:transform .38s var(--ease-spring),background .25s var(--ease-out),box-shadow .35s var(--ease-out);border:0;cursor:pointer}
.pill span{display:inline-block;transition:transform .32s var(--ease-spring)}
.pill:hover{transform:translateY(-4px);box-shadow:0 14px 28px rgba(10,20,14,.28)}
.pill:hover span{transform:translate(3px,-2px)}
.pill:active{transform:translateY(-1px) scale(.98)}
.pill-light{background:#e9eddf;color:#1d2b20}
.pill-light:hover{background:#c9dda9}
.text-link{position:relative;font-size:12px;display:inline-flex;align-items:center;gap:5px;transition:transform .3s var(--ease-spring),opacity .25s}
.text-link:hover{transform:translateX(3px)}
.hero-bottom{position:absolute;z-index:2;bottom:27px;left:5.5vw;right:5.5vw;display:flex;justify-content:space-between;color:#e0e7dcaa;font-size:9px}

.section-pad{padding:125px 9vw}
.section-kicker{color:#71806d}
.section-kicker span{color:#b18b5a;margin-right:12px}

.intro{background:#c4c8b2;color:#263128;position:relative}
.intro .section-kicker{color:#596a56}
.intro-grid{display:grid;grid-template-columns:1fr 1fr;gap:10vw;margin-top:35px}
.intro h2,.gallery-heading h2,.detail-copy h2,.interests-head h2,.play-head h2{font-size:clamp(48px,6.3vw,88px);line-height:.98;letter-spacing:-.07em;font-weight:500;margin:0}
.intro h2 em,.gallery-heading h2 em,.detail-copy h2 em,.interests-head h2 em,.play-head h2 em{color:#708d5c}
.intro-text{max-width:440px;padding-top:10px}
.intro-text p,.detail-copy p,.interests-head p,.play-head p{font-size:15px;line-height:1.9;color:#465449}
.about-portrait{display:flex;align-items:center;gap:18px;margin:0 0 27px;padding-bottom:24px;border-bottom:1px solid #87917c;max-width:370px;transition:transform .4s var(--ease-out)}
.about-portrait:hover{transform:translateX(4px)}
.about-portrait img{width:82px;height:96px;object-fit:cover;object-position:center 30%;border-radius:42px 42px 8px 8px;filter:saturate(.82);box-shadow:0 10px 24px #27382b33;transition:transform .5s var(--ease-out),filter .4s}
.about-portrait:hover img{transform:scale(1.04);filter:saturate(1)}
.about-portrait span{display:flex;flex-direction:column;gap:8px}
.about-portrait b{font:9px "DM Mono",monospace;letter-spacing:.12em;color:#69745f}
.about-portrait small{font:italic 17px "Playfair Display",serif;color:#354438}
.under-link{display:inline-block;margin-top:20px;font-size:12px;border-bottom:1px solid #839278;padding-bottom:8px;transition:border-color .25s,transform .3s var(--ease-spring)}
.under-link:hover{border-color:#263128;transform:translateX(3px)}
.under-link span{margin-left:18px;display:inline-block;transition:transform .28s var(--ease-out)}
.under-link:hover span{transform:translate(3px,-3px)}

.photo-feature{background:#29372d;padding:42px 4vw 38px}
.feature-image{height:min(76vw,720px);min-height:460px;position:relative;overflow:hidden;box-shadow:0 24px 70px #101b1640}
.feature-image img,.story-banner>img,.detail-image img,.closing-bg img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .9s var(--ease-out);will-change:transform}
.feature-tea img{object-position:center 55%;transform:scale(1.06)}
.image-wash{position:absolute;inset:0;background:linear-gradient(90deg,#0c201b77,transparent 70%),linear-gradient(0deg,#0c201b55,transparent 55%)}
.feature-label{position:absolute;left:7%;bottom:10%;color:#fff;display:flex;flex-direction:column;gap:18px;transition:transform .55s var(--ease-out)}
.feature-image:hover .feature-label{transform:translateY(-6px)}
.feature-label span{font:10px "DM Mono",monospace;letter-spacing:.14em}
.feature-label b{font:clamp(46px,7vw,92px)/.92 "Playfair Display",serif;font-weight:500}
.feature-caption{display:flex;justify-content:space-between;padding:17px 2px;color:#aab5a1;font-size:9px}

.gallery-section{background:#29352d;color:#e7e4d8;padding-top:115px}
.gallery-section .section-kicker{color:#b5c0a5}
.gallery-section .section-kicker span{color:#c49b68}
.gallery-heading{display:flex;justify-content:space-between;align-items:end;margin-bottom:55px}
.gallery-heading>p{max-width:300px;color:#c0c5b8;font-size:13px;line-height:1.8;margin:0 3vw 5px}
.gallery-heading h2{margin-top:25px}
.mosaic{display:grid;grid-template-columns:1.08fr .92fr 1fr;grid-template-rows:250px 250px 250px;gap:18px}
.photo-card{position:relative;padding:0;border:0;overflow:hidden;background:#485748;cursor:pointer;text-align:left;min-width:0;transition:transform .45s var(--ease-spring),box-shadow .4s var(--ease-out)}
.photo-card img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .85s var(--ease-out),filter .5s var(--ease-out)}
.photo-card:after{content:"";position:absolute;inset:35% 0 0;background:linear-gradient(transparent,#111a13a8);opacity:.8;transition:opacity .35s var(--ease-out)}
.photo-card:hover{transform:translateY(-3px);box-shadow:0 18px 40px rgba(8,14,10,.45)}
.photo-card:hover img{transform:scale(1.08);filter:saturate(1.14)}
.photo-card:hover:after{opacity:1}
.photo-card:active{transform:scale(.985)}
.card-river{grid-column:1;grid-row:1/3}
.card-boat{grid-column:2/4;grid-row:1}
.card-lily{grid-column:2;grid-row:2/4}
.card-leaves{grid-column:3;grid-row:2}
.card-mountain{grid-column:1;grid-row:3}
.card-monkeys{grid-column:3;grid-row:3}
.photo-meta{position:absolute;z-index:2;bottom:16px;left:17px;right:17px;color:#fff;display:flex;gap:12px;align-items:center;font-size:9px;transition:transform .35s var(--ease-out)}
.photo-card:hover .photo-meta{transform:translateY(-2px)}
.photo-meta b{font-weight:400}
.photo-meta i{font-style:normal;margin-left:auto;font-size:17px;transition:transform .32s var(--ease-spring)}
.photo-card:hover .photo-meta i{transform:translate(4px,-4px)}
.gallery-footnote{margin-top:25px;color:#aab5a1;font-size:9px}

.story-banner{height:620px;position:relative;overflow:hidden;color:#fff;border-top:1px solid #68745e;border-bottom:1px solid #68745e}
.story-banner>img{position:absolute;inset:0}
.story-overlay{position:absolute;inset:0;background:linear-gradient(90deg,#102018b8,transparent 95%),linear-gradient(0deg,#10201866,transparent)}
.story-content{position:absolute;left:12%;top:50%;transform:translateY(-50%);max-width:500px}
.story-content>span{font-size:9px}
.story-content h2,.closing h2{font-size:clamp(58px,7.5vw,100px);line-height:.94;letter-spacing:-.07em;font-weight:500;margin:24px 0}
.story-content p{font-size:14px;line-height:1.8;max-width:350px;color:#e3e9df}

.details-strip{display:grid;grid-template-columns:1.05fr .95fr;min-height:620px;background:#b4a58a;color:#282f27}
.detail-image{min-height:560px;overflow:hidden}
.detail-image img{transition:transform 1s var(--ease-out)}
.detail-image:hover img{transform:scale(1.05)}
.detail-copy{padding:100px 10vw 80px 8vw;align-self:center}
.detail-copy .section-kicker{color:#5c6754}
.detail-copy p{color:#4e5549}
.detail-copy h2{margin:32px 0}

.interests{background:#d0c9b5;color:#283128;padding-top:130px;padding-bottom:130px}
.interests .section-kicker{color:#64705b}
.interests-head{display:flex;justify-content:space-between;align-items:end;margin:32px 0 65px}
.interests-head p{max-width:260px;margin-bottom:5px;color:#5e6558}
.interest-list{border-top:1px solid #9e9d89}
.interest-row{display:grid;grid-template-columns:70px 1fr 1.1fr 30px;align-items:center;gap:20px;padding:25px 8px;border-bottom:1px solid #9e9d89;transition:padding .38s var(--ease-out),background .35s var(--ease-out)}
.interest-row:hover{padding-left:22px;background:#bfc4a9}
.interest-row>span{font:10px "DM Mono",monospace;color:#87927f;transition:color .25s}
.interest-row:hover>span{color:#3c4a38}
.interest-row h3{font:clamp(24px,3vw,38px) "Playfair Display",serif;font-weight:500;margin:0;transition:transform .35s var(--ease-out)}
.interest-row:hover h3{transform:translateX(4px)}
.interest-row p{font-size:12px;color:#596456;margin:0}
.interest-row>b{font-weight:400;font-size:20px;transition:transform .32s var(--ease-spring)}
.interest-row:hover>b{transform:translate(3px,-3px)}

/* Arcade Lab: 1-bit saw-blade & hazard-yellow energy framed inside olive/moss */
.play-section{position:relative;background:#1c261f;color:#f3f1ea;border-top:1px solid #38493c;overflow:hidden}
.play-stripe{position:absolute;top:0;left:0;right:0;height:6px;background:repeating-linear-gradient(-45deg,#f4c430 0 10px,#121613 10px 20px);opacity:.92}
.play-section .section-kicker{color:#c5d1b6}
.play-section .section-kicker span{color:#f4c430}
.play-head{display:flex;justify-content:space-between;align-items:end;gap:32px;margin:28px 0 52px}
.play-head h2 em{color:#f4c430;font-style:italic}
.play-head p{max-width:360px;color:#c3cbc0;margin:0 0 6px}

.play-rig{margin:0;perspective:1150px}
.play-deck{position:relative;width:100%;aspect-ratio:16/9;min-height:430px;max-height:76vh;background:#0c0f0d;border:2px solid #f3f1ea;box-shadow:10px 10px 0 #f4c430,0 28px 70px #060a07a8;overflow:hidden;transform-style:preserve-3d;transition:transform .32s var(--ease-out),box-shadow .35s var(--ease-out)}
.play-deck.is-live{box-shadow:0 0 0 1px #f4c430,0 24px 70px #060a07c4}
.play-deck:fullscreen{aspect-ratio:auto;min-height:0;max-height:none;width:100vw;height:100vh;border:0;box-shadow:none;transform:none!important}
.play-deck iframe{width:100%;height:100%;border:0;display:block;background:#fff}

.reg-mark{position:absolute;z-index:4;font-family:"DM Mono",monospace;font-size:12px;line-height:1;color:#f4c430;pointer-events:none;opacity:.85;transition:transform .35s var(--ease-out)}
.reg-mark.tl{top:8px;left:10px}
.reg-mark.tr{top:8px;right:10px}
.reg-mark.bl{bottom:8px;left:10px}
.reg-mark.br{bottom:8px;right:10px}
.play-deck:hover .reg-mark.tl{transform:translate(-2px,-2px)}
.play-deck:hover .reg-mark.tr{transform:translate(2px,-2px)}
.play-deck:hover .reg-mark.bl{transform:translate(-2px,2px)}
.play-deck:hover .reg-mark.br{transform:translate(2px,2px)}

.play-shutter{position:absolute;inset:0;z-index:5;background:#f4c430;transform:translateY(-101%);pointer-events:none}
.play-deck.booting .play-shutter{animation:shutterSnap .52s var(--ease-snap) forwards}

.play-splash{position:absolute;inset:0;z-index:3;display:grid;place-items:center;text-align:center;background:#0d100e;color:#f5f4ee;transition:opacity .38s var(--ease-out),visibility .38s var(--ease-out)}
.play-splash.hidden{opacity:0;visibility:hidden;pointer-events:none}
.play-splash-grid{position:absolute;inset:0;background-image:linear-gradient(to right,rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,.06) 1px,transparent 1px);background-size:28px 28px;mask-image:radial-gradient(circle at center,#000 32%,transparent 82%)}
.play-splash-inner{position:relative;z-index:2;padding:24px;max-width:460px;display:flex;flex-direction:column;align-items:center}

.blade-emblem{color:#f4c430;margin-bottom:14px;animation:bladeSpin 7s linear infinite;transition:transform .3s var(--ease-out)}
.play-deck:hover .blade-emblem{animation-duration:2.4s}
.splash-kicker{font:10px "DM Mono",monospace;letter-spacing:.16em;color:#d0d5c8;margin-bottom:14px}
.play-splash-inner h3{font:clamp(40px,5.2vw,66px)/.95 "DM Sans",sans-serif;letter-spacing:-.06em;font-weight:600;margin:0 0 26px}
.play-splash-inner h3 em{font-family:"Playfair Display",serif;font-weight:500;color:#f4c430}

.hazard-btn{display:inline-flex;align-items:center;gap:14px;padding:13px 22px;background:#f4c430;color:#0e120f;border:2px solid #f4c430;font-family:"DM Mono",monospace;font-size:11px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;transition:transform .3s var(--ease-spring),background .22s,color .22s,border-color .22s,box-shadow .25s;box-shadow:4px 4px 0 #000}
.hazard-btn:hover{transform:translate(-2px,-2px);background:#fff;border-color:#fff;box-shadow:6px 6px 0 #f4c430}
.hazard-btn:active{transform:translate(1px,1px);box-shadow:2px 2px 0 #000}
.hazard-btn b{font-size:12px;display:inline-block;transition:transform .25s var(--ease-spring)}
.hazard-btn:hover b{transform:translateX(3px)}

.play-hud{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:15px 4px 0;font:10px "DM Mono",monospace;letter-spacing:.12em;color:#b8c2b0;flex-wrap:wrap}
.hud-left{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.hud-dot{width:8px;height:8px;background:#f4c430;display:inline-block;transition:background .25s,box-shadow .25s}
.hud-dot.live{background:#b9d68e;box-shadow:0 0 12px #b9d68e;animation:pulseDot 1.6s ease-in-out infinite}
.hud-sep{opacity:.4}
.hud-right{display:flex;align-items:center;gap:18px}
.hud-btn{background:none;border:0;border-bottom:1px solid #6c7b6e;padding:0 0 4px;font:10px "DM Mono",monospace;letter-spacing:.12em;text-transform:uppercase;color:#f3f1ea;cursor:pointer;transition:color .2s,border-color .2s,transform .25s var(--ease-spring)}
.hud-btn:hover{color:#f4c430;border-color:#f4c430;transform:translateY(-1px)}
.hud-btn:active{transform:scale(.96)}

.closing{height:680px;position:relative;overflow:hidden;color:#fff;display:flex;align-items:center;background:#26362c}
.closing-bg,.closing-overlay{position:absolute;inset:0}
.closing-bg img{filter:saturate(.75);transform:scale(1.04)}
.closing-overlay{background:linear-gradient(90deg,#101e17d9,#101e1766 70%),linear-gradient(0deg,#101e1766,transparent)}
.closing-content{position:relative;margin-left:13%;max-width:570px}
.closing h2{font-size:clamp(68px,9vw,120px);margin:28px 0}
.closing-content>p:not(.eyebrow){font-size:14px;color:#e1e8df;margin-bottom:25px}
.closing-content small{display:block;margin-top:15px;color:#ffffffa0;font-size:10px}

footer{padding:35px 5.5vw;display:flex;align-items:center;justify-content:space-between;gap:20px;background:#1c261f;color:#e5e0d2}
footer p,footer .socials,.copyright{font-size:8px;color:#a6ad9d}
footer .socials{display:flex;gap:20px}
footer .socials a{transition:color .2s,transform .25s var(--ease-out);display:inline-block}
footer .socials a:hover{color:#d7dfc4;transform:translateY(-1px)}

.lightbox{position:fixed;z-index:2000;inset:0;background:#101710ed;backdrop-filter:blur(6px);display:grid;place-items:center;padding:5vh 5vw;opacity:0;visibility:hidden;transition:opacity .32s var(--ease-out),visibility .32s var(--ease-out)}
.lightbox.open{opacity:1;visibility:visible}
.lightbox img{max-width:min(100%,1100px);max-height:88vh;object-fit:contain;box-shadow:0 24px 80px #0009;transform:scale(.96);transition:transform .4s var(--ease-out)}
.lightbox.open img{transform:scale(1)}
.lightbox-close{position:absolute;right:30px;top:20px;border
