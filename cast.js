// The freaks. All original monsters. Drawn with the pen helpers in art.js. Every one of them blinks, talks and has something to say.
const SKY='#4fbcff',ORANGE='#ff8a1f',PURPLE='#a98bff',YELLOW='#ffd52e',CREAM='#fff4e6',FUR='#e6dcdf';
const probe=document.createElementNS('http://www.w3.org/2000/svg','path');document.querySelector('#inkwell').append(probe);
function sample(d,step=13){return d.split(/(?=M)/).filter(Boolean).map(s=>{probe.setAttribute('d',s);const L=probe.getTotalLength(),n=Math.max(2,Math.round(L/step)),p=[];for(let i=0;i<=n;i++){const q=probe.getPointAtLength(L*i/n);p.push([q.x,q.y])}return{p,closed:/Z\s*$/.test(s)}})}
const flow=p=>{let d=`M${f(p[0][0])} ${f(p[0][1])}`;for(let i=1;i<p.length-1;i++)d+=`Q${f(p[i][0])} ${f(p[i][1])} ${f((p[i][0]+p[i+1][0])/2)} ${f((p[i][1]+p[i+1][1])/2)}`;const e=p[p.length-1];return d+`L${f(e[0])} ${f(e[1])}`};
// a line drawn once badly, then gone over again in a hurry
function ink(r,d,w=3.6,c=INK){let a='',b='';for(const {p,closed} of sample(d)){let q=p;if(closed&&p.length>5){const k=Math.floor(r()*(p.length-2));q=[...p.slice(k),...p.slice(1,k+3)]}
  a+=flow(q.map(([x,y])=>[x+J(r,1.1),y+J(r,1.1)]));if(q.length>4){let ox=J(r,3),oy=J(r,3),run=[];q.forEach(([x,y],i)=>{ox+=J(r,1.1)-ox*.12;oy+=J(r,1.1)-oy*.12;run.push([x+ox,y+oy]);if(run.length>4&&r()<.12||i===q.length-1){if(run.length>1)b+=flow(run);run=[]}})}}
 return `<path d="${a}" stroke="${c}" stroke-width="${w}"/><path d="${b}" stroke="${c}" stroke-width="${f(w*.4)}"/>`}
const fill=(r,d,c)=>marker(r,d,bounds(sample(d,20).flatMap(s=>s.p)),c);
const shape=(r,d,c,w)=>fill(r,d,c)+ink(r,d,w);
const oval=(x,y,a,b=a)=>`M${x-a} ${y}C${x-a} ${y-b*1.3} ${x+a} ${y-b*1.35} ${x+a} ${y}C${x+a} ${y+b*1.35} ${x-a} ${y+b*1.3} ${x-a} ${y}Z`;
const flat=(d,c,w=3)=>`<path d="${d}" fill="${c}" stroke-width="${w}"/>`;
// eyes: [x, y, width, height, how shut 0..1, pupil dx, pupil dy, pupil size]
function peepers(r,list,skin,extra=''){let open='',shut='';for(const [x,y,a,b,lid=0,dx=0,dy=0,z=3.4] of list){const id='e'+uid++,ly=y-b*1.1+2.1*b*lid;
  open+=`<clipPath id="${id}"><path d="${oval(x,y,a,b)}"/></clipPath><path d="${oval(x,y,a,b)}" fill="#fff" stroke="none"/><circle cx="${x+dx}" cy="${Math.max(ly+z*.4,y+dy)}" r="${z}" fill="${INK}" stroke="none"/>`+(lid?`<path d="M${x-a-3} ${y-b*1.6}H${x+a+3}V${ly}H${x-a-3}Z" fill="${skin}" stroke="none" clip-path="url(#${id})"/>`+ink(r,`M${x-a-1} ${ly+1}L${x+a+1} ${ly-1}`,3.6):'')+ink(r,oval(x,y,a,b),2.9);
  shut+=ink(r,`M${x-a} ${y+b*.1}Q${x} ${y+b*.95} ${x+a} ${y}`,3.4)}
 return `<g class="open">${open}</g><g class="shut">${shut}</g>${extra}`}
