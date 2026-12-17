const slides=[["s09", "WSU logo: cougar mark above the Washington State University wordmark"], ["n04", "Logo evolution: the previous WSU shield logo above the new cougar mark and wordmark"], ["b2", "Stationery set and brochure spreads using the new brand"], ["b3", "Logo suite: cougar mark, horizontal lockup, stacked lockup, and WSU state shape"], ["b5", "Brand collateral: envelopes, cards, packaging, and printed pieces"], ["b4", "Fight song text pattern, core color palette, and the Proxima Nova, Freight Big Pro, and Montserrat type families"], ["s14", "Freight Big Pro compared with Proxima Sera, the word Washington"], ["s15", "Freight Big Pro and Proxima Sera compared at a smaller size"], ["s16", "Letterform comparison of the lowercase a with measurement guides"], ["s17", "Letterform comparison with the difference highlighted in teal"], ["s18", "Letterform comparison with the overlap highlighted in teal"], ["s19", "Proxima Nova and Proxima Sera, the word Washington"], ["s20", "Proxima Nova and Proxima Sera weights and styles"], ["s21", "State of the University invitation designs in the two typefaces"], ["s22", "The WSU Difference layout with statistics and photos"], ["n05", "Brand color palette: core, secondary and accent colors with logo color tiles"], ["s31", "Go Cougs layout with student photos"], ["s32", "Numbered program list layout with colored tags"], ["s33", "Gradient treatments and applications"], ["n06", "Brand pattern family: Washington state shape, diagonal lines, WSU wordmark and cougar patterns"], ["s36", "Pattern tile, variation one"], ["s37", "Pattern tile, variation two"], ["s38", "Pattern tile, variation three"], ["s39", "The WSU Difference brochure layout with Washington state map"]];
(()=>{const img=document.getElementById('deckImg'),cap=document.getElementById('deckCap'),cnt=document.getElementById('deckCount'),prog=document.getElementById('deckProg'),fr=document.getElementById('deckFrame'),sec=document.getElementById('presSec'),strip=document.getElementById('presStrip');let k=0;
const src=n=>'assets/images/slides/'+n+'.jpg',thumb=n=>'assets/images/slides/t/'+n+'.jpg';
slides.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-label','Slide '+(i+1)+': '+s[1]);b.innerHTML='<img src="'+thumb(s[0])+'" alt="" loading="lazy" width="192" height="108"><i>'+(i+1)+'</i>';b.onclick=()=>show(i);strip.appendChild(b)});
function show(i){k=(i+slides.length)%slides.length;img.src=src(slides[k][0]);img.alt=slides[k][1];cap.textContent=slides[k][1];cnt.textContent=(k+1)+' / '+slides.length;prog.style.width=((k+1)/slides.length*100)+'%';sec.textContent=k<6?'Brand overview':'Brand Review & Expansion';
[...strip.children].forEach((b,j)=>{b.classList.toggle('on',j===k);b.setAttribute('aria-selected',j===k)});
const on=strip.children[k];if(on)strip.scrollTo({left:on.offsetLeft-strip.clientWidth/2+on.clientWidth/2,behavior:'smooth'});
new Image().src=src(slides[(k+1)%slides.length][0])}
document.getElementById('deckPrev').onclick=()=>show(k-1);document.getElementById('deckNext').onclick=()=>show(k+1);
fr.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(k-1)}else if(e.key==='ArrowRight'){e.preventDefault();show(k+1)}else if(e.key==='Home'){e.preventDefault();show(0)}else if(e.key==='End'){e.preventDefault();show(slides.length-1)}});
const fs=document.getElementById('presFs');fs.onclick=()=>{try{(document.fullscreenElement?document.exitFullscreen():fr.requestFullscreen())}catch(e){}};if(!fr.requestFullscreen)fs.hidden=true;
show(0)})();
document.querySelectorAll('.car .track').forEach(t=>t.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();t.scrollBy({left:-t.clientWidth,behavior:'smooth'})}else if(e.key==='ArrowRight'){e.preventDefault();t.scrollBy({left:t.clientWidth,behavior:'smooth'})}}));
document.querySelectorAll('.car').forEach(c=>{const t=c.querySelector('.track'),n=t.children.length,k=c.querySelector('.count');
const go=d=>t.scrollBy({left:d*t.clientWidth,behavior:'smooth'});
c.querySelector('.prev').onclick=()=>go(-1);c.querySelector('.next').onclick=()=>go(1);
const dots=c.closest('.ig')?[...c.closest('.ig').querySelectorAll('.dots i')]:[];const upd=()=>{const i=Math.round(t.scrollLeft/t.clientWidth);k.textContent=(i+1)+' / '+n;dots.forEach((d,j)=>d.classList.toggle('on',j===i))};upd();t.addEventListener('scroll',upd,{passive:true})});
document.querySelectorAll('.vids video,.motion-vid video').forEach(v=>{new IntersectionObserver(e=>e.forEach(x=>{if(!x.isIntersecting)v.pause()}),{threshold:.2}).observe(v)});
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

