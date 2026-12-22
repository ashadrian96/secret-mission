// Secret Mission: how the characters act. One small puppet engine, no libraries.
// Every element with class "rig" is a puppet. The engine works out a pose with springs 60 times a second and the puppet draws it.
// RIG.act(who,'jump') plays a move once. RIG.mood(who,'worry',ms) sets a feeling. RIG.look(x,y,ms) makes everyone look at a point on the page.
window.RIG=window.RIG||{kinds:{}};
(()=>{
const R=window.RIG,calm=matchMedia('(prefers-reduced-motion:reduce)'),sin=Math.sin,PI=Math.PI,clamp=(v,a,b)=>v<a?a:v>b?b:v,r2=v=>Math.round(v*10)/10,ease=u=>u<0?0:u>1?1:u*u*(3-2*u);
// ---- Feelings: what differs from rest.
R.moods={rest:{},
 happy:{smile:1,brow:.3,pup:1.08},
 joy:{smile:1,open:.5,joy:1,brow:.6,buzz:1,al:[-16,-96],ar:[16,-96]},
 wow:{smile:.25,open:.75,pup:1.3,brow:1,buzz:.5,al:[14,-34],ar:[-14,-34],lean:-2},
 love:{smile:1,pup:1.35,brow:.4,head:7,al:[42,-22],ar:[-42,-22]},
 worry:{smile:-.55,brow:-1,pup:.92,al:[40,-26],ar:[-40,-26],sq:.03,head:-4},
 sad:{smile:-.9,brow:-1,lid:.25,ly:.6,sq:.07,head:-6},
 think:{smile:.1,brow:.45,lx:.55,ly:-.6,head:7,ar:[-70,-36]},
 listen:{smile:.45,brow:.35,head:9,pup:1.1,lean:3,al:[-2,-78]},
 scared:{smile:-.6,open:.2,brow:-1,pup:.62,shake:1,sq:.09,al:[46,-34],ar:[-46,-34]},
 proud:{smile:1,brow:.3,lean:-3,sq:-.05,al:[20,-34],ar:[-20,-34],joy:0},
 sleepy:{smile:.2,lid:.62,sq:.05,head:5}};
// ---- Moves. u goes from 0 to 1. q.dy, q.dsq, q.dx are exact; everything else goes through the springs.
const leap=(q,u,h,k=1)=>{if(u<.2){q.dsq+=.2*k*sin(u/.2*PI/2)}else if(u<.68){const v=(u-.2)/.48;q.dy-=h*4*v*(1-v);q.dsq-=.17*k*Math.abs(1-2*v)-.03;if(v<.12)q.dsq+=.2*k*(1-v/.12)}else{const w=(u-.68)/.32;q.dsq+=.24*k*Math.exp(-5*w)*Math.cos(13*w)}};
const up=(q,o=1)=>{q.al=[-18,-104*o];q.ar=[18,-104*o]};
R.moves={
 jump:[900,(u,q)=>{leap(q,u,62);if(u>.12&&u<.8)up(q);if(u>.2)Object.assign(q,{smile:1,open:.6,brow:.7});q.joy=u>.3&&u<.85?1:q.joy}],
 cheer:[2000,(u,q,s)=>{const k=u*3%1,n=Math.floor(u*3);leap(q,k,n===2?88:44,n===2?1.2:.9);up(q);q.al[0]+=sin(u*40)*9;q.ar[0]-=sin(u*40)*9;Object.assign(q,{smile:1,open:.7,joy:1,brow:.8,buzz:1})}],
 dance:[2200,(u,q)=>{const b=sin(u*PI*8),a=Math.abs(sin(u*PI*8));q.dy-=a*13;q.dsq+=.11*(1-a)-.04;q.lean+=b*13;q.head-=b*9;q.dx+=b*9;q.al=[-10,b>0?-104:-34];q.ar=[10,b>0?-34:-104];Object.assign(q,{smile:1,joy:1,open:.45,buzz:1})}],
 clap:[1500,(u,q)=>{const c=Math.abs(sin(u*PI*6));q.al=[74-c*42,-62];q.ar=[-74+c*42,-62];q.dsq+=.035*(1-c);q.dy-=c*5;Object.assign(q,{smile:1,joy:1,open:.4})}],
 yes:[850,(u,q)=>{leap(q,u,20,.6);q.ly=sin(u*PI*4)*.5;Object.assign(q,{smile:1,brow:.6,pup:1.15});q.ar=[2,-88]}],
 oops:[1300,(u,q)=>{const f=1-ease((u-.55)/.4);q.lx=sin(u*PI*5)*f;q.head=sin(u*PI*5)*9*f;q.brow=-1*f+.4*(1-f);q.smile=-.4*f+.8*(1-f);q.dsq+=.05*f;q.al=[34*f,-40*f];q.ar=[-34*f,-40*f]}],
 wave:[1900,(u,q)=>{const f=ease(u*6)*ease((1-u)*6);q.al=[(-20+sin(u*30)*20)*f,-100*f];q.lean+=4*f;q.head+=7*f;Object.assign(q,{smile:1,brow:.5});if(u<.5)q.open=.35}],
 startle:[1200,(u,q)=>{leap(q,Math.min(1,u*1.5),40,1.1);Object.assign(q,{brow:1,open:.9*(1-u),pup:.65,smile:-.2});q.al=[-26,-70];q.ar=[26,-70];q.buzz=1}],
 giggle:[1300,(u,q)=>{const f=1-ease((u-.7)/.3);q.dy-=Math.abs(sin(u*PI*7))*7*f;q.dsq+=.04*sin(u*PI*14)*f;q.al=[72*f,-66*f];Object.assign(q,{joy:1,smile:1,open:.35*f+.1});q.lean+=4*f}],
 land:[700,(u,q)=>{q.dsq+=.3*Math.exp(-5*u)*Math.cos(14*u);q.dy-=u<.02?0:0}],
 drop:[1100,(u,q)=>{if(u<.42){const v=u/.42;q.dy-=360*(1-v*v);q.dsq-=.16;up(q);q.open=.8;q.brow=1}else{const w=(u-.42)/.58;q.dsq+=.34*Math.exp(-5*w)*Math.cos(14*w);q.smile=1}}],
 stretch:[2400,(u,q)=>{const f=sin(u*PI);q.dsq-=.13*f;up(q,.95*f);q.lid=f>.4?1:q.lid;q.open=.8*f;q.head=6*f}],
 lookround:[2600,(u,q)=>{const a=u<.45?-1:u<.9?1:0;q.lx=a;q.head=a*8;q.lean+=a*3;q.brow=.4}],
 point:[1600,(u,q)=>{const f=ease(u*7)*ease((1-u)*6);q.ar=[52*f,-62*f];q.lean+=5*f;q.lx=.9;q.brow=.6;q.smile=.9}]};
R.moves.hop=R.moves.jump;R.moves.grow=R.moves.cheer;R.moves.wiggle=R.moves.dance;R.moves.spin=R.moves.clap;R.moves.lift=R.moves.yes;
const IDLE=['wave','lookround','stretch','giggle','think'];

const all=document.getElementsByClassName('rig'),state=new WeakMap(),armK={hero:1,zip:.6,dragon:.4},jumpK={hero:1,zip:.8,dragon:.62};
// Spring: s = [value, speed]
// Small steps, so a slow computer with long frames never makes a spring overshoot and explode.
const spring=(s,to,w,z,dt)=>{const n=Math.ceil(dt/.012)||1,h=dt/n;for(let i=0;i<n;i++){s[1]+=(w*w*(to-s[0])-2*z*w*s[1])*h;s[0]+=s[1]*h}if(!(Math.abs(s[0])<1e4)){s[0]=to;s[1]=0}return s[0]};
const SP={sq:[13,.55],lean:[9,.5],head:[10,.5],lx:[17,.75],ly:[17,.75],joy:[22,1],brow:[17,.65],pup:[15,.55],open:[26,.9],smile:[15,.7],lid:[24,1],buzz:[8,1],alx:[13,.55],aly:[13,.55],arx:[13,.55],ary:[13,.55]};
const BASE={sq:0,lean:0,head:0,lx:0,ly:0,joy:0,brow:0,pup:1,open:0,smile:.6,lid:0,buzz:0};
function born(el){const kind=el.dataset.rig,k=R.kinds[kind];if(!k)return null;const seed=Math.random(),b=el.closest('.mascot,.prop,.cast'),now=performance.now(),s={el,k,kind,seed,n:k.make(el),sp:{},mood:el.dataset.mood||'rest',until:0,act:null,blink:now+800+seed*3000,shut:0,glance:now+600+seed*1500,gx:0,gy:0,idle:now+5000+seed*7000,look:null,lag:[0,0],py:0,pl:0,host:b,main:!!b&&b.classList.contains('mascot')&&!b.classList.contains('prop'),prop:!!b&&b.classList.contains('prop'),sh:b&&b.previousElementSibling&&b.previousElementSibling.classList.contains('under')?b.previousElementSibling:null};
 for(const i in SP)s.sp[i]=[BASE[i]||0,0];state.set(el,s);if(el.dataset.act)R.act(el,el.dataset.act);if(b&&b.dataset.act){const w=+b.dataset.wait||0;R.act(el,b.dataset.act);s.act.at+=w}return s}
const get=el=>{const e=typeof el==='string'?document.querySelector(el):el;if(!e)return null;const g=e.classList&&e.classList.contains('rig')?e:e.querySelector&&e.querySelector('.rig');return g?state.get(g)||born(g):null};
R.of=get;
R.act=(who,name)=>{const s=get(who);if(!s||!R.moves[name])return;s.act={m:R.moves[name],at:performance.now()};s.idle=performance.now()+9000+Math.random()*7000};
R.mood=(who,name,ms)=>{const s=get(who);if(!s||!R.moods[name])return;s.mood=name;s.until=ms?performance.now()+ms:0;if(!ms)s.el.dataset.mood=name};
// Everyone (or one character) looks at a place on the page. Positions are read once here, never in the loop.
R.look=(x,y,ms=1600,who)=>{for(const el of who?[get(who)&&get(who).el]:[...all]){if(!el)continue;const s=state.get(el)||born(el);if(!s)continue;const b=el.getBoundingClientRect(),dx=x-b.left-b.width/2,dy=y-b.top-b.height*.4,d=Math.hypot(dx,dy)||1,f=Math.min(1,d/160);s.look=[dx/d*f,dy/d*f,performance.now()+ms]}};
R.lookAt=(el,ms,who)=>{if(!el)return;const b=el.getBoundingClientRect();R.look(b.left+b.width/2,b.top+b.height/2,ms,who)};
R.focus=false; // true while the class is answering: no big idle moves

// ---- Lip sync: listens to the real recording.
let ear=null,wave=null,level=0;
R.ear=ac=>{if(!ear||ear.context!==ac){ear=ac.createAnalyser();ear.fftSize=512;wave=new Float32Array(512)}return ear};
const loud=()=>{if(!ear)return 0;ear.getFloatTimeDomainData(wave);let s=0;for(let i=0;i<512;i+=2)s+=wave[i]*wave[i];return Math.sqrt(s/256)};

// Quiet moments run at 30 pictures a second, action at full speed. A slow computer gets 30 for everything.
// A computer that stays slow gets the light version: no glow, steam or fireflies, and calmer drawing.
let last=0,seen=0,slow=0,busy=false,lite=false;
function frame(now){requestAnimationFrame(frame);if(document.hidden)return;const gap=now-seen;seen=now;slow+=((gap>26&&gap<200?1:0)-slow)*.03;if(slow>.55&&!lite){lite=true;document.body.classList.add('lite')}if(now-last<(lite?45:busy&&slow<.5?0:30))return;busy=false;const dt=Math.min(.05,(now-last)/1000||.016);last=now;
 const v=document.getElementById('view'),on=v&&v.classList.contains('talk'),other=v&&v.classList.contains('other');
 let l=on?loud():0;if(on&&l<.0005&&!(ear&&R.live))l=.045+.05*Math.max(0,sin(now/62)*sin(now/171));level+=(l-level)*(l>level?.55:.25);const mouth=clamp((level-.008)*9,0,1);
 for(let i=0;i<all.length;i++){const el=all[i],s=state.get(el)||born(el);if(!s)continue;step(s,now,dt,on&&(other?s.prop:s.main)?mouth:-1)}}
function step(s,now,dt,talk){const t=now/1000,q={...BASE,al:[0,0],ar:[0,0],shake:0,dy:0,dsq:0,dx:0};
 if(s.until&&now>s.until){s.until=0;s.mood=s.el.dataset.mood||'rest'}
 const m=R.moods[s.mood]||{};for(const i in m)q[i]=Array.isArray(m[i])?m[i].slice():m[i];
 // Always alive: breath, weight, glances, blinks
 const br=sin(t*2.1+s.seed*9);q.dsq+=br*.013;q.lean+=sin(t*.62+s.seed*20)*1.5;q.head+=sin(t*.47+s.seed*31)*1.6;q.al[1]-=br*2.5;q.ar[1]-=br*2.5;
 if(now>s.glance){s.glance=now+900+Math.random()*2600;const c=Math.random();s.gx=c<.4?0:(Math.random()*2-1)*.55;s.gy=c<.4?0:(Math.random()*2-1)*.3}
 if(!m.lx){q.lx+=s.gx;q.ly+=s.gy}
 if(s.look){if(now>s.look[2])s.look=null;else{q.lx=s.look[0];q.ly=s.look[1];q.head+=s.look[0]*5;q.lean+=s.look[0]*2.5}}
 if(now>s.blink){s.shut=now+110;s.blink=now+(Math.random()<.2?260:1700+Math.random()*3200)}
 // Talking: the mouth follows the sound, the body follows the rhythm
 if(talk>=0){q.open=Math.max(talk,.04);q.smile=Math.max(q.smile,.35);q.head+=sin(t*5.2)*3.5*talk+sin(t*1.7)*3;q.dsq-=talk*.035;q.al[1]-=22+sin(t*3.1)*18;q.al[0]-=6;q.ar[1]-=14+sin(t*2.6+2)*16;q.brow+=.25+talk*.3}
 if(s.act||talk>=0||Math.abs(s.lag[1])>60)busy=true;if(s.act){const u=Math.max(0,(now-s.act.at)/s.act.m[0]);if(u>=1)s.act=null;else s.act.m[1](u,q,s)}
 else if(now>s.idle){s.idle=now+8000+Math.random()*9000;if(!R.focus&&talk<0&&s.mood==='rest'){const k=IDLE[Math.floor(Math.random()*IDLE.length)];if(k==='think')R.mood(s.el,'think',2200);else R.act(s.el,k);s.idle=now+9000+Math.random()*9000}}
 if(talk>=0)q.open=Math.max(talk,.04); // a move must not hold the mouth open while the voice speaks
 if(q.shake)q.dx+=sin(t*46)*1.6*q.shake;
 const K=armK[s.kind]||1,J=jumpK[s.kind]||1,o=s.sp,g=(n,to)=>spring(o[n],to,SP[n][0],SP[n][1],dt),still=calm.matches;
 if(still){q.dy=q.dsq=q.dx=q.lean=q.head=0}
 const p={t,seed:s.seed,x:q.dx,y:q.dy*J,sq:clamp(g('sq',q.sq)+q.dsq,-.32,.42),lean:g('lean',q.lean),head:g('head',q.head),lx:g('lx',q.lx),ly:g('ly',q.ly),joy:g('joy',q.joy),brow:g('brow',q.brow),pup:g('pup',q.pup),open:clamp(g('open',q.open),0,1),smile:g('smile',q.smile),lid:clamp(Math.max(g('lid',q.lid),now<s.shut+60?(now<s.shut?1:.5):0),0,1),buzz:g('buzz',q.buzz),al:[g('alx',q.al[0])*K,g('aly',q.al[1])*K],ar:[g('arx',q.ar[0])*K,g('ary',q.ar[1])*K]};
 // Loose parts trail behind the body and swing when it stops
 const vy=(p.y-s.py)/dt,vl=(p.lean-s.pl)/dt;s.py=p.y;s.pl=p.lean;spring(s.lag,clamp(vy*.05+vl*.16,-34,34),15,.28,dt);p.lag=still?0:clamp(s.lag[0],-42,42);p.vy=vy;
 s.k.draw(s.n,p,s.el);
 if(s.sh){const f=1+p.y/260;s.sh.style.transform=`translateX(${r2(p.x)}px) scale(${Math.round(clamp(f+p.sq*.4,.45,1.25)*100)/100})`;s.sh.style.opacity=r2(clamp(f,.35,1))}}
requestAnimationFrame(frame);
addEventListener('pointerdown',e=>R.look(e.clientX,e.clientY,1400),true);

// ---- The four heroes: one bean body, rubber arms, a face that can do anything.
const INK='#2a1a44',set=(n,o)=>{if(!n)return;const c=n._c||(n._c={});for(const k in o){const v=''+o[k];if(c[k]!==v)n.setAttribute(k,c[k]=v)}},line=(c,w,cls)=>`<path class="${cls}k" stroke="${INK}" stroke-width="${w+8}" fill="none" stroke-linecap="round"/><path class="${cls}c" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
const EAR={
 alien:(s,c)=>`<path d="M${34*s} -80Q${50*s}-116 ${60*s}-126" stroke="${INK}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M${34*s} -80Q${50*s}-116 ${60*s}-126" stroke="${c.d}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="${62*s}" cy="-130" r="11" fill="#ffd34d"/>`,
 cat:(s,c)=>`<path d="M${76*s}-40L${70*s}-126L${16*s}-84Z" fill="${c.c}"/><path d="M${64*s}-66L${61*s}-106L${36*s}-84Z" fill="#ffb9b9" stroke="none"/>`,
 bunny:(s,c)=>`<g transform="rotate(${14*s} ${44*s} -116)"><ellipse cx="${44*s}" cy="-116" rx="19" ry="48" fill="${c.c}"/><ellipse cx="${44.5*s}" cy="-116" rx="9" ry="32" fill="#ffb3cd" stroke="none"/></g>`,
 monster:(s,c)=>`<path d="M${60*s}-62Q${84*s}-96 ${70*s}-130Q${52*s}-108 ${26*s}-86Z" fill="#ffd34d"/>`};
const NOSE={alien:'',cat:'<path d="M-9 0H9L0 10Z" fill="#241d4f"/><path d="M-50 12L-84 6M-50 20L-82 24M50 12L84 6M50 20L82 24" stroke="#241d4f" stroke-width="4" stroke-linecap="round"/>',bunny:'<ellipse cy="4" rx="8" ry="6" fill="#ff7fa8"/>',monster:''};
const SPOTS='<g fill="#2683c4" stroke="none"><circle cx="-60" cy="44" r="7"/><circle cx="62" cy="34" r="6"/><circle cx="58" cy="60" r="8"/><circle cy="-76" r="7"/></g>';
const eye=x=>`<g class="r-eye" transform="translate(${x} -26)"><ellipse class="w" rx="25" ry="25" fill="#fff"/><circle class="p" r="13" fill="#241d4f"/><circle class="s" r="4.500" fill="#fff"/><circle class="s2" r="2.200" fill="#fff"/><path class="l" stroke="${INK}" stroke-width="3" d=""/></g><path class="r-arc" transform="translate(${x} -24)" d="M-19 7Q0-22 19 7" fill="none" stroke="#241d4f" stroke-width="8" stroke-linecap="round" display="none"/><path class="r-brow" stroke="#241d4f" stroke-width="6" stroke-linecap="round" fill="none"/>`;
// back = behind everything, shoes / front = clothes. extra is drawn on the body, mitt on the left hand.
R.heroInner=(id,c,w,shade,extra='',mitt='')=>`<g class="rig" data-rig="hero" data-id="${id}"><g class="r-root" stroke="${INK}" stroke-width="4" stroke-linejoin="round"><g class="r-b1"><g class="r-cape">${w.capeB}</g><g>${w.packB}</g>${id==='cat'?`<g class="r-tail">${line(c.d,16,'t')}</g>`:''}<g class="r-e0">${EAR[id](-1,c)}</g><g class="r-e1">${EAR[id](1,c)}</g><g class="r-arms">${line(c.c,22,'a')}${line(c.c,22,'b')}<g class="r-mitt">${mitt}</g></g></g>`
 +`<g class="r-f0"><ellipse cx="-32" cy="128" rx="28" ry="14" fill="${c.d}"/></g><g class="r-f1"><ellipse cx="32" cy="128" rx="28" ry="14" fill="${c.d}"/></g>`
 +`<g class="r-b2"><path class="r-body" d="M-78-20C-78-120 78-120 78-20V60C78 140-78 140-78 60Z" fill="${c.c}"/><g stroke="none"><ellipse cy="72" rx="46" ry="42" fill="${c.b}"/>${shade}${id==='monster'?SPOTS:''}<g class="r-face"><g class="r-cheek"><circle cx="-56" cy="6" r="9" fill="#ff9d9d"/><circle cx="56" cy="6" r="9" fill="#ff9d9d"/></g>${eye(-30)}${eye(30)}<path class="r-m" fill="#5a1436" stroke="#241d4f" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" d="M-20 12Q0 26 20 12"/><ellipse class="r-tongue" fill="#ff7a8a" rx="0" ry="0"/><path class="r-teeth" fill="#fff" ${id==='bunny'?'stroke="#241d4f" stroke-width="3"':''} d=""/>${NOSE[id]}</g></g></g>`
 +`<g class="r-shoes">${w.shoes}</g><g class="r-b3">${w.packF}${w.capeF}<g class="r-glass">${w.glasses}</g>${extra}<g class="r-hat">${w.hat}</g><g class="r-front">${line(c.c,22,'a')}${line(c.c,22,'b')}</g></g><g class="r-pet">${w.pet}</g></g></g>`;
const lidPath=k=>{k=Math.min(k,.96);const r=26,y=-r+2*r*k,x=Math.sqrt(Math.max(0,r*r-y*y));return k<.03?'':`M${r2(-x)} ${r2(y)}A${r} ${r} 0 ${y>0?1:0} 1 ${r2(x)} ${r2(y)}Q0 ${r2(y+6*k)} ${r2(-x)} ${r2(y)}Z`};
const arm=(S,H,side)=>{const mx=(S[0]+H[0])/2,my=(S[1]+H[1])/2,dx=H[0]-S[0],dy=H[1]-S[1],L=Math.hypot(dx,dy)||1,b=Math.sqrt(Math.max(0,78*78-L*L))*(H[0]*side<72?.34:.72)*Math.min(1,L/52)*(H[0]*side<66?clamp((L-34)/40,0,1):1);let nx=-dy/L,ny=dx/L;if(H[0]*side<66?ny<0:nx*side<0){nx=-nx;ny=-ny}return `M${S[0]} ${S[1]}Q${r2(mx+nx*b)} ${r2(my+ny*b)} ${r2(H[0])} ${r2(H[1])}m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0`};
R.kinds.hero={
 make(g){const a=s=>[...g.querySelectorAll(s)],o=s=>g.querySelector(s),id=g.dataset.id,n={id,root:o('.r-root'),bod:[o('.r-b1'),o('.r-b2'),o('.r-b3')],ears:[o('.r-e0'),o('.r-e1')],feet:[o('.r-f0'),o('.r-f1')],shoes:[...o('.r-shoes').children],cape:o('.r-cape'),tail:a('.r-tail path'),back:a('.r-arms>path'),front:a('.r-front path'),mitt:o('.r-mitt'),face:o('.r-face'),glass:o('.r-glass'),hat:o('.r-hat'),pet:o('.r-pet'),cheek:o('.r-cheek'),arcs:a('.r-arc'),brows:a('.r-brow'),m:o('.r-m'),tongue:o('.r-tongue'),teeth:o('.r-teeth'),skin:o('.r-body').getAttribute('fill')};
  n.eyes=a('.r-eye').map(e=>({g:e,w:e.querySelector('.w'),p:e.querySelector('.p'),s:e.querySelector('.s'),s2:e.querySelector('.s2'),l:e.querySelector('.l')}));n.eyes.forEach(e=>set(e.l,{fill:n.skin}));return n},
 draw(n,p){const dt=Math.min(.05,Math.max(0,p.t-(n.t0||p.t)));n.t0=p.t;const sx=1+p.sq,sy=1/sx,r3=v=>Math.round(v*1000)/1000,air=Math.min(1,-p.y/40);
  set(n.root,{transform:`translate(${r2(p.x)} ${r2(p.y)})`});
  const T=`translate(0 130) rotate(${r2(p.lean)}) skewX(${r2(-p.head*.62)}) scale(${r3(sx)} ${r3(sy)}) translate(0 -130)`;n.bod.forEach(b=>set(b,{transform:T}));
  // feet dangle in the air and stay flat on the ground
  [-1,1].forEach((s,i)=>{const f=`rotate(${r2(s*air*22+p.lag*.3*air)})`,x=s*(32+p.sq*16),y=128+air*9;set(n.feet[i],{transform:`translate(${r2(x)} ${r2(y)}) ${f} translate(${-32*s} -128)`});set(n.shoes[i],{transform:`translate(${r2(x)} ${r2(y)}) ${f}`})});
  // ears, tail and cape trail behind
  const tw=sin(p.t*1.3+p.seed*40)>.985?sin(p.t*40)*7:0;
  [-1,1].forEach((s,i)=>set(n.ears[i],{transform:`rotate(${r2(-p.lag*(s<0?-1:1)*(n.id==='monster'?.12:n.id==='cat'?.35:.85)+p.brow*-3*s+(n.id==='bunny'&&p.brow<0?p.brow*-26*s:0)+(i?tw:0)+sin(p.t*1.7+i)*(n.id==='alien'?4:1.5))} ${(n.id==='alien'?34:44)*s} -80)`}));
  if(n.tail.length){const w=sin(n.ph1=(n.ph1||p.seed*9)+dt*(2.2+p.buzz*7))*(14+p.buzz*12),d=`M-66 96Q${r2(-124-w*.2)} ${r2(112-p.lag*.4)} ${r2(-106+w)} ${r2(58+p.lag*1.1)}`;n.tail.forEach(x=>set(x,{d}))}
  set(n.cape,{transform:`translate(0 -4) skewX(${r2(sin(p.t*1.6)*2.5+p.lean*.5)}) scale(${r3(1+Math.abs(p.lag)*.006)} ${r3(clamp(1-p.lag*.012,.55,1.25))}) translate(0 4)`});
  // arms
  const HL=[-98+p.al[0],82+p.al[1]],HR=[98+p.ar[0],82+p.ar[1]],A=arm([-62,42],HL,-1),B=arm([62,42],HR,1),f0=HL[0]>-70,f1=HR[0]<70;
  [n.back,n.front].forEach((q,k)=>q.forEach((x,i)=>{const L=i<2,vis=(L?f0:f1)===!!k;set(x,{d:L?A:B,display:vis?'inline':'none'})}));
  set(n.mitt,{transform:`translate(${r2(HL[0]+108)} ${r2(HL[1]+8)})`});
  // face
  const fx=p.lx*8,fy=p.ly*6-air*2;set(n.face,{transform:`translate(${r2(fx)} ${r2(fy)}) rotate(${r2(p.head*.45)} 0 -10)`});set(n.glass,{transform:`translate(${r2(fx)} ${r2(fy+Math.max(-3,-p.lag*.12))}) rotate(${r2(p.head*.45)} 0 -10)`});
  set(n.hat,{transform:`translate(${r2(fx*.35)} ${r2(-clamp(p.vy*.03,0,26))}) rotate(${r2(p.head*.35+p.lag*.12)} 0 -80)`});
  const happy=p.joy>.5,shut=!happy&&p.lid>.85,big=1+clamp(Math.abs(p.pup-1)*.4,0,.16);
  n.eyes.forEach((e,i)=>{set(e.g,{display:happy||shut?'none':'inline'});if(happy||shut)return;const px=5*0+p.lx*9,py=3+p.ly*8,r=13*p.pup;set(e.w,{ry:r2(25*big),rx:r2(25*(2-big)*.5+12.5)});set(e.p,{cx:r2(px),cy:r2(py),r:r2(r)});set(e.s,{cx:r2(px+4.500*p.pup),cy:r2(py-5*p.pup),r:r2(4.500*p.pup)});set(e.s2,{cx:r2(px-4*p.pup),cy:r2(py+5*p.pup),r:r2(2.200*p.pup)});set(e.l,{d:lidPath(Math.max(p.lid,p.joy*1.6))})});
  n.arcs.forEach((a,i)=>set(a,{display:happy||shut?'inline':'none',transform:`translate(${i?30:-30} ${shut?-22:-24}) scale(1 ${shut?-.55:1})`}));
  n.brows.forEach((b,i)=>{const s=i?1:-1,y=-61-Math.max(0,p.brow)*9,inn=p.brow<0?p.brow*9:0,out=p.brow<0?-p.brow*4:0;set(b,{d:`M${s*42} ${r2(y+4+out)}Q${s*30} ${r2(y-4-Math.max(0,p.brow)*3)} ${s*17} ${r2(y+2+inn)}`,opacity:r2(clamp(.35+Math.abs(p.brow),0,1))})});
  set(n.cheek,{transform:`translate(0 ${r2(-p.joy*4)}) scale(${r3(1+p.joy*.12)})`,opacity:r2(.85+p.joy*.15)});
  // mouth
  const base=n.id==='alien'?.24:n.id==='monster'?.34:0,o=Math.max(p.open,p.smile>.2?base*Math.min(1,p.smile*1.4):0),w=n.id==='monster'?27-p.open*5:19+p.smile*3-p.open*3,y0=(n.id==='cat'||n.id==='bunny'?15:11)-Math.min(0,p.smile)*6,top=p.smile*(o>.1?5:15),bot=Math.max(top,p.smile*13)+o*54,cat=n.id==='cat'&&o<.1&&p.smile>0;
  set(n.m,o<.06?{d:cat?`M${r2(-w)} ${y0-2}Q${r2(-w*.5)} ${r2(y0+12*p.smile)} 0 ${y0-3}Q${r2(w*.5)} ${r2(y0+12*p.smile)} ${r2(w)} ${y0-2}`:`M${r2(-w)} ${r2(y0)}Q0 ${r2(y0+top*1.6)} ${r2(w)} ${r2(y0)}`,fill:'none'}:{d:`M${r2(-w)} ${r2(y0)}Q0 ${r2(y0+top)} ${r2(w)} ${r2(y0)}Q${r2(w*.9)} ${r2(y0+bot*.62)} 0 ${r2(y0+bot*.66)}Q${r2(-w*.9)} ${r2(y0+bot*.62)} ${r2(-w)} ${r2(y0)}Z`,fill:'#5a1436'});
  const gap=(bot*.66-top*.5),ty=Math.min(9,gap*.32);set(n.tongue,o>.22?{cy:r2(y0+bot*.66-ty-2),rx:r2(w*.5),ry:r2(ty)}:{rx:0,ry:0});
  if(n.id==='bunny')set(n.teeth,{d:`M-8 ${r2(y0+top*(o<.06?.8:.5))}V${r2(y0+top*.5+12)}H8V${r2(y0+top*(o<.06?.8:.5))}M0 ${r2(y0+top*.5+1)}V${r2(y0+top*.5+12)}`,display:p.smile>-.1?'inline':'none'});
  if(n.id==='monster')set(n.teeth,{d:o>.12?`M-20 ${r2(y0+2)}L-14 ${r2(y0+13)}L-8 ${r2(y0+2+top*.4)}ZM20 ${r2(y0+2)}L14 ${r2(y0+13)}L8 ${r2(y0+2+top*.4)}Z`:''});
  // the little pet hops along in its own time
  set(n.pet,{transform:`translate(0 ${r2(-Math.abs(sin(n.ph2=(n.ph2||p.seed*9)+dt*(2+p.buzz*5)))*(2+p.buzz*16)-p.y*.55)}) rotate(${r2(sin(p.t*3)*4)} 112 138)`})}};
})();

