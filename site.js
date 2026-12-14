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
