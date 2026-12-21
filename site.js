{
const EMAIL = 'mcs.info.be@gmail.com';
const LBL = {name:'Naam',tel:'Telefoon',email:'E-mail',city:'Gemeente',product:'Producten',message:'Bericht'};

const menu = document.getElementById('menu'), nav = document.getElementById('nav');
menu.addEventListener('click',()=>{const o=nav.classList.toggle('open'); menu.setAttribute('aria-expanded',o)});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open'); menu.setAttribute('aria-expanded',false)}});

document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('form');
if(form){
const note = document.getElementById('f-note'), noteText = note.textContent;
form.addEventListener('submit',e=>{
 e.preventDefault();
 const f = new FormData(form);
 const name = (f.get('name')||'').trim(), mail = (f.get('email')||'').trim();
 if(!name || !/^\S+@\S+\.\S+$/.test(mail)){note.textContent='Vul uw naam en een geldig e-mailadres in.'; note.style.color='#b42318'; return}
 note.style.color=''; note.textContent=noteText;
 const val = k => k==='product' ? (f.getAll(k).join(', ')||'Nog niet gekozen') : (f.get(k)||'').toString().trim();
 const body = Object.keys(LBL).map(k=>LBL[k]+': '+val(k)).join('\n');
 location.href = 'mailto:'+EMAIL+'?subject='+encodeURIComponent('Offerteaanvraag – '+name)+'&body='+encodeURIComponent(body);
});
}

const gal = document.querySelectorAll('.gal a');
if(gal.length && window.HTMLDialogElement){
 const lb = document.createElement('dialog'); lb.className='lb';
 lb.innerHTML='<img alt=""><button type="button" aria-label="Sluiten">×</button>';
 document.body.append(lb);
 const im = lb.querySelector('img');
 lb.querySelector('button').addEventListener('click',()=>lb.close());
 lb.addEventListener('click',e=>{if(e.target===lb) lb.close()});
 gal.forEach(a=>a.addEventListener('click',e=>{e.preventDefault(); const i=a.querySelector('img'); im.src=a.href; im.alt=i.alt; lb.showModal()}));
}
}

// diavoorstelling in de hero van de homepagina
{
const box = document.querySelector('.hero .slides');
if(box){
 const imgs = [...box.querySelectorAll('img')];
 const dots = [...document.querySelectorAll('.hero-ctl .dots button')];
 const pp = document.querySelector('.hero-ctl .pp');
 const cap = document.querySelector('.hero-cap');
 const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
 let cur = 0, timer = null, playing = !reduce;
 const load = img => { if(img.dataset.src){ img.srcset = img.dataset.srcset; img.src = img.dataset.src; delete img.dataset.src } };
 const show = n => {
  n = (n + imgs.length) % imgs.length; if(n === cur) return;
  load(imgs[n]);
  imgs[cur].classList.remove('on'); dots[cur].setAttribute('aria-current','false');
  cur = n;
  imgs[cur].classList.add('on'); dots[cur].setAttribute('aria-current','true');
  cap.textContent = imgs[cur].dataset.cap; cap.href = imgs[cur].dataset.href;
 };
 const start = () => { clearInterval(timer); if(playing) timer = setInterval(() => show(cur + 1), 6000) };
 const setPlaying = p => {
  playing = p; pp.classList.toggle('paused', !p);
  pp.setAttribute('aria-label', p ? 'Diavoorstelling pauzeren' : 'Diavoorstelling afspelen');
  start();
 };
 dots.forEach((d,i) => d.addEventListener('click', () => { show(i); start() }));
 pp.addEventListener('click', () => setPlaying(!playing));
 document.addEventListener('visibilitychange', () => document.hidden ? clearInterval(timer) : start());
 addEventListener('load', () => imgs.forEach(load));
 setPlaying(playing);
}
}

// inhoudstafel op de productpagina's: de sectie die nu in beeld is, wordt aangeduid
{
const toc = document.querySelector('.toc');
if(toc){
 const bar = toc.querySelector('.toc-s'), links = [...toc.querySelectorAll('ol a')];
 const secs = links.map(a => document.getElementById(a.hash.slice(1)));
 const wide = matchMedia('(min-width:1200px)');
 const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
 let cur = -1, ticking = false;
 const update = () => {
  ticking = false;
  const line = Math.min(innerHeight * .35, 300);
  let n = -1;
  secs.forEach((s,i) => { if(s.getBoundingClientRect().top <= line) n = i });
  if(n === cur) return;
  if(cur >= 0) links[cur].removeAttribute('aria-current');
  cur = n;
  if(n < 0) return;
  links[n].setAttribute('aria-current','location');
  // op smallere schermen: de actieve knop in de balk in beeld schuiven
  if(!wide.matches) bar.scrollTo({left: links[n].offsetLeft - 24, behavior: reduce ? 'auto' : 'smooth'});
 };
 addEventListener('scroll', () => { if(!ticking){ ticking = true; requestAnimationFrame(update) } }, {passive:true});
 addEventListener('resize', () => { if(cur >= 0) links[cur].removeAttribute('aria-current'); cur = -1; update() });
 update();
}
}

// WhatsApp-knop rechtsonder pas tonen als de bovenste foto uit beeld is
{
const wa = document.querySelector('.wa-float'), top = document.querySelector('.hero, .phero');
if(wa && top && 'IntersectionObserver' in window){
 new IntersectionObserver(([e]) => wa.classList.toggle('away', e.isIntersecting)).observe(top);
}
}
