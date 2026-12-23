{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- put the drawings in ----------
$('#cast').innerHTML=LETTERS.map((c,i)=>`<button class="boil" aria-label="${c.n}" style="--w:${c.w+14};--r:${[-5,3,-3,2,-6,5][i]}deg;--y:${[4,-7,6,-3,-8,4][i]}px">${letter(i)}</button>`).join('');
$('#word').innerHTML=pen('Games',{w:6.4,drips:.7,cls:'tagged'});
$('#halo').innerHTML=svg(600,600,spray(rng(21),300,300,270,LIME)+spray(rng(8),130,360,150,PINK));
$('#crew').innerHTML=crowd();$('#critic').innerHTML=portrait('cat');
$('#hundred').innerHTML=hundredArt();$('#stage').innerHTML=stageArt();
$$('[data-pen]').forEach(e=>{e.setAttribute('aria-label',e.getAttribute('aria-label')||e.textContent);e.innerHTML=`<span>${pen(e.dataset.pen)}</span>`});
$$('[data-tag]').forEach(e=>{e.innerHTML=`<span class="sr">${e.textContent}</span>`+pen(e.dataset.tag,{w:5.6,drips:.35,c:e.closest('#draw')?LIME:INK,cls:'tagged'})});

// scraps, buttons and bubbles are cut out by hand to whatever size they end up
const FILL={lime:LIME,pink:PINK,white:'#fff',paper:PAPER};
function skin(b,i){const w=b.offsetWidth,h=b.offsetHeight,r=rng(i+w),big=h>160;if(!w)return;b.querySelector(':scope>.skin')?.remove();
 let p=[[4,6],[w-6,3],[w-3,h-7],[6,h-4]].map(([x,y])=>[x+J(r,3),y+J(r,3)]);
 if(big){const t=[];p.forEach((q,k)=>{const n=p[(k+1)%4],m=Math.round(Math.hypot(n[0]-q[0],n[1]-q[1])/46);for(let z=0;z<m;z++)t.push([q[0]+(n[0]-q[0])*z/m+J(r,3),q[1]+(n[1]-q[1])*z/m+J(r,3)])});p=t}
 const c=FILL[b.dataset.c],sh=`<path d="${poly(p)}" fill="${INK}" transform="translate(${big?8:5} ${big?9:6})"/>`;
 b.insertAdjacentHTML('afterbegin',`<svg class="skin" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${sh+(big||c==='#fff'?`<path d="${poly(p)}" fill="${c}"/>`+edges(r,p,3.2,big?2:5):block(r,p,c,3.4))}</svg>`)}
function paint(){$$('.btn,.skinned').forEach(skin);
 $$('.drips').forEach(e=>e.remove());const W=innerWidth;$('#games').insertAdjacentHTML('afterbegin',drips(W,LIME,4));$('#draw').insertAdjacentHTML('afterbegin',drips(W,PINK,8));$('footer').insertAdjacentHTML('afterbegin',drips(W,INK,15));
 const g=$('.wall');g.innerHTML=bricks(g.clientWidth,g.clientHeight,6)}
paint();document.fonts?.ready.then(paint);
let lastW=innerWidth,rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(innerWidth!==lastW){lastW=innerWidth;paint()}},150)});

// ink boils only where you can see it
$$('#word,h2,.art,#critic').forEach(e=>e.classList.add('boil'));
let bi=0;const seen=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('live',e.isIntersecting)),{rootMargin:'40px'});$$('.boil').forEach(e=>seen.observe(e));
if(!calm)setInterval(()=>{if(!document.hidden)document.body.dataset.b=bi=(bi+1)%3},260);

// ---------- the cast ----------
const says=$('#says'),crew=$('#crew');let busy=false;
const say=(el,t)=>{const s=el.querySelector('.skin');el.textContent=t;if(s)el.prepend(s);skin(el,t.length)};
const pop=k=>{k.classList.remove('hop');void k.getBoundingClientRect();k.classList.add('hop')};
const talk=(k,ms=650)=>{k.classList.add('talking');clearTimeout(k.shh);k.shh=setTimeout(()=>k.classList.remove('talking'),ms)};
// park the bubble over whoever is talking
function over(k){const b=crew.getBoundingClientRect(),q=k.querySelector('.hit').getBoundingClientRect(),w=says.offsetWidth,x=Math.min(Math.max(12,q.left+q.width/2-w*.62),document.documentElement.clientWidth-w-16)-b.left;
 says.style.left=x+'px';says.style.bottom=(b.bottom-q.top+14)+'px'}
