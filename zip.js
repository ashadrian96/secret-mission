// Zip the robot is a puppet too. act.js decides how he feels and moves, this file draws it.
// zipInner(n) is the robot with n of his 5 parts fixed: 1 antenna, 2 eyes, 3 left arm, 4 right arm, 5 feet.
window.RIG=window.RIG||{kinds:{}};
(()=>{
const R=window.RIG;R.kinds=R.kinds||{};R.moves=R.moves||{};
const sin=Math.sin,PI=Math.PI,DEG=180/PI,clamp=(v,a,b)=>v<a?a:v>b?b:v,r2=v=>Math.round(v*100)/100,ease=u=>u<=0?0:u>=1?1:u*u*(3-2*u),hash=i=>{const v=sin(i*127.1)*43758.5453;return v-Math.floor(v)},calm=matchMedia('(prefers-reduced-motion:reduce)');
const set=(n,o)=>{if(!n)return;const c=n._c||(n._c={});for(const k in o){const v=''+o[k];if(c[k]!==v)n.setAttribute(k,c[k]=v)}};
// ---- The cut parts: [x, y, width, height] in the first painting (520 x 635).
const BOX={'arm-l':[56,330,125,112],'fore-l':[41,400,68,101],'hand-l':[11,455,104,106],'arm-r':[340,330,124,112],'fore-r':[411,400,68,101],'hand-r':[404,455,105,106],'leg-l':[138,487,122,141],'leg-r':[259,487,123,140],dome:[212,80,96,49],bulb:[236,10,48,97],head:[88,99,344,224],torso:[144,275,232,254]};
const X=x=>-91.7+x*183.4/520,Y=y=>-112+y*224/635,pic=f=>{const[x,y,w,h]=BOX[f];return `<image href="art/zip-${f}.webp" x="${r2(X(x))}" y="${r2(Y(y))}" width="${r2(w*183.4/520)}" height="${r2(h*224/635)}" preserveAspectRatio="none"/>`};
const LED='#6cf0c8',PINK='#ff9d9d',DARK='#1a2040';
const eye=(x,on)=>`<g class="r-eye" transform="translate(${x} -39)"><g class="o"${on?'':' display="none"'}><ellipse class="e" rx="8.500" ry="10" fill="${LED}"/><circle class="g1" r="0" fill="#fff"/><circle class="g2" r="0" fill="#fff"/><path class="c" fill="${DARK}" d=""/></g><path class="j" d="M-9 4.500Q0-11 9 4.500" fill="none" stroke="${LED}" stroke-width="5" stroke-linecap="round" display="none"/><path class="x" d="M-7-8L7 8M7-8L-7 8" stroke="${PINK}" stroke-width="4.500" stroke-linecap="round"${on?' display="none"':''}/><path class="b" fill="none" stroke="${LED}" stroke-width="3.200" stroke-linecap="round" display="none"/></g>`;
window.zipInner=n=>{n=clamp(Math.round(+n||0),0,5);
 const p=(i,s)=>`<g${i<n?'':' opacity=".22"'}${i===n-1?' class="pop"':''}>${s}</g>`,arm=(s,k)=>`<g class="r-${k}${s}"${k==='f'?' display="none"':''}><g class="fo">${pic('fore-'+s)}<g class="ha">${pic('hand-'+s)}</g></g>${pic('arm-'+s)}</g>`;
 return `<g class="rig" data-rig="zip" data-n="${n}"><g class="r-root"><g class="r-b1">${p(2,arm('l','b'))}${p(3,arm('r','b'))}</g>${p(4,`<g class="r-ll">${pic('leg-l')}</g><g class="r-lr">${pic('leg-r')}</g>`)}`
 +`<g class="r-b2">${pic('torso')}<g class="r-head">${p(0,`<g class="r-ant"><radialGradient id="zip-glow"><stop offset=".3" stop-color="#ffb0a0"/><stop offset="1" stop-color="#ff5a4e" stop-opacity="0"/></radialGradient><circle class="r-glow" cx="0" cy="-100" r="15" fill="url(#zip-glow)" opacity="0"/>${pic('bulb')}</g>${pic('dome')}`)}${pic('head')}`
 +`<g${n===2?' class="pop"':''}><g class="r-face">${eye(-19,n>1)}${eye(19,n>1)}<path class="r-m" d="M-9-22Q0-15 9-22" stroke="${LED}" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"${n>4?'':' display="none"'}/></g></g></g></g>`
 +`<g class="r-b3">${p(2,arm('l','f'))}${p(3,arm('r','f'))}</g></g></g>`};

// The same parts one by one, for when each new part flies onto him in Episode 2.
window.zipPart={ant:pic('bulb')+pic('dome'),left:pic('fore-l')+pic('hand-l')+pic('arm-l'),right:pic('fore-r')+pic('hand-r')+pic('arm-r'),feet:pic('leg-l')+pic('leg-r')};

// ---- Arms: two bones from the shoulder. Worked out for the left arm, the right one is its mirror.
const S=[-38.1,19.2],E=[-62.8,38.6],W=[-67.6,54],H=[-69.8,66.2],L1=Math.hypot(E[0]-S[0],E[1]-S[1]),L2=Math.hypot(H[0]-E[0],H[1]-E[1]),A0=Math.atan2(E[1]-S[1],E[0]-S[0])*DEG,F0=Math.atan2(H[1]-E[1],H[0]-E[0])*DEG,wrap=a=>((a+180)%360+360)%360-180;
function drawArm(n,i,off,works,both,dt){const s=i?1:-1,a=n.arms[i],k=works?1:.3,tx=H[0]-off[0]*s*1.5*k,ty=H[1]+off[1]*(off[1]<0?1.8-both*.55:1)*k,dx=tx-S[0],dy=ty-S[1],d=clamp(Math.hypot(dx,dy),15,(L1+L2)*.965),base=Math.atan2(dy,dx)*DEG;
 // the elbow points out at rest and down when the hand goes up
 const flip=1-2*ease((32-dy)/20)*ease((-43-tx)/10),ua=base+flip*Math.acos(clamp((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1))*DEG,fa=base-flip*Math.acos(clamp((L2*L2+d*d-L1*L1)/(2*L2*d),-1,1))*DEG;
 // the hand drags behind the arm, and turns its palm round on the way up
 const v=a.fa===undefined?0:clamp(wrap(fa-a.fa)/dt,-900,900);a.fa=fa;a.wr+=(clamp(-v*.07,-32,32)-a.wr)*Math.min(1,dt*14);
 let t=clamp(sin(fa/DEG)*5+.5,-1,1);t=t<0?Math.min(-.8,t):Math.max(.8,t);
 const front=tx>-48,g=front?a.f:a.b,m=-s,px=q=>r2(q[0]*m),da=wrap(ua-A0)*m,df=wrap(fa-F0-ua+A0)*m,ax=(F0-90)*m;
 set(a.f.g,{display:front?'inline':'none'});set(a.b.g,{display:front?'none':'inline'});
 set(g.g,{transform:`rotate(${r2(da)} ${px(S)} ${S[1]})`});set(g.fo,{transform:`rotate(${r2(df)} ${px(E)} ${E[1]})`});
 set(g.ha,{transform:`translate(${px(W)} ${W[1]}) rotate(${r2(a.wr*m+ax)}) scale(${r2(t)} 1) rotate(${r2(-ax)}) translate(${r2(-W[0]*m)} ${-W[1]})`})}

R.kinds.zip={
 make(g){const o=(s,r=g)=>r.querySelector(s),part=(k,s)=>{const x=o('.r-'+k+s);return{g:x,fo:x&&o('.fo',x),ha:x&&o('.ha',x)}},n=+g.dataset.n||0;
  return{n,life:n/5,pw:null,t:0,root:o('.r-root'),bod:[o('.r-b1'),o('.r-b2'),o('.r-b3')],legs:[o('.r-ll'),o('.r-lr')],head:o('.r-head'),ant:o('.r-ant'),glow:o('.r-glow'),face:o('.r-face'),m:o('.r-m'),arms:['l','r'].map(s=>({b:part('b',s),f:part('f',s),wr:0})),
   eyes:[...g.querySelectorAll('.r-eye')].map(e=>({g:e,o:o('.o',e),e:o('.e',e),g1:o('.g1',e),g2:o('.g2',e),c:o('.c',e),j:o('.j',e),x:o('.x',e),b:o('.b',e)}))}},
 draw(n,p){const still=calm.matches,dt=clamp(p.t-n.t,.008,.05),u=n.pw,on=u!=null;n.t=p.t;n.pw=null;
  // life: 0 = broken, 1 = full of joy. A power-up starts from nothing and ends at full.
  const to=on?(u<.12?0:ease((u-.32)/.12)):n.n/5;n.life+=(to-n.life)*Math.min(1,dt*(on?16:5));
  const L=n.life,low=1-L,small=R.focus?.45:1,i12=Math.floor(p.t*12),tw=!still&&!on&&sin(p.t*.9+p.seed*40)+sin(p.t*2.3+p.seed*17)>1.25?(hash(i12+p.seed*99)-.5)*2*low*small:0;
  const glad=still||on?0:clamp((L-.7)/.3,0,1)*small*(1-clamp(-p.y/6,0,1)),bob=Math.abs(sin(p.t*2.7+p.seed*6)),y=p.y-glad*bob*2.2,x=p.x+tw*1.6,sq=clamp(p.sq+glad*(.012-bob*.03)+low*.025,-.3,.4),lean=p.lean+low*6+tw*2.5,sx=1+sq,sy=1/sx,r3=v=>Math.round(v*1000)/1000,air=clamp(-p.y/36,0,1);
  set(n.root,{transform:`translate(${r2(x)} ${r2(y)})`});
  const T=`translate(0 108) rotate(${r2(lean)}) scale(${r3(sx)} ${r3(sy)}) translate(0 -108)`;n.bod.forEach(b=>set(b,{transform:T}));
  // feet stay flat on the floor and dangle in the air
  n.legs.forEach((l,i)=>{const s=i?1:-1,hx=19*s;set(l,{transform:`translate(0 108) skewX(${r2(-lean*(1-air*.4))}) scale(${r3(sx)} ${r3(sy)}) translate(0 -108) rotate(${r2(air*(-s*13+p.lag*.35))} ${hx} 68)`})});
  // head on its neck: the neck gets longer when he stretches
  const up=Math.max(0,-sq)*24-Math.max(0,sq)*7-low*2.2,roll=p.head*.95+low*9-lean*.2+p.lag*.1+tw*6+glad*sin(p.t*2.7+p.seed*6)*1.8;
  set(n.head,{transform:`translate(${r2(p.lx*2.4)} ${r2(p.ly*1.6-up)}) translate(0 -4) rotate(${r2(roll)}) scale(${r3(1/Math.sqrt(sx))} ${r3(1/Math.sqrt(sy))}) translate(0 4)`});
  set(n.ant,{transform:`rotate(${r2(clamp(-p.lag*1.05-roll*.3+sin(p.t*2.3+p.seed*9)*2.5+(still?0:sin(p.t*21)*p.buzz*4)+tw*14+low*8,-44,44))} 0 -81.500)`});
  const lit=n.n<1&&!on?0:clamp((.1+p.buzz*.6)*(still?.6:.5+.5*sin(p.t*(3+p.buzz*9)))*(.4+.6*L)*1.5,0,1);set(n.glow,{opacity:r2(lit),r:r2(15+lit*9)});
  const both=ease((Math.min(p.al[0],-p.ar[0])-6)/8);const swing=both*clamp(p.joy,0,1),wide=(v,s)=>[v[0]+(s*(29+clamp((v[0]*s-27)*5,-2,14))-v[0])*swing,v[1]];drawArm(n,0,wide(p.al,1),on||n.n>2,both,dt);drawArm(n,1,wide(p.ar,-1),on||n.n>3,both,dt); // both hands in front: keep them at the chest, and clap wider
  // ---- the screen
  const h=hash(Math.floor(p.t*15)+p.seed*77);let glowy=.68+.32*L;
  if(still)glowy=.85+.15*L;else if(on)glowy=u<.1?.12:u<.4?(hash(Math.floor(u*36)+3)<u*2.3?1:.1):1;else if(h<low*.24)glowy*=.35;
  const dead=n.n<2&&!(on&&u>.24),happy=p.joy>.5&&!dead,fx=p.lx*6.5,fy=p.ly*4.5;
  set(n.face,{transform:`translate(${r2(fx)} ${r2(fy)})`,opacity:r2(glowy)});
  const big=Math.pow(clamp(p.pup,.4,1.5),1.35),ry=10*big,rx=8.5*(big*.8+.2),lid=on?0:clamp(Math.max(p.lid,p.joy*1.4),0,1),shut=lid>.88,sad=clamp(-p.brow,0,1);
  n.eyes.forEach((e,i)=>{const s=i?1:-1;
   set(e.x,{display:dead?'inline':'none'});set(e.j,{display:happy?'inline':'none'});set(e.o,{display:dead||happy?'none':'inline'});
   if(dead){set(e.x,{transform:`rotate(${r2(tw*12)}) scale(${r2(1+p.open*.12)} ${r2(shut?.5:1)})`})}
   else if(happy)set(e.j,{transform:`translate(0 ${r2(-p.open*1.5)}) scale(${r2(1+p.buzz*.12)})`});
   else{set(e.e,{rx:r2(shut?9.5:rx),ry:r2(shut?1.9:ry),cy:shut?2:0});
    // a dark lid cuts the eye: flat when sleepy, sloping when worried
    const cut=-ry+2*ry*lid-1,inn=cut-sad*3,out=cut+sad*ry*.62;set(e.c,{d:shut||(lid<.04&&sad<.08)?'':`M${r2(-rx-1.5)} ${r2(-ry-1.5)}H${r2(rx+1.5)}V${r2(s>0?out+1:inn)}L${r2(-rx-1.5)} ${r2(s>0?inn:out+1)}Z`});
    const k=shut?0:clamp((p.pup-1.09)*7,0,1);set(e.g1,{r:r2(3.6*k),cx:3,cy:r2(-ry*.4)});set(e.g2,{r:r2(1.9*k),cx:-3,cy:r2(ry*.38)})}
   const br=dead?0:sad>.35?1:p.brow>.75&&!happy?1:0;set(e.b,{display:br?'inline':'none'});
   if(br){const y=-Math.max(12.5,ry+4)-(p.brow>0?1:0);set(e.b,{d:p.brow<0?`M${-6*s} ${r2(y-2.5*sad)}L${7*s} ${r2(y+3.5*sad)}`:`M-6 ${r2(y+1.5)}Q0 ${r2(y-3)} 6 ${r2(y+1.5)}`})}});
  // mouth: a light line that opens with the voice. Before he is fixed it shows only when he speaks or feels something.
  const o=clamp(p.open,0,1),sm=clamp(p.smile,-1,1),show=on?u>.42:n.n>4||o>.05||(n.n>1&&(sm<.15||sm>.8));
  set(n.m,{display:show?'inline':'none'});if(!show)return;
  const w=dead?6:8+Math.max(0,sm)*2.6-o*2-Math.max(0,-sm)*.8,y0=-21.5-Math.min(0,sm)*3-o*2.5,z=low>.3&&!on?(hash(i12)-.5)*low*3*(still?0:1):0;
  if(o<.07)set(n.m,{d:`M${r2(-w)} ${r2(y0)}Q${r2(z)} ${r2(y0+sm*11.5)} ${r2(w)} ${r2(y0)}`,fill:'none',stroke:dead?PINK:LED});
  else{const top=y0+Math.max(-3,sm*(o>.2?1.5:5)),bot=y0+3+Math.max(0,sm)*2+o*10.5;set(n.m,{d:`M${r2(-w)} ${r2(y0)}Q0 ${r2(top)} ${r2(w)} ${r2(y0)}C${r2(w)} ${r2(bot)} ${r2(w*.5)} ${r2(bot)} 0 ${r2(bot)}S${r2(-w)} ${r2(bot)} ${r2(-w)} ${r2(y0)}Z`,fill:dead?'#7d4a62':'#23806f',stroke:dead?PINK:LED})}}};

// ---- Power-up, 2.4 seconds: a jolt, a shake while the eyes flicker on, a tall stretch with arms out, two happy bounces.
R.moves.powerup=[2400,(u,q,s)=>{if(s&&s.n)s.n.pw=u;const hop=(v,h)=>{if(v<=0||v>=1)return;q.dy-=h*4*v*(1-v);q.dsq-=.13*Math.abs(1-2*v)-.03};q.joy=0;q.lid=0;
 if(u<.1){const f=sin(u/.1*PI);q.dy-=f*12;q.dsq-=.12*f;q.lean+=7*f;q.al=[-20,-34];q.ar=[20,-34];q.buzz=1;q.smile=0}
 else if(u<.38){const f=(u-.1)/.28;q.dx+=sin(u*230)*(1.2+2.6*f);q.lean+=sin(u*150)*2.5*f;q.dsq+=.05+.15*ease(f);q.al=[8,-8];q.ar=[-8,-8];Object.assign(q,{buzz:1,smile:0,brow:.2,pup:.85})}
 else if(u<.64){const f=ease((u-.38)/.07)*(1-ease((u-.58)/.06));q.dsq+=.2*(1-ease((u-.38)/.05))-.23*f+.13*ease((u-.58)/.06);q.al=[-46,-66];q.ar=[46,-66];Object.assign(q,{buzz:1,brow:1,pup:1.32,open:.75,smile:.7,ly:-.35})}
 else{const v=(u-.64)/.36;if(v<.42)hop(v/.42,40);else if(v<.72)hop((v-.42)/.3,20);const w=v<.42?9:v<.72?v-.42:v-.72;q.dsq+=v<.06?.13*(1-v/.06):0;if(w<1)q.dsq+=.17*Math.exp(-14*w)*Math.cos(26*w);q.al=[-18,-104+sin(u*60)*8];q.ar=[18,-104-sin(u*60)*8];Object.assign(q,{joy:1,smile:1,open:.65,brow:.6,buzz:1})}}];
})();
