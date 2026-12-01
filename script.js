const progress=document.querySelector('.scroll-progress');
const glow=document.querySelector('.cursor-glow');
const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
function onScroll(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
window.addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';glow.style.opacity='1';},{passive:true});
if(matchMedia('(hover:hover)').matches) document.body.addEventListener('pointerleave',()=>glow.style.opacity='0');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const delay=Number(entry.target.dataset.delay||0);setTimeout(()=>entry.target.classList.add('visible'),delay);observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const lightbox=document.querySelector('.lightbox'),lightboxImg=lightbox.querySelector('img');
document.querySelectorAll('.photo-card').forEach(card=>card.addEventListener('click',()=>{lightboxImg.src=card.dataset.full;lightboxImg.alt=card.querySelector('img').alt;lightbox.classList.add('open');document.body.style.overflow='hidden';}));
function closeLightbox(){lightbox.classList.remove('open');document.body.style.overflow='';}
lightbox.addEventListener('click',e=>{if(e.target===lightbox||e.target.classList.contains('lightbox-close'))closeLightbox();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});
if(matchMedia('(hover:hover) and (min-width:801px)').matches){document.querySelectorAll('[data-parallax]').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;const img=el.querySelector('img');if(img)img.style.transform=`scale(1.07) translate(${x*-9}px,${y*-9}px)`;});el.addEventListener('pointerleave',()=>{const img=el.querySelector('img');if(img)img.style.transform='';});});}

const gameFrame=document.getElementById('game-frame');
const gameStage=document.getElementById('game-stage');
const gameCover=document.getElementById('game-cover');
const gameStart=document.getElementById('game-start');
const gameRestart=document.getElementById('game-restart');
const gameFullscreen=document.getElementById('game-fullscreen');
function launchGame(forceReload){
  if(!gameFrame)return;
  const base=gameFrame.dataset.src||'game/index.html';
  if(forceReload||!gameFrame.getAttribute('src')){
    gameFrame.src=forceReload?`${base}?v=${Date.now()}`:base;
  }
  if(gameCover)gameCover.classList.add('hidden');
  gameFrame.focus();
}
if(gameStart)gameStart.addEventListener('click',()=>launchGame(false));
if(gameRestart)gameRestart.addEventListener('click',()=>launchGame(true));
if(gameFullscreen&&gameStage){
  gameFullscreen.addEventListener('click',()=>{
    launchGame(false);
    const target=gameStage.requestFullscreen?gameStage:gameFrame;
    if(target&&target.requestFullscreen)target.requestFullscreen().catch(()=>{});
  });
}
