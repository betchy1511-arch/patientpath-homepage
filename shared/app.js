(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
// slim header that stays after the opening screen (design 4 already has a fixed menu)
if(!document.body.matches('.d4,.inner')){const h=$('.hd').cloneNode(true);h.classList.add('hd2');h.inert=true;document.body.appendChild(h);const f=()=>{const o=scrollY>innerHeight*.8;h.classList.toggle('on',o);h.inert=!o};addEventListener('scroll',f,{passive:true});f()}
// toast for links that open a page not in this preview
let tt;const say=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3600)};
document.addEventListener('click',e=>{const a=e.target.closest('[data-next]');if(a){e.preventDefault();say('Design preview: this button will open '+a.dataset.next+'.')}});
// menus
const dds=$$('.dd'),shut=()=>dds.forEach(d=>$('button',d).setAttribute('aria-expanded','false'));
dds.forEach(d=>{const b=$('button',d);b.onclick=()=>{const o=b.getAttribute('aria-expanded')==='true';shut();b.setAttribute('aria-expanded',String(!o))};$$('.drop a',d).forEach(a=>a.addEventListener('click',shut))});
document.addEventListener('click',e=>{if(!e.target.closest('.dd'))shut()});
const mm=$('#mm'),mbs=$$('.mb');let mb=mbs[0];const mt=o=>{mm.hidden=!o;mb.setAttribute('aria-expanded',String(o));document.documentElement.style.overflow=o?'hidden':'';o?$('.mx').focus():mb.focus()};
mbs.forEach(b=>b.onclick=()=>{mb=b;mt(true)});$('.mx').onclick=()=>mt(false);$$('#mm nav a').forEach(a=>a.onclick=()=>mt(false));
mm.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=$$('button,a',mm);if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const od=dds.find(d=>$('button',d).getAttribute('aria-expanded')==='true');shut();if(od)$('button',od).focus();if(!mm.hidden)mt(false)}});
// challenge selector
const cs=$$('[data-ch]'),an=$('#ans');let sp='o',cur=0;const pick=i=>{cur=i;const c=CH[i];$('.a-s',an).textContent=c[sp];cs.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.ch===i)));$('.a-c',an).textContent=c.c;$('.a-d',an).textContent=c.d;$('.a-x',an).textContent=c.x;const b=$('.a-b',an);$('span',b).textContent=c.b;if(i===9){b.dataset.next='the optional Practice Growth Assessment';b.href='#'}else{delete b.dataset.next;b.href={Marketing:'marketing.html',RCM:'rcm.html'}[c.n]||'practice-support.html'};const s=$('#c-ch');if(s)s.selectedIndex=i+1};
// phones: the answer opens right under the option that was tapped; wider screens: it stays beside the list
const home=an&&document.createComment('answer');if(an)an.before(home);let slot;const place=()=>{if(!an)return;if(innerWidth>860){if(an.previousSibling!==home)home.after(an);if(slot){slot.remove();slot=null}return}
const b=cs[cur],li=b.closest('li'),it=li||b,box=it.parentElement;if(!slot){slot=document.createElement(li?'li':'div');slot.className='slot'}const cols=getComputedStyle(box).display==='grid'?getComputedStyle(box).gridTemplateColumns.split(' ').length:1,items=cs.map(x=>x.closest('li')||x);items[Math.min(items.length-1,Math.floor(cur/cols)*cols+cols-1)].after(slot);slot.append(an)};
cs.forEach(b=>b.addEventListener('click',()=>{const y=b.getBoundingClientRect().top;pick(+b.dataset.ch);place();if(innerWidth<=860){const d=b.getBoundingClientRect().top-y;if(d)scrollBy({top:d,behavior:'instant'})}}));if(an)pick(0);const s0=$('#c-ch');if(s0)s0.selectedIndex=0;
$$('[data-f]').forEach(b=>b.addEventListener('click',()=>{$$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));cs.forEach(c=>c.classList.toggle('dim',b.dataset.f!=='a'&&CH[+c.dataset.ch].k!==b.dataset.f))}));
$$('[data-s]').forEach(b=>b.addEventListener('click',()=>{sp=b.dataset.s;$$('[data-s]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('.a-s',an).textContent=CH[cur][sp]}));
$$('[data-p]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.p;$$('[data-p]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$$('.ph').forEach(c=>c.hidden=(k==='so'&&c.classList.contains('sd'))||(k==='sd'&&c.classList.contains('so'))||((k==='sm'||k==='sr')&&!c.classList.contains(k)))}));
// keep the answer card one height so the page never jumps when a new answer is picked
if(an){const q=s=>$(s,an),put=(c,k)=>{q('.a-c').textContent=c.c;q('.a-d').textContent=c.d;q('.a-x').textContent=c.x;q('.a-s').textContent=c[k];$('span',q('.a-b')).textContent=c.b};let lw=0;
const fit=()=>{if(innerWidth===lw)return;lw=innerWidth;const a=an.style.alignSelf;an.style.minHeight='';if(innerWidth<=860)return;an.style.alignSelf='start';let m=0;CH.forEach(c=>['o','g'].forEach(k=>{put(c,k);m=Math.max(m,an.offsetHeight)}));put(CH[cur],sp);an.style.alignSelf=a;an.style.minHeight=Math.ceil(m)+'px'};
(document.fonts?document.fonts.ready:Promise.resolve()).then(fit);addEventListener('load',()=>{lw=0;place();fit()});let ft;addEventListener('resize',()=>{clearTimeout(ft);ft=setTimeout(()=>{place();fit()},150)})}
// calculators
const v=i=>Math.max(0,Math.min(+$('#'+i).max||1e12,parseFloat($('#'+i).value)||0)),m=n=>isFinite(n)?'$'+Math.round(n).toLocaleString('en-US'):'n/a',S=(i,t)=>$('#'+i).textContent=t;
const run=()=>{const st=v('inq')*v('i2c')*v('c2s')/1e4;S('o1',m(v('spend')/v('inq')));S('o2',m(v('spend')/st));S('o3',v('spend')?(st*v('val')/v('spend')).toFixed(1)+'x':'n/a');
const top=Math.min(st*(1+v('imp')/100),v('inq'));S('o4',m((top-st)*v('val')));
const p=v('prod'),r=v('rate')/100,g=Math.max(0,p*(v('tgt')/100-r));S('q1',m(p*(1-r)));S('q2',m(g));S('q3',m(g*12));S('q4',m(v('ar')*v('rec')/100));S('q5',m(p*r/30*Math.min(v('cut'),v('days'))));S('q6',String(Math.round(v('den')*10)/10))};
if($('.calc')){run();$$('.ci').forEach(f=>{f.addEventListener('input',run);f.addEventListener('submit',e=>{e.preventDefault();run();const o=$('#'+f.dataset.out);o.focus({preventScroll:true});o.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'})})});
const ts=$$('.tabs button');ts.forEach((t,i)=>{const go=()=>{ts.forEach(x=>{const o=x===t;x.setAttribute('aria-selected',String(o));x.tabIndex=o?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=!o})};t.onclick=go;t.onkeydown=e=>{if(/Arrow(Left|Right)/.test(e.key)){const n=ts[1-i];n.click();n.focus()}}})}
// form: preview only, sends nothing
const cf=$('#cform');if(cf)cf.addEventListener('submit',e=>{e.preventDefault();const bad=$$('[required]',cf).filter(x=>!x.checkValidity()),er=$('.err',cf);$$('[required]',cf).forEach(x=>x.setAttribute('aria-invalid',String(bad.includes(x))));er.hidden=!bad.length;if(bad.length){er.textContent='Please check: '+bad.map(b=>b.id==='c-ok'?'the consent box':$('span',b.closest('label')).textContent.toLowerCase()).join(', ')+'.';bad[0].focus()}else if(document.body.classList.contains('inner'))location.href='thank-you.html';else say('Design preview: the form works, but nothing was sent.')});
// phone bar hides at the form
const st=$('.stick'),ct=$('#contact');if(ct)new IntersectionObserver(x=>st.classList.toggle('off',x[0].isIntersecting),{rootMargin:'0px 0px -25% 0px'}).observe(ct);
$$('.pz').forEach(b=>b.onclick=()=>{const o=document.body.classList.toggle('paused');$$('.pz').forEach(x=>x.textContent=o?'Play Motion':'Pause Motion')});
// headings and cards move in as they are reached
if(!RM&&'IntersectionObserver' in window){const H=$$(document.body.matches('.inner')?'main h1':'main h1,main h2').filter(h=>!h.matches('.lit')&&!h.querySelector('.l'));
H.forEach(h=>{h.setAttribute('aria-label',h.innerText.replace(/\s+/g,' ').trim());let n=0;const w=document.createTreeWalker(h,NodeFilter.SHOW_TEXT),T=[];while(w.nextNode())T.push(w.currentNode);T.forEach(t=>{const L=t.parentElement.closest('.g'),f=document.createDocumentFragment();(t.data.match(/\s+|\S+/g)||[]).forEach(p=>{if(/^\s/.test(p)){f.append(' ');return}const W=L?document.createElement('span'):f;if(L){W.style.cssText='display:inline-block;white-space:nowrap';W.setAttribute('aria-hidden','true');f.append(W)}(L?[...p]:[p]).forEach(c=>{const s=document.createElement('span');s.className='rv';s.setAttribute('aria-hidden','true');s.style.setProperty('--n',n++);s.textContent=c;W.append(s)})});t.replaceWith(f)})});
const C=document.body.matches('.inner')?[]:$$('.bx,.ihb,.sv,.ph,.ts,.nc,.six li,.trail .st,.sp article,.ws article,.wg article,.cl2 li,.gr button,.big li,.js6 li,.ci,.co,.cf,.sbi,.imi>img,.pi,.pic2,.sy>div,.tri img,.ans');C.forEach(c=>{c.classList.add('rise');c.style.setProperty('--n',Math.min(9,[...c.parentElement.children].indexOf(c)))});
const io=new IntersectionObserver(x=>x.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{rootMargin:'0px 0px -7% 0px'});[...H,...C].forEach(e=>io.observe(e));document.documentElement.classList.add('anim')}
// scroll variable
const sv=$$('[data-scroll]');if(sv.length){const f=()=>{sv.forEach(x=>{const r=x.getBoundingClientRect();x.style.setProperty('--p',Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height*(+x.dataset.scroll||0)))).toFixed(3))})};addEventListener('scroll',()=>requestAnimationFrame(f),{passive:true});addEventListener('resize',f);f()}
window.PP={RM,$,$$}})();
