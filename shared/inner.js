(()=>{const $$=s=>[...document.querySelectorAll(s)],B=document.body,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pn=document.querySelector('.pn');let hand=false;const pick=i=>pn.querySelectorAll('li').forEach((l,k)=>{l.classList.toggle('on',k===i);l.firstElementChild.setAttribute('aria-pressed',String(k===i))});
if(pn)pn.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{hand=true;pick(i)});
const qo=document.querySelector('.qo');if(qo){const L=[...qo.querySelectorAll('li')],Q=[...qo.querySelectorAll('.qb button')];Q.forEach((b,i)=>b.onclick=()=>{L.forEach((l,k)=>l.classList.toggle('on',k===i));Q.forEach((x,k)=>x.setAttribute('aria-pressed',String(k===i)))})}
const tr=document.querySelector('.tr1'),W=$$('.lit li span');let g=0;
const E=$$('.ib .ih2,.ib .bx,.drv');E.forEach(e=>{e.style.setProperty('--n',Math.min(6,[...e.parentElement.children].indexOf(e)))});
let M=[];const top=e=>{let y=0;for(;e;e=e.offsetParent)y+=e.offsetTop;return y};
const meas=()=>{M=E.map(e=>[e,top(e),e.offsetHeight])};
const trail=t=>{if(!tr)return;const w=tr.clientWidth,h=tr.clientHeight,mk=tr.querySelector('.mk'),li=[...tr.querySelectorAll('li')];if(innerWidth>860){const p=tr.querySelector('.tf'),L=p.getTotalLength(),q=p.getPointAtLength(L*t);p.style.strokeDasharray='1';p.style.strokeDashoffset=1-t;mk.style.transform=`translate(${Math.max(20,Math.min(w-20,q.x/1320*w))}px,${q.y/520*h}px) rotate(${t*540}deg)`;li.forEach((l,i)=>l.classList.toggle('go',t>=(i+.35)/4.1))}else{tr.style.setProperty('--t',t);mk.style.transform=`translate(15.5px,${t*h}px) rotate(${t*540}deg)`;li.forEach(l=>l.classList.toggle('go',t*h>=l.offsetTop-10))}};
if(RM){trail(1);return}
document.documentElement.classList.add('mo');
const f=()=>{g=0;if(B.classList.contains('paused')){E.forEach(e=>{e.style.setProperty('--p',1);e.classList.add('vw')});W.forEach(x=>x.classList.add('go'));trail(1);return}const y=scrollY,H=innerHeight,end=document.documentElement.scrollHeight-H;
for(const[e,t,h]of M){const st=t-H*1.04,fi=Math.min(t-H*.8,end-4),p=Math.max(0,Math.min(1,(y-st)/Math.max(60,fi-st)));e.style.setProperty('--p',(1-(1-p)*(1-p)).toFixed(3));if(p>.4)e.classList.add('vw');
if(e.matches('.tk3,.b-band'))e.style.setProperty('--s',Math.max(0,Math.min(1,(y+H-t)/(H+h))).toFixed(3));
if(e===tr||e===pn||e.classList.contains('lit')||e.classList.contains('hl4')){const a=t-H*.9,b=Math.min(t+h*.5-H*.58,end-4),q=Math.max(0,Math.min(1,(y-a)/Math.max(120,b-a)));if(e===tr)trail(q);else if(e===pn){if(!hand&&innerWidth>860)pick(Math.min(3,Math.floor(q*4)))}else if(e.classList.contains('hl4'))e.style.setProperty('--p',q.toFixed(3));else W.forEach((x,i)=>x.classList.toggle('go',q*W.length*1.02>i))}}};
const go=()=>{if(!g)g=requestAnimationFrame(f)};addEventListener('scroll',go,{passive:true});const re=()=>{meas();go()};addEventListener('resize',re);addEventListener('load',re);new ResizeObserver(re).observe(document.querySelector('main'));$$('.pz').forEach(b=>b.addEventListener('click',go));document.fonts&&document.fonts.ready.then(re);re()})();
(()=>{const $$=s=>[...document.querySelectorAll(s)];
const ix=$$('.ix li');ix.forEach(l=>['mouseenter','focusin'].forEach(e=>l.addEventListener(e,()=>ix.forEach(x=>x.classList.toggle('on',x===l)))));
const ob=$$('.or button'),od=document.querySelector('.od');ob.forEach(b=>b.addEventListener('click',()=>{ob.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));od.firstElementChild.textContent=b.textContent;od.lastElementChild.textContent=b.dataset.d}));
})();