(()=>{const orders={web:['web','brand','ads','social','motion','print','illustration'],product:['web','brand','ads','social','motion','illustration','print'],brand:['brand','ads','web','social','motion','print','illustration'],university:['brand','print','social','ads','web','motion','illustration']};
const main=document.getElementById('main'),nav=document.getElementById('navList'),chips=[...document.querySelectorAll('.chips button')];
function apply(f,push){if(!orders[f])f='web';const about=document.getElementById('about');
orders[f].forEach(id=>main.insertBefore(document.getElementById(id),about));
orders[f].concat('about').forEach(id=>{const li=nav.querySelector('a[href="#'+id+'"]').parentNode;nav.appendChild(li)});
chips.forEach(b=>b.setAttribute('aria-pressed',b.dataset.focus===f));
if(push){try{const u=new URL(location.href);u.searchParams.set('focus',f);history.replaceState(null,'',u)}catch(e){}}}
chips.forEach(b=>b.addEventListener('click',()=>{apply(b.dataset.focus,true);main.scrollIntoView({behavior:'smooth'})}));
let f='web';try{f=new URLSearchParams(location.search).get('focus')||'web'}catch(e){}
apply(f,false)})();

document.querySelectorAll('.viewtoggle').forEach(t=>{const m=t.parentNode,img=m.querySelector('.screen img'),box=m.querySelector('.screen'),url=m.querySelector('.chrome span'),bs=[...t.querySelectorAll('button')];
bs.forEach(b=>b.addEventListener('click',()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));img.src=b.dataset.src;img.alt=b.dataset.alt;url.textContent=b.dataset.url;box.scrollTop=0}))});

(()=>{const t=document.querySelector('.nav-toggle'),l=document.getElementById('navList');
t.addEventListener('click',()=>{const o=l.classList.toggle('open');t.setAttribute('aria-expanded',o);t.textContent=o?'Close':'Menu'});
l.addEventListener('click',e=>{if(e.target.closest('a')){l.classList.remove('open');t.setAttribute('aria-expanded',false);t.textContent='Menu'}})})();
document.querySelectorAll('.wbf').forEach(f=>{const t=f.querySelector('.track'),im=[...t.children],d=f.querySelector('.wdots'),g=f.querySelector('.wgrp'),c=f.querySelector('.wcap');
im.forEach(()=>d.appendChild(document.createElement('i')));
const u=()=>{const i=Math.min(im.length-1,Math.max(0,Math.round(t.scrollLeft/t.clientWidth)));g.textContent=im[i].dataset.grp;c.textContent=im[i].alt;[...d.children].forEach((x,j)=>x.classList.toggle('on',j===i))};u();t.addEventListener('scroll',u,{passive:true})});

document.querySelectorAll('.yt').forEach(b=>b.addEventListener('click',()=>{const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.id+'?autoplay=1&rel=0';f.title=b.dataset.title;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;b.replaceWith(f)}));