const mouths=(idle,talk)=>`<g class="idle">${idle}</g><g class="talk">${talk}</g>`;
const maw=(d,tongue)=>flat(d,INK)+flat(tongue,'#ff6f93',2.2);
const scruff=(r,x0,y0,x1,y1,n,dx,dy,l=22)=>{let d='';for(let i=0;i<n;i++){const t=i/n+J(r,.03),x=x0+(x1-x0)*t,y=y0+(y1-y0)*t;d+=`M${f(x)} ${f(y)}Q${f(x+dx*l*.5+J(r,5))} ${f(y+dy*l*.5+J(r,5))} ${f(x+dx*l*(.7+r()*.7)+J(r,6))} ${f(y+dy*l*(.7+r()*.7)+J(r,6))}`}return `<path d="${d}" stroke-width="2.6"/>`};

const CAST={
 horse:{w:210,h:330,what:'a long faced freak with three eyes',says:['You made it. Cool.',"Don't ask about the face.",'The third one sees your cards.'],draw(r){return shape(r,'M110 118Q122 210 78 330L206 330Q214 180 156 60Z',ORANGE)
  +scruff(r,146,24,200,190,26,1,.15,30)+shape(r,'M88 42Q52 34 58 -8Q78 20 108 26Z',CREAM)+shape(r,'M122 28Q152 20 156 -14Q174 26 146 46Z',CREAM)+ink(r,'M66 8L78 4M70 22L86 16M150 6L164 6M146 20L162 20',2)
  +shape(r,'M84 40Q112 14 146 36Q170 62 150 100Q132 128 106 142Q94 180 66 200Q38 214 20 198Q6 182 20 158Q48 112 66 72Q72 50 84 40Z',ORANGE,4)
  +peepers(r,[[80,88,13,11,.42,-3,2],[127,84,16,13,.5,-4,3],[106,52,11,13,0,2,-2,3]],ORANGE)
  +`<path d="M24 168L28 180M42 176L44 188" stroke-width="5"/>`
  +mouths(ink(r,'M22 194Q56 200 88 158',3.6)+flat('M34 195L40 212L49 194ZM60 188L69 202L73 179Z','#fff',2.6)+drip(40,212,22,4,LIME),maw('M22 192Q56 190 90 154Q96 204 62 222Q30 230 22 192Z','M44 214Q58 194 78 200Q70 220 48 220Z')+flat('M26 194L40 192L42 206L30 208ZM42 192L56 186L59 201L44 205Z','#fff',2.2))
  +ink(r,'M96 268Q140 312 200 262',5,'#1d1719')+ink(r,'M96 268Q140 312 200 262',2,YELLOW)+shape(r,oval(146,300,13,14),YELLOW,2.8)}},
 pigeon:{w:200,h:230,what:'a bird with an eye in its chest',says:['You gonna finish that?','I know a guy.','My chest is up here.'],draw(r){return shape(r,'M36 230Q18 150 62 118Q56 60 104 44Q152 40 160 90Q164 120 184 150Q202 190 198 230Z',PURPLE,4)
  +shape(r,'M58 126Q110 146 166 116L178 144Q110 172 48 150Z',PINK,3)+ink(r,'M152 176Q180 190 182 230',2.6)
  +mouths(shape(r,'M70 82L12 98Q24 110 72 106Z',ORANGE,3.2)+flat('M26 105L31 118L38 106ZM44 106L50 119L56 106Z','#fff',2.4),shape(r,'M70 78L10 84Q24 96 72 98Z',ORANGE,3.2)+shape(r,'M70 100L20 118Q40 126 76 112Z',ORANGE,3.2))
  +peepers(r,[[84,74,17,18,0,-6,-3,3],[124,70,21,21,0,7,4,3],[112,196,24,20,.3,-6,4,5]],PURPLE)
  +shape(r,'M60 54Q96 4 152 42L156 56Q106 34 62 66Z',LIME,3.6)+shape(r,'M150 42L196 46L194 58L154 56Z',LIME,3.2)}},
 brute:{w:220,h:300,what:'a big blue brute with tusks and a tattoo',says:['Freaks only.','My mom made this one.','I cry at commercials.'],draw(r){return shape(r,'M54 72Q4 62 8 2Q38 36 86 44Z',CREAM,3.6)+shape(r,'M142 46Q192 36 206 -10Q222 52 176 78Z',CREAM,3.6)+ink(r,'M16 26L30 20M28 46L44 36M198 14L212 18M184 32L202 42',2.2)
  +shape(r,'M12 300Q-2 204 32 142Q28 70 74 46Q112 30 152 48Q196 72 188 142Q224 204 208 300Z',SKY,4)
  +peepers(r,[[82,98,14,11,.42,3,2],[140,95,12,13,.2,-3,2]],SKY,ink(r,'M58 80L100 90M166 74L124 86',5.6))+ink(r,'M96 54L126 62M102 48L98 64M112 50L108 68M124 54L120 70',2.6)
  +mouths(ink(r,'M54 146Q110 128 168 144',4)+flat('M68 144L74 110L92 138ZM134 135L150 108L156 142Z','#fff',3.2),maw('M52 138Q110 122 170 136Q170 204 112 208Q54 204 52 138Z','M82 198Q110 176 144 194Q130 208 112 208Q94 208 82 198Z')+flat('M66 186L74 146L92 200ZM136 200L152 144L158 184Z','#fff',3.2))
  +ink(r,'M28 158Q36 200 30 300M190 160Q184 210 190 300',3)+ink(r,'M62 230Q60 210 80 212Q110 236 142 210Q164 212 158 236Q140 280 110 288Q76 272 62 230Z',2.6,'#ff3f70')+pen2('MOM',78,232,.95)}},
 stalks:{w:170,h:250,what:'a pink freak with eyes on stalks',says:["I'm all eyes.",'Behind you. Kidding. No.','Hug?'],draw(r){const limb=(d,w)=>`<path d="${d}" stroke-width="${w+8}"/><path d="${d}" stroke="${PINK}" stroke-width="${w}"/>`;return limb('M34 176Q-14 190 -8 146Q0 120 -18 100M140 180Q186 190 178 146Q168 124 188 104',11)+limb('M52 124Q34 80 28 52M84 112Q90 60 82 30M116 120Q138 84 142 58',10)
  +shape(r,'M22 250Q10 152 38 118Q84 90 130 116Q160 152 148 250Z',PINK,4)+peepers(r,[[27,44,20,21,0,5,5,4],[82,18,22,21,.42,-6,3,4],[143,50,18,19,0,-5,6,3.4]],PINK)
  +mouths(flat('M36 158Q84 174 134 152Q134 206 86 212Q38 208 36 158Z','#fff',3.8)+'<path d="M52 163L55 200M68 166L70 209M86 167L87 212M103 164L103 209M119 159L117 200M39 182Q86 198 131 176" stroke-width="2.3"/>',maw('M34 150Q84 164 136 146Q142 222 86 228Q30 222 34 150Z','M54 210Q80 186 116 204Q102 228 86 228Q66 226 54 210Z')+flat('M44 154L52 174L62 158ZM74 159L82 178L92 159ZM106 155L114 172L124 150Z','#fff',2.4))
  +`<path d="M44 226l3 1M58 236l3 0M120 232l3 -1M134 218l2 2M60 134l3 0M112 132l3 1" stroke-width="5"/>`+drip(112,208,24,5,LIME)}},
 blob:{w:190,h:215,what:'a hairy lime thing with one eye',says:['What.','I can see your screen.','Shaving is a scam.'],draw(r){return shape(r,'M16 215L22 186L10 174L24 158L16 138L32 128L30 104L48 96Q64 48 98 48Q136 48 146 92L164 104L160 124L176 136L168 156L184 172L172 188L180 215Z',LIME,4)
  +scruff(r,40,190,64,206,6,.1,1,14)+scruff(r,134,186,160,200,6,.1,1,14)+peepers(r,[[98,112,38,36,.3,-9,5,8]],LIME)+`<path d="M66 122L76 119M70 132L79 126M130 118L122 116M126 130L118 124" stroke="#ff5a7f" stroke-width="1.8"/>`
  +mouths(ink(r,'M60 170Q98 184 140 164',3.8)+flat('M76 174L80 190L90 177ZM116 174L122 188L129 170Z','#fff',2.6),maw('M58 164Q98 172 142 160Q142 206 100 208Q62 206 58 164Z','M78 198Q98 180 124 194Q112 206 100 206Q86 206 78 198Z')+flat('M74 167L80 184L90 169ZM114 168L120 183L128 164Z','#fff',2.4))
  +shape(r,'M44 88Q46 18 98 16Q146 18 152 84Q98 62 44 88Z',PURPLE,3.8)+shape(r,'M40 94Q98 62 156 88L156 74Q98 46 42 78Z',PURPLE,3.2)+shape(r,oval(98,13,12),'#fff',2.8)}},
 possum:{w:210,h:230,what:'a four eyed trash freak in a hoodie',says:['I scream because I care.','Is that your trash?','I only come out for this.'],draw(r){return shape(r,'M92 150Q44 178 44 230L204 230Q206 164 164 138Z',YELLOW,4)+ink(r,'M104 172Q100 196 104 214M130 170Q132 192 128 212',3)
  +shape(r,oval(98,46,19,22),INK,3)+shape(r,oval(156,48,20,23),INK,3)+shape(r,oval(99,49,9,11),PINK,2)+shape(r,oval(157,51,10,12),PINK,2)
  +shape(r,'M8 130Q56 96 82 72Q120 44 160 70Q186 110 160 146Q112 176 60 158Q28 148 8 130Z',FUR,4)
  +peepers(r,[[84,108,13,14,0,-4,2,3.6],[134,104,14,16,.3,-3,3,3.6],[106,76,9,10,0,3,-1,2.8],[146,76,8,9,0,-2,1,2.6]],FUR)
  +shape(r,oval(9,128,11,9),PINK,3)+ink(r,'M34 128L4 108M36 134L-4 128M40 142L6 154',1.8)
  +mouths(ink(r,'M22 142Q76 166 140 134',3.4)+'<path d="M36 147L39 154L43 149L47 157L52 151L56 159L62 153L67 160L73 154L79 160L85 153L91 159L97 151L104 156L109 147L116 151L120 143" stroke-width="2"/>'+shape(r,'M64 156Q58 196 74 204Q90 204 86 156Z',PINK,2.8)+ink(r,'M75 164L75 190',2),maw('M20 138Q76 152 142 128Q136 190 84 196Q38 190 20 138Z','M58 180Q80 162 108 172Q100 190 82 190Q66 190 58 180Z')+'<path d="M34 143L38 154L44 146L50 158L56 149L63 160L69 150L77 160L84 149L92 158L99 146L107 153L113 142L121 148L126 137" fill="#fff" stroke-width="1.8"/>')
  +scruff(r,112,54,140,54,7,.1,-1,16)}},
 cat:{w:170,h:260,what:'a yellow freak with eyes down its neck',says:['Go on. Impress me.'],draw(r){return shape(r,'M62 108Q72 180 50 260L142 260Q116 180 118 106Z',YELLOW,4)+shape(r,'M48 212Q92 226 130 208L150 260L40 260Z',PINK,3.6)+ink(r,'M46 230Q92 242 138 226',2.6)
  +shape(r,'M28 62L30 10L64 38Q90 30 110 38L142 4L146 64Q154 104 114 116Q82 124 52 114Q22 98 28 62Z',YELLOW,4)+`<path d="M37 26L40 44L52 38M135 20L133 42L122 38M80 34L82 50M92 33L92 52M103 34L101 48" stroke-width="2.8"/>`
  +peepers(r,[[60,70,17,14,.36,-4,3,4],[114,66,15,17,.18,5,3,4],[78,144,11,11,.3,2,2,3],[106,152,9,11,0,-3,1,2.6],[84,182,10,9,0,3,1,2.6]],YELLOW)+flat('M80 84L94 83L87 92Z',PINK,2.6)+ink(r,'M42 90L6 84M42 97L8 104M132 88L168 78M132 95L168 98',2)
  +mouths(ink(r,'M70 102Q80 106 87 94Q96 106 108 98',3.2),maw('M66 98Q88 92 112 95Q114 128 90 130Q68 128 66 98Z','M78 122Q90 110 103 120Q96 128 90 128Q83 128 78 122Z')+flat('M72 97L76 106L81 96ZM98 95L102 104L107 95Z','#fff',2))}},
 worm:{w:150,h:240,what:'a one eyed worm in a necktie',says:['Per my last email.'],draw(r){return shape(r,'M46 70L16 60L42 98L12 104L38 132L10 144L36 162Z',LIME,3)+`<path d="M122 130Q150 126 152 104M124 146Q156 152 166 134M126 186Q152 196 164 182" stroke-width="4"/>`+shape(r,'M36 240Q30 160 42 96Q48 28 92 28Q136 34 126 104Q116 170 134 240Z',PINK,4)+ink(r,'M42 142Q78 154 118 136M36 200Q48 206 56 204M104 204Q118 202 128 196',2.6)
  +peepers(r,[[86,68,27,25,.22,-6,5,6]],PINK)
  +mouths(ink(r,'M56 112Q66 104 76 112T96 112T112 106',3.4),maw('M58 104Q84 98 110 102Q112 136 86 140Q60 138 58 104Z','M70 130Q86 118 100 128Q94 138 86 138Q76 138 70 130Z'))
  +shape(r,'M36 160L78 166L122 156L122 168L80 176L36 170Z','#fff',2.8)+shape(r,'M70 168L90 167L86 180L98 228L82 240L66 230L76 181Z',SKY,3)}},
 tooth:{w:180,h:210,what:'a horned tooth with a gold tooth',says:['I floss.'],draw(r){return shape(r,'M36 34Q6 18 14 -14Q34 6 62 18Z',PINK,3.2)+shape(r,'M124 18Q150 4 154 -16Q172 14 150 34Z',PINK,3.2)+shape(r,'M26 62Q18 10 68 20Q90 32 112 18Q166 12 156 72Q152 110 142 152Q134 204 116 198Q106 162 90 148Q74 162 66 200Q46 204 40 152Q32 104 26 62Z','#fff',4)
  +peepers(r,[[68,66,18,20,0,5,3,3.6],[114,62,15,16,0,5,3,3.6],[92,34,9,9,0,2,1,2.6]],'#fff')
  +mouths(flat('M56 104Q90 114 128 98Q124 134 92 136Q60 134 56 104Z','#fff',3.4)+flat('M80 109L98 109L98 124L82 124Z',YELLOW,2.4)+'<path d="M68 107L69 128M112 105L111 130" stroke-width="2.2"/>',maw('M58 98Q90 92 126 96Q130 142 92 144Q58 142 58 98Z','M72 134Q92 118 112 132Q104 142 92 142Q80 142 72 134Z')+flat('M80 96L98 95L97 108L82 109Z',YELLOW,2.2))}}};
