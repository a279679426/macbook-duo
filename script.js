document.documentElement.classList.add('js');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const localNav = document.querySelector('.local-nav');
const heroVisual = document.querySelector('.hero-visual');
let scrollQueued = false;
function updateScroll() {
  const y = window.scrollY;
  localNav.classList.toggle('visible', y > 160);
  localNav.inert = y <= 160;
  if (!reducedMotion.matches) heroVisual.style.transform = `translateY(${Math.min(y * .06, 38)}px) scale(${1 + Math.min(y / 13000, .035)})`;
  scrollQueued = false;
}
window.addEventListener('scroll', () => { if (!scrollQueued) { requestAnimationFrame(updateScroll); scrollQueued = true; } }, {passive:true});
updateScroll();
const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {entry.target.classList.add('in-view'); revealObserver.unobserve(entry.target);}
}), {threshold:.08});
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const explore = document.querySelector('.explore');
const menu = document.querySelector('.explore-menu');
function setMenu(open) {explore.setAttribute('aria-expanded', String(open));menu.classList.toggle('open', open);menu.inert = !open;}
explore.addEventListener('click', () => setMenu(explore.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', e => {if(e.target.closest('a'))setMenu(false);});
document.addEventListener('click', e => {if(!localNav.contains(e.target))setMenu(false);});
document.addEventListener('keydown', e => {if(e.key === 'Escape'){setMenu(false);mobileButton.setAttribute('aria-expanded','false');mobileLinks.classList.remove('open');}});
const mobileButton = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelector('.global-links');
mobileButton.addEventListener('click',()=>{const open=mobileButton.getAttribute('aria-expanded')!=='true';mobileButton.setAttribute('aria-expanded',String(open));mobileLinks.classList.toggle('open',open);});
mobileLinks.addEventListener('click',()=>{mobileButton.setAttribute('aria-expanded','false');mobileLinks.classList.remove('open');});

const carousel = document.querySelector('.carousel');
const cards = [...document.querySelectorAll('.feature-card')];
const dots = [...document.querySelectorAll('[data-slide]')];
const playControl = document.querySelector('.play-control');
let activeSlide = 0, playing = false, timer = null, galleryVisible = false;
function setActive(index) {activeSlide=index;dots.forEach((dot,i)=>{if(i===index)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current');});cards.forEach((card,i)=>card.classList.toggle('active',i===index));}
function goTo(index) {const i=(index+cards.length)%cards.length;carousel.scrollTo({left:cards[i].offsetLeft-carousel.offsetLeft-(carousel.clientWidth-cards[i].offsetWidth)/2,behavior:reducedMotion.matches?'instant':'smooth'});}
function schedule() {clearInterval(timer);timer=null;if(playing&&galleryVisible&&!document.hidden)timer=setInterval(()=>goTo(activeSlide+1),4500);}
function setPlaying(value) {playing=value;playControl.setAttribute('aria-pressed',String(value));playControl.setAttribute('aria-label',value?'暂停重点功能':'播放重点功能');playControl.querySelector('use').setAttribute('href',value?'#icon-pause':'#icon-play');schedule();}
dots.forEach(dot=>dot.addEventListener('click',()=>{goTo(Number(dot.dataset.slide));schedule();}));
playControl.addEventListener('click',()=>setPlaying(!playing));
let galleryQueued=false;
carousel.addEventListener('scroll',()=>{if(galleryQueued)return;galleryQueued=true;requestAnimationFrame(()=>{const center=carousel.getBoundingClientRect().left+carousel.clientWidth/2;let closest=0,distance=Infinity;cards.forEach((card,i)=>{const rect=card.getBoundingClientRect(),d=Math.abs(rect.left+rect.width/2-center);if(d<distance){closest=i;distance=d;}});setActive(closest);galleryQueued=false;});},{passive:true});
carousel.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();goTo(activeSlide+(e.key==='ArrowRight'?1:-1));schedule();}});
carousel.addEventListener('pointerdown',()=>{if(playing)setPlaying(false);});
new IntersectionObserver(entries=>{galleryVisible=entries[0].isIntersecting;schedule();},{threshold:.3}).observe(carousel);
document.addEventListener('visibilitychange',schedule);
window.addEventListener('resize',()=>goTo(activeSlide));
document.querySelector('#watch-film').addEventListener('click',()=>{document.querySelector('#highlights').scrollIntoView({behavior:reducedMotion.matches?'instant':'smooth'});goTo(0);setPlaying(true);});
setActive(0);

const colorLabel=document.querySelector('#color-label');
const designProduct=document.querySelector('#design-product');
document.querySelectorAll('[data-color]').forEach(button=>button.addEventListener('click',()=>{const silver=button.dataset.color==='silver';document.querySelectorAll('[data-color]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));designProduct.classList.toggle('silver',silver);colorLabel.textContent=silver?'银色':'深空黑色';designProduct.alt=`三部${silver?'银色':'深空黑色'} MacBook Duo 并排展示帐篷、完全展开和笔记本形态`;}));
let toastTimer;
document.querySelectorAll('[data-demo]').forEach(button=>button.addEventListener('click',()=>{const toast=document.querySelector('.toast');toast.textContent=button.dataset.demo==='价格'?'MacBook Duo · 敬请期待':`${button.dataset.demo} · 敬请期待`;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600);}));