$$('.dude.live').forEach((k,i)=>{let n=k.dataset.k==='horse'?1:0;const go=()=>{if(busy)return;const L=CAST[k.dataset.k].says;say(says,L[n++%L.length]);over(k);talk(k,900);pop(k);kazoo(NOTE[i],.22)};
 k.addEventListener('click',go);k.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})});
const settle=()=>over($('.dude.live[data-k=horse]'));settle();document.fonts?.ready.then(settle);addEventListener('resize',()=>setTimeout(settle,200));
// nobody blinks at the same time
const blink=k=>setTimeout(()=>{k.classList.add('blink');setTimeout(()=>k.classList.remove('blink'),140);blink(k)},1500+Math.random()*5200);

// ---------- the kazoo choir ----------
let AC;
function kazoo(hz,dur=.42,when=0){
 try{AC=AC||new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}if(AC.state==='suspended')AC.resume();
 const t=AC.currentTime+.01+when,o=AC.createOscillator(),l=AC.createOscillator(),lg=AC.createGain(),b=AC.createBiquadFilter(),v=AC.createGain();
 o.type='sawtooth';o.frequency.setValueAtTime(hz*.93,t);o.frequency.linearRampToValueAtTime(hz,t+.07);l.frequency.value=6;lg.gain.value=hz*.02;l.connect(lg).connect(o.frequency);
 b.type='bandpass';b.frequency.value=1150;b.Q.value=1.3;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.3,t+.04);v.gain.setValueAtTime(.3,t+dur*.65);v.gain.linearRampToValueAtTime(0,t+dur);
 o.connect(b).connect(v).connect(AC.destination);o.start(t);l.start(t);o.stop(t+dur+.05);l.stop(t+dur+.05)}
const NOTE=[262,294,330,349,392,440,523,587];
const kids=$$('#cast button');
const hop=k=>{k.classList.remove('hop');void k.offsetWidth;k.classList.add('hop')};
kids.forEach((k,i)=>k.addEventListener('click',()=>{hop(k);kazoo(NOTE[i])}));
// Ode to Joy, badly
const TUNE=[[2,2],[2,2],[3,2],[4,2],[4,2],[3,2],[2,2],[1,2],[0,2],[0,2],[1,2],[2,2],[2,3],[1,1],[1,4]];
let singing=false;
$('#sing').addEventListener('click',()=>{if(singing)return;singing=busy=true;const D=$$('.dude.live');say(says,'Ahem.');settle();let t=.5;for(const [n,d] of TUNE){kazoo(NOTE[n],d*.14,t);setTimeout(()=>{talk(D[n],d*120);pop(D[n]);hop(kids[n])},t*1000);t+=d*.15}
 setTimeout(()=>{kids.forEach(hop);D.forEach(k=>{pop(k);talk(k,1200)});[0,2,4,6].forEach(n=>kazoo(NOTE[n],.9));say(says,'THANK YOU.')},t*1000+120);setTimeout(()=>{say(says,'No refunds.');singing=busy=false},t*1000+1600)});

// ---------- draw a guy ----------
const cv=$('#pad'),g=cv.getContext('2d',{willReadFrequently:true}),COL=[INK,'#ff5f88','#c8ef00','#ff8a1f','#2f9bff','#7b4a2c'],CN=['black','pink','lime','orange','blue','brown'];
let col=COL[0],lines=[],cur=null;
$('#pens').innerHTML=COL.map((c,i)=>`<button data-c="${c}" style="--c:${c}" aria-label="${CN[i]} pen" aria-pressed="${!i}"></button>`).join('');
$('#pens').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;col=b.dataset.c;$$('#pens button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
function redraw(){g.clearRect(0,0,cv.width,cv.height);g.lineCap=g.lineJoin='round';for(const l of lines){g.strokeStyle=l.c;g.lineWidth=13;g.beginPath();l.p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(l.p.length===1)g.lineTo(l.p[0][0]+.1,l.p[0][1]);g.stroke()}$('#hint').hidden=!!lines.length}
const spot=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left)*cv.width/b.width,(e.clientY-b.top)*cv.height/b.height]};
cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);cur={c:col,p:[spot(e)]};lines.push(cur);redraw()});
cv.addEventListener('pointermove',e=>{if(!cur)return;for(const q of e.getCoalescedEvents?.()||[e])cur.p.push(spot(q));redraw()});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>cur=null);
$('#undo').addEventListener('click',()=>{lines.pop();redraw()});
$('#wipe').addEventListener('click',()=>{lines=[];redraw()});

