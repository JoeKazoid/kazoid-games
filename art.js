// Everything here is drawn to look badly drawn on purpose: scratchy ink that overshoots its corners, marker fill with gaps, lime, brain pink and black.
const INK='#1d1719',LIME='#dcff1f',PINK='#ff7d9e',PAPER='#fff4e6';
function rng(seed){let s=(seed*2654435761)>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return(s%100000)/100000}}
const J=(r,a)=>(r()-.5)*2*a,f=v=>v.toFixed(1);
const svg=(w,h,body,cls='')=>`<svg class="${cls}" viewBox="0 0 ${w} ${h}" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const at=(x,y,s,b,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${b}</g>`;
const poly=p=>'M'+p.map(([x,y])=>f(x)+' '+f(y)).join('L')+'Z';
const curve=p=>{const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],n=p.length,s=m(p[n-1],p[0]);let d=`M${f(s[0])} ${f(s[1])}`;p.forEach((a,i)=>{const q=m(a,p[(i+1)%n]);d+=`Q${f(a[0])} ${f(a[1])} ${f(q[0])} ${f(q[1])}`});return d+'Z'};
let uid=0;
// marker fill: goes on slightly off, and the pen keeps running dry
function marker(r,d,box,c,gap='#fff'){const id='m'+uid++,[x0,y0,x1,y1]=box,h=y1-y0;let s='';for(let x=x0-h;x<x1+20;x+=7+r()*13)if(r()<.75){const a=r()*.7,b=a+.12+r()*.45;s+=`M${f(x+h*a*1.15)} ${f(y1-h*a)}L${f(x+h*b*1.15)} ${f(y1-h*b)}`}
 return `<clipPath id="${id}"><path d="${d}"/></clipPath><g transform="translate(${f(2+r()*3)} ${f(1+r()*3)})"><path d="${d}" fill="${c}" stroke="${c}" stroke-width="2"/><path d="${s}" clip-path="url(#${id})" stroke="${gap}" stroke-width="${f(1.6+r())}" opacity=".62"/></g>`}
const bounds=p=>[Math.min(...p.map(q=>q[0])),Math.min(...p.map(q=>q[1])),Math.max(...p.map(q=>q[0])),Math.max(...p.map(q=>q[1]))];
// ink: every edge is its own two strokes, and they miss the corners
function edges(r,p,w=3.4,over=5,c=INK){let a='',b='';p.forEach((q,i)=>{const n=p[(i+1)%p.length],L=Math.hypot(n[0]-q[0],n[1]-q[1])||1,ux=(n[0]-q[0])/L,uy=(n[1]-q[1])/L,go=(o,j)=>`M${f(q[0]-ux*o*r()+J(r,j))} ${f(q[1]-uy*o*r()+J(r,j))}Q${f((q[0]+n[0])/2+J(r,j*1.8))} ${f((q[1]+n[1])/2+J(r,j*1.8))} ${f(n[0]+ux*o*r()+J(r,j))} ${f(n[1]+uy*o*r()+J(r,j))}`;a+=go(over*.5,1);b+=go(over*2,2.6)});return `<path d="${a}" stroke="${c}" stroke-width="${w}"/><path d="${b}" stroke="${c}" stroke-width="${f(w*.42)}"/>`}
const block=(r,p,c,w)=>marker(r,poly(p),bounds(p),c)+edges(r,p,w);
const ring=(r,x,y,rx,ry,n=11,j=.05)=>Array.from({length:n},(_,i)=>{const a=i*6.283/n+.3,k=1+J(r,j);return[x+Math.cos(a)*rx*k,y+Math.sin(a)*ry*k]});
const round=(r,p,c,w=3.4)=>marker(r,curve(p),bounds(p),c)+`<path d="${curve(p)}" stroke-width="${w}"/><path d="${curve(p.map(([x,y])=>[x+J(r,3),y+J(r,3)]))}" stroke-width="${f(w*.4)}"/>`;
const scrib=(r,x,y,w,h,n=12)=>{let d='';for(let i=0;i<=n;i++)d+=(i?'L':'M')+f(x+w*i/n+J(r,1.5))+' '+f(i%2?y+J(r,1.5):y+h+J(r,1.5));return `<path d="${d}" stroke-width="${f(w/n*1.5)}"/>`};
const spray=(r,x,y,R,c)=>{let s=`<circle cx="${x}" cy="${y}" r="${R*.6}" fill="${c}" stroke="none" opacity=".55" filter="url(#fuzz)"/>`;for(let i=0;i<170;i++){const a=r()*6.283,d=R*(.35+(r()+r()+r())/3*.95);s+=`<circle cx="${f(x+Math.cos(a)*d)}" cy="${f(y+Math.sin(a)*d)}" r="${f(.6+r()*r()*3.4)}" fill="${c}" stroke="none"/>`}return s};
const drip=(x,y,l,w,c)=>{x=+x;y=+y;l=+l;return `<path d="M${x} ${y}L${x} ${y+l}" stroke="${c}" stroke-width="${w}"/><circle cx="${x}" cy="${y+l}" r="${w*.72}" fill="${c}" stroke="none"/>`};