function pen2(t,x,y,s){let o='';[...t].forEach((c,i)=>o+=at(x+i*23*s,y,s,`<path d="${PEN[c]}" stroke-width="3"/>`,i?6:-5));return o}
const dude=(k,x=0,y=0,s=1,flip=false,act='')=>{const c=CAST[k],r=rng([...k].reduce((a,q)=>a*7+q.charCodeAt(0),5)%9973);return `<g transform="translate(${flip?x+c.w*s:x} ${y}) scale(${flip?-s:s} ${s})"><g class="dude ${act}" data-k="${k}"${act?` role="button" tabindex="0" aria-label="${c.what}"`:' aria-hidden="true"'}><rect class="hit" width="${c.w}" height="${c.h}" stroke="none" pointer-events="none"/>${c.draw(r)}</g></g>`};
const portrait=(k,act='')=>{const c=CAST[k];return `<svg viewBox="-14 -18 ${c.w+28} ${c.h+18}" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${dude(k,0,0,1,false,act)}</svg>`};
// the hero crowd, back row first, everybody standing on the ledge at y 560
const CREW=[['brute',470,86,1.6],['horse',208,8,1.68],['possum',566,344,.96,true],['pigeon',-22,262,1.3],['blob',392,314,1.15],['stalks',196,268,1.17]];
const crowd=()=>`<svg viewBox="-24 -22 850 582" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${CREW.map(([k,x,y,s,fl])=>dude(k,x,y,s,fl,'live')).join('')}</svg>`;