// ---- Episode 6 and the endings: dinner manners, hanging on, and peeking.
Object.assign(RIG.moves,(()=>{const sin=Math.sin,PI=Math.PI,k=u=>u<0?0:u>1?1:u*u*(3-2*u);return {
 // Reach down to the plate, open wide, bite, then chew with happy closed eyes.
 eat:[2700,(u,q)=>{const down=k(u/.14)*(1-k((u-.2)/.12)),up=k((u-.2)/.13)*(1-k((u-.5)/.14)),chew=k((u-.42)/.06)*(1-k((u-.9)/.1));q.al=[46*down+76*up,-4*down-12*up];q.lean+=5*down-2*up;q.head+=6*down;q.ly=.9*down+.3*up;q.lx=-.35*down;q.open=.95*up*(1-k((u-.38)/.05));q.brow=.7*up;q.joy=chew>.5?1:0;q.smile=1;q.dsq+=chew*.035*sin(u*PI*22);q.head+=chew*4*sin(u*PI*7)}],
 // Laughing hard, holding the tummy.
 laugh:[2200,(u,q)=>{const f=k(u*8)*(1-k((u-.78)/.22)),b=Math.abs(sin(u*PI*9));q.dy-=b*11*f;q.dsq+=(.09*(1-b)-.03)*f;q.al=[62*f,-20*f];q.ar=[-62*f,-20*f];q.lean+=sin(u*PI*4)*6*f;q.head-=6*f;q.joy=1;q.smile=1;q.open=(.45+.3*b)*f+.1}],
 // Lean over to see, ready to run away.
 peek:[1900,(u,q)=>{const f=k(u*4)*(1-k((u-.8)/.2));q.lean+=10*f;q.head+=5*f;q.lx=1;q.brow=.5;q.dsq-=.06*f;q.al=[-8*f,-30*f];q.ar=[-22*f,-34*f]}],
 // Two open arms for someone you missed.
 hug:[1900,(u,q)=>{const f=k(u*5)*(1-k((u-.82)/.18)),b=sin(u*PI*6)*f;q.al=[(-14+b*8)*f,-58*f];q.ar=[(14-b*8)*f,-58*f];q.lean+=b*4;q.dy-=Math.abs(b)*8;q.joy=1;q.smile=1;q.open=.5*f;q.buzz=1}]}})());