// ---------- lettering ----------
const PEN={A:'M1 26L9 1L17 25M4 17L15 16',B:'M3 1L2 25M2 2Q17 0 14 8Q12 13 3 13Q19 12 17 20Q14 27 2 25',C:'M17 4Q9 -2 4 6Q-1 16 5 23Q11 28 17 21',D:'M3 1L2 25M1 2Q18 2 17 14Q15 26 1 25',E:'M16 1L2 3L3 25L17 24M3 14L13 12',F:'M16 1L2 3L3 26M3 14L13 12',G:'M16 4Q8 -2 3 7Q-1 18 6 24Q14 28 17 19L16 14L10 15',H:'M2 1L3 26M16 0L15 25M3 14L16 12',I:'M9 1L8 26',J:'M6 2L17 1M13 2Q15 22 9 25Q3 27 2 19',K:'M2 2L3 25M16 1L4 14L17 26',L:'M3 1L2 25L16 24',M:'M0 25L3 1L10 16L17 0L18 26',N:'M2 25L3 1L15 25L16 1',O:'M10 2Q0 1 2 16Q3 28 11 25Q21 22 16 7Q14 1 9 2',P:'M3 26L2 2Q18 -1 16 8Q14 15 3 14',R:'M3 26L2 2Q18 -1 16 8Q14 14 3 14L17 26',S:'M16 4Q9 -2 4 4Q1 10 9 13Q18 16 15 22Q10 28 2 22',T:'M0 3L18 1M9 3L8 26',U:'M2 1Q0 25 9 25Q18 25 16 1',V:'M1 1L9 25L17 0',W:'M0 1L4 25L9 9L14 25L19 0',X:'M2 1L16 25M16 1L1 26',Y:'M1 1L9 13L17 0M9 13L8 26',Z:'M2 3L16 1L2 25L17 23','?':'M3 5Q9 -3 15 4Q17 10 8 15L8 18M8 25L8.4 25.4'};
function pen(t,{w=3.2,c=INK,drips=0,cls='pen'}={}){let x=0,s='';const r=rng(t.length*7+3);[...t.toUpperCase()].forEach(ch=>{const d=PEN[ch];if(d){s+=at(f(x),f(J(r,2.4)),f(1+J(r,.09)),`<path d="${d}" stroke-width="${w}"/><path d="${d}" stroke-width="${f(w*.4)}" transform="translate(${f(J(r,2.2))} ${f(J(r,1.8))}) rotate(${f(J(r,4))} 9 13)"/>`,f(J(r,6)));if(r()<drips)s+=drip(f(x+(ch==='O'||ch==='A'?16:3)),24,f(8+r()*16),w*.55,c)}x+=ch===' '?12:ch==='I'?17:23});return `<svg class="${cls}" viewBox="-5 -6 ${x+6} ${drips?56:38}" fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`}