// ---------- the guys walking around ----------
const yard=$('#yard'),walkers=[];
function addWalker(html,h,x){const el=document.createElement('div');el.className='walker';
 el.innerHTML=`<div class="top">${html}</div><div class="legs">${legsArt()}</div>`;
 el.style.setProperty('--h',h+'px');yard.append(el);const w={el,x,v:(Math.random()<.5?-1:1)*(28+Math.random()*34),t:Math.random()*9};walkers.push(w);place(w);
 el.addEventListener('pointerdown',()=>{w.v*=-1.0;kazoo(NOTE[Math.floor(Math.random()*8)]);el.classList.remove('hop');void el.offsetWidth;el.classList.add('hop')});return w}
function place(w){w.x=Math.min(Math.max(0,w.x),Math.max(0,yard.clientWidth-w.el.offsetWidth));w.el.style.transform=`translateX(${w.x}px) rotate(${calm?0:Math.sin(w.t*9)*5}deg)`;w.el.classList.toggle('flip',w.v>0)}
let saved=[];try{const s=JSON.parse(localStorage.getItem('kazoid-guys'));if(Array.isArray(s))saved=s.filter(x=>typeof x==='string'&&x.startsWith('data:image/png;base64,')).slice(-8)}catch(e){}
const mine=[];
function free(src,x){const im=new Image();im.alt='a guy you drew';const w=addWalker('',88,x);im.src=src;w.el.querySelector('.top').append(im);mine.push(w);if(mine.length>8){const o=mine.shift();o.el.remove();walkers.splice(walkers.indexOf(o),1)}}
addWalker(portrait('tooth'),92,innerWidth*.12);addWalker(portrait('blob'),96,innerWidth*.7);
saved.forEach((s,i)=>free(s,innerWidth*(.2+i*.09)));
const REVIEWS=['One of us. Look down.','Oh no. He can walk.','Finally. A normal one.',"I'm choosing not to see that.","I've seen worse. Not today."];let ri=0;
$('#go').addEventListener('click',()=>{const out=$('#said'),judge=t=>{const c=$('#critic .dude');talk(c,1100);pop(c);say(out,t)};
 if(!lines.length){judge('That is a blank piece of paper.');return}
 const all=lines.flatMap(l=>l.p),xs=all.map(p=>p[0]),ys=all.map(p=>p[1]),x0=Math.max(0,Math.min(...xs)-10),y0=Math.max(0,Math.min(...ys)-10),x1=Math.min(cv.width,Math.max(...xs)+10),y1=Math.min(cv.height,Math.max(...ys)+10);
 const c=document.createElement('canvas'),z=Math.min(1,220/Math.max(x1-x0,y1-y0));c.width=Math.max(12,(x1-x0)*z);c.height=Math.max(12,(y1-y0)*z);c.getContext('2d').drawImage(cv,x0,y0,x1-x0,y1-y0,0,0,c.width,c.height);
 const src=c.toDataURL('image/png');saved=[...saved,src].slice(-8);try{localStorage.setItem('kazoid-guys',JSON.stringify(saved))}catch(e){}
 free(src,yard.clientWidth/2-40);lines=[];redraw();judge(REVIEWS[ri++%REVIEWS.length]);[0,2,4,5].forEach((n,i)=>kazoo(NOTE[n],.2,i*.11))});
$$('.dude').forEach(blink);if(!calm)[...$$('#cast button'),$('#hundred')].filter(e=>e.querySelector('.shut')).forEach(blink);
let last=0;function tick(t){const d=Math.min(.05,(t-last)/1000);last=t;for(const w of walkers){w.t+=d;w.x+=w.v*d;const max=yard.clientWidth-w.el.offsetWidth;if(w.x<=0)w.v=Math.abs(w.v);if(w.x>=max)w.v=-Math.abs(w.v);place(w)}requestAnimationFrame(tick)}
if(!calm){let on=false;const near=new IntersectionObserver(e=>{if(e[0].isIntersecting&&!on){on=true;requestAnimationFrame(t=>{last=t;tick(t)})}});near.observe(yard)}
}