// plain bad eyes for the letters and numbers
function eyes(r,x,y,s,skin,mood='cool'){const one=(cx,a,b,dx)=>{const p=curve(ring(r,cx,0,a,b,9,.04));return `<path d="${p}" fill="#fff"/>`+(mood==='shock'?`<circle cx="${cx+dx}" cy="1" r="3.2" fill="${INK}"/>`:`<path d="M${cx-a*1.1} 0L${cx-a} ${-b*1.15}Q${cx} ${-b*1.4} ${cx+a} ${-b*1.15}L${cx+a*1.1} -2Z" fill="${skin}" stroke="none"/><path d="M${cx-a*1.02} 0L${cx+a*1.02} -2" stroke-width="4"/><circle cx="${cx+dx}" cy="4" r="3.4" fill="${INK}"/>`)};
 return at(x,y,s,`<g class="open">${one(-20,14,15,4)+one(18,17,17,-3)}</g><g class="shut"><path d="M-34 1Q-20 12 -6 1M2 0Q18 14 35 -1" stroke-width="4"/></g>`)}

const LETTERS=[
 {n:'K',w:112,c:LIME,p:[[6,6],[40,0],[38,50],[66,4],[106,10],[68,66],[110,138],[70,142],[39,90],[41,141],[3,137]]},
 {n:'A',w:114,c:PINK,p:[[36,4],[78,0],[112,138],[77,142],[70,113],[43,114],[36,140],[0,136]],hole:[[49,86],[56,48],[65,85]]},
 {n:'Z',w:110,c:LIME,p:[[5,8],[102,0],[106,34],[52,103],[107,98],[104,138],[2,142],[4,108],[57,42],[6,45]]},
 {n:'O',w:120,c:PINK,round:1},
 {n:'I',w:54,c:LIME,p:[[8,5],[48,0],[46,138],[5,142]]},
 {n:'D',w:112,c:PINK,p:[[6,4],[62,0],[104,32],[108,94],[68,137],[4,142]],hole:[[39,42],[58,38],[70,58],[70,86],[57,103],[39,105]]}];
function letter(i){const L=LETTERS[i],r=rng(i+11),p=L.round?ring(r,60,71,58,71,13,.03):L.p,d=L.round?curve(p):poly(p);let back='';for(let k=11;k>0;k-=2)back+=`<path d="${d}" fill="${INK}" stroke-width="3" transform="translate(${k} ${k})"/>`;
 let s=back+(L.round?round(r,p,L.c,4.4):block(r,p,L.c,4.4));
 if(L.hole)s+=`<path d="${poly(L.hole)}" fill="${INK}"/>`+edges(r,L.hole,3);
 if(L.round)s+=eyes(r,60,58,1.02,PINK)+'<path d="M34 104Q60 112 88 98M84 92L92 99" stroke-width="4"/><path d="M44 107L49 120L56 108Z" fill="#fff" stroke-width="3"/>';
 if(i===0||i===2||i===5)s+=drip(i===2?84:i===5?22:88,137,[34,48,26][i>>1],6,L.c);
 return `<svg viewBox="-6 -8 ${L.w+14} 200" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`}

// ---------- poster art ----------
function hundredArt(){const r=rng(5),one=[[8,42],[50,2],[80,0],[78,112],[102,108],[100,150],[6,154],[8,116],[36,113],[38,56],[14,66]];
 const limb='M36 214L30 250L10 253M74 212L82 249L100 248M190 214L182 251L162 252M222 214L228 250L248 252M322 214L314 251L296 250M356 212L364 249L384 247M26 128Q-2 120 -4 84M-4 84L-14 74M-4 84L-3 70M-4 84L8 76M396 130Q426 128 430 88M430 88L420 76M430 88L432 72M430 88L444 80';
 return svg(460,290,at(16,22,1,spray(r,210,120,150,'#ffffff')+`<path d="${limb}" stroke-width="4"/>`+at(0,62,1,block(r,one,LIME,4.4)+eyes(r,60,40,.72,LIME)+'<path d="M44 78L74 74" stroke-width="4"/>')
  +round(r,ring(r,206,134,66,84,13,.03),PAPER,4.4)+eyes(r,206,116,1.12,PAPER)+`<path d="M168 162Q206 172 244 152Q240 192 206 192Q172 192 168 162Z" fill="#fff"/><path d="M182 166L183 187M198 168L198 192M214 166L215 191M230 160L230 183" stroke-width="2.4"/>`
  +round(r,ring(r,338,136,62,80,13,.04),LIME,4.4)+eyes(r,338,114,1.15,LIME,'shock')+`<ellipse cx="338" cy="172" rx="14" ry="21" fill="${INK}"/><path d="M330 184Q338 172 347 184Q338 194 330 184Z" fill="${PINK}" stroke-width="2"/>`+block(r,[[160,82],[140,40],[182,58]],PAPER,3.6)+block(r,[[230,56],[272,34],[254,82]],PAPER,3.6)+`<path d="M314 70L300 44M336 58L338 28M360 68L378 44" stroke-width="4"/><circle cx="299" cy="40" r="7" fill="${PINK}"/><circle cx="338" cy="24" r="7" fill="${PINK}"/><circle cx="380" cy="40" r="7" fill="${PINK}"/>`))}
function stageArt(){const r=rng(9),L=[[6,26],[104,30],[92,120],[52,168],[42,268],[4,270]],R=L.map(([x,y])=>[460-x,y+J(r,4)]),val=[[2,8],[458,4],[456,54],[404,40],[360,60],[308,42],[256,62],[204,42],[152,61],[100,42],[54,60],[4,46]];
 return svg(462,300,`<path d="M4 20L458 18L456 272L6 272Z" fill="${INK}"/><path d="M206 40L96 270L396 270L258 40Z" fill="#fff8c9" stroke="none"/>`+dude('cat',84,78,.78)+dude('worm',182,88,.78)+dude('tooth',274,98,.84)
  +block(r,L,PINK,3.6)+block(r,R,PINK,3.6)+'<path d="M28 34Q34 120 20 262M54 38Q56 110 34 190M80 36Q78 90 58 140M434 36Q426 120 442 262M408 38Q406 110 428 190M382 36Q384 90 404 140" stroke-width="2.4"/>'+block(r,val,LIME,3.6)
  +block(r,[[0,262],[462,258],[460,294],[3,297]],PAPER,3.6)+'<path d="M8 278L456 275M90 262L84 277M196 261L195 277M306 260L311 276M140 277L132 296M268 276L270 295M392 275L402 294" stroke-width="2.2"/>')}

// ---------- the walls ----------
// paint from the section above runs down over this one
function drips(w,c,seed){const r=rng(seed);let d='M-10 -10L-10 16',x=-10;while(x<w+20){const g=18+r()*70,l=r()<.45?30+r()*78:6+r()*10,b=5+r()*6;d+=`L${f(x+g)} ${f(12+r()*6)}Q${f(x+g+3)} ${f(18)} ${f(x+g+4)} ${f(18+l)}A${f(b)} ${f(b)} 0 0 0 ${f(x+g+4+b*2)} ${f(18+l)}Q${f(x+g+5+b*2)} 18 ${f(x+g+10+b*2)} 13`;x+=g+10+b*2}d+=`L${w+20} -10Z`;
 return `<svg class="drips" width="${w}" height="130" viewBox="0 0 ${w} 130" aria-hidden="true"><path d="${d}" fill="${c}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/></svg>`}
function bricks(w,h,seed){const r=rng(seed);let s='';const n=Math.max(4,Math.round(w*h/210000));for(let k=0;k<n;k++){const bx=r()<.5?J(r,60)+30:w-150+J(r,70),by=(k+.4)*h/n;for(let i=0;i<4+r()*3;i++){const row=i%3,x=bx+(i%2)*62+row*26,y=by+row*27;s+=edges(r,[[x,y],[x+56,y+J(r,2)],[x+55,y+23],[x+1,y+22]],2.2,3)}}
 return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke-linecap="round" aria-hidden="true"><g opacity=".5">${s}</g></svg>`}
const legsArt=()=>svg(60,34,'<path d="M20 0L18 24L6 28M42 0L43 24L54 28" stroke-width="5"/>');
