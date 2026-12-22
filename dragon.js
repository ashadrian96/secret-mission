// The baby dragon: a painted puppet. Head, snout, body, arms, wings and tail are cut from art/dragon.webp; the face is drawn here so it can feel things.
// Everything below is in the pixels of the painting (598 x 598). act.js sends the pose.
window.RIG=window.RIG||{kinds:{}};
(()=>{
const sin=Math.sin,abs=Math.abs,clamp=(v,a,b)=>v<a?a:v>b?b:v,f1=v=>Math.round(v*10)/10,f3=v=>Math.round(v*1000)/1000,mix=(a,b,k)=>a+(b-a)*k,smooth=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const U=168/598,DARK='#45202d',LINE='#74212b',LID='#8a2a34';
const PART={head:[140,5,318,325],snout:[242,191,114,63],body:[91,235,416,358],'arm-l':[152,340,112,145],'arm-r':[334,340,112,145],'wing-l':[8,251,234,134],'wing-r':[356,251,234,134],tail:[394,396,138,118]};
const REST={t:0,x:0,y:0,sq:0,lean:0,head:0,lx:0,ly:0,lid:0,joy:0,brow:0,pup:1,open:0,smile:.6,al:[0,0],ar:[0,0],lag:0,buzz:0};
// ---- Eyes. Ten curve points: outer corner, over the top, inner corner, back along the lower lid. Open, shut and ^ share them, so one melts into the other.
const OPEN=[-24,27,-32,8,-28,-34,0,-34,21,-34,31,-8,28,10,27,21,22,30,16,37,5,31,-9,27,-24,27];
const bow=(x0,y0,x1,y1,cx,cy)=>{const m=(a,b)=>(a+b)/2,q=[x0,y0,m(x0,cx),m(y0,cy),0,0,0,0,0,0,m(cx,x1),m(cy,y1),x1,y1],mx=m(q[2],q[10]),my=m(q[3],q[11]),c=(a,b)=>a+(b-a)*2/3;
 // two halves as cubic curves; the way back is the whole bow
 const top=[x0,y0,c(x0,q[2]),c(y0,q[3]),c(mx,q[2]),c(my,q[3]),mx,my,c(mx,q[10]),c(my,q[11]),c(x1,q[10]),c(y1,q[11]),x1,y1];
 return top.concat([x1,y1,x1,y1,x1,y1,c(x1,cx),c(y1,cy),c(x0,cx),c(y0,cy),x0,y0])};
const SHUT=bow(-29,20,27,23,0,45),HAPPY=bow(-29,15,29,15,0,-43);
const eyePts=p=>{const w=clamp(-p.brow+p.lid*(1-p.lid)*2.6*(1-p.joy),0,1),grow=1+clamp(p.pup-1,0,.4)*.32+(p.pup<.85?.07:0),round=clamp((p.pup-1.1)*4,0,1)+(p.pup<.85?1:0),grin=clamp((p.smile-.6)*2.5,0,1)*(1-Math.min(1,round)),k=clamp(p.lid,0,1),j=clamp(p.joy,0,1);
 return OPEN.map((v,i)=>{let a=v*grow;if(i%2){if(i===3)a+=4*w;if(i===5)a+=13*w;if(i===7)a+=3*w;if(i>=17||i===1)a+=round*3-grin*4}else if(i===6)a+=5*w;
  return mix(mix(a,SHUT[i],i<2||i>19?k*k*k:i>13?Math.sqrt(k):k),HAPPY[i],j)})};
const eye=(s,p0,o,i)=>{const p={...p0,lid:Math.pow(clamp(p0.lid,0,1),1.7)},P=eyePts(p),q=n=>f1(P[n*2]*s)+' '+f1(P[n*2+1]),top=`M${q(0)}C${q(1)} ${q(2)} ${q(3)}C${q(4)} ${q(5)} ${q(6)}`,shut=Math.max(p.lid,p.joy),low=`C${q(7)} ${q(8)} ${q(8)}`;
 const shape=top+`C${q(7)} ${q(8)} ${f1(P[18]*s)} ${f1(P[19])}C${q(10)} ${q(11)} ${q(12)}Z`,lower=`M${f1((P[24]-5*(1-shut))*s)} ${f1(P[25]+.5)}C${q(11)} ${q(10)} ${f1((P[18]+2)*s)} ${f1(P[19]+1)}`,ball=shut<.93;
 o['clip'+i]={d:shape};o['ball'+i]={display:ball?'inline':'none'};o['sock'+i]={d:top,opacity:f1(.3*(1-shut)+.2*p.lid*(1-p.joy))};o['top'+i]={d:top+(ball?`C${q(7)} ${q(8)} ${f1(P[18]*s)} ${f1(P[19])}`:''),'stroke-width':f1(mix(4.2,6.4,shut)),'stroke-linecap':ball?'butt':'round'};o['low'+i]={d:lower,display:ball?'inline':'none'};
 // a thicker line over the eye, like the painting
 const L=(n,a,b)=>f1((P[n*2]+a)*s)+' '+f1(P[n*2+1]+b*(1-shut));o['lash'+i]={d:top+`C${L(5,-2,3)} ${L(4,-1,3.4)} ${L(3,0,3.4)}C${L(2,1,3.4)} ${L(1,2,3)} ${q(0)}Z`,display:ball?'inline':'none'};
 const lk=p.lx*s,x=(9+(lk>0?lk*5:lk*15)-9*p.lid)*s,y=6+p.ly*(p.ly<0?11:7)+(p.pup<.85?-3:0)+p.lid*12,r=clamp(p.pup<1?1-(1-p.pup)*1.05:1+(p.pup-1)*.42,.5,1.2)*(1+p.lid*.22);
 o['iris'+i]={transform:`translate(${f1(x)} ${f1(y)}) scale(${f3(r)})`};
 const g=1+clamp(p.pup-1,0,.4)*.9+clamp(-p.brow,0,1)*.12;o['hi'+i]={transform:`translate(${s>0?-8.4:-5.5} ${f1(-14.4+p.lid*25)}) scale(${f3(g)})`};o['pk'+i]={transform:`translate(${s>0?8:11.5} 13) scale(${f3(1+clamp(p.pup-1,0,.4)*1.6)})`};o['sp'+i]={r:f1(clamp(p.pup-1.03,0,.3)*15)};
 // brow: a painted leaf, inner end lifts when worried
 const u=clamp(p.brow,0,1.2),d=clamp(-p.brow+p.lid*(1-p.lid)*1.8,0,1),up=-u*13-p.joy*3+p.lid*4,a=[-19-d*1,-56.8+up+d*5],b=[9+d*3,-65.4+up-d*11],mx=(-5+u*1),my=-77+up-u*5+d*3;
 o['br'+i]={d:`M${f1(a[0]*s)} ${f1(a[1])}Q${f1(mx*s)} ${f1(my)} ${f1(b[0]*s)} ${f1(b[1])}Q${f1((mx+1)*s)} ${f1(my+6.5)} ${f1(a[0]*s)} ${f1(a[1])}Z`}};
// ---- Mouth, measured from the middle between its corners
const mouth=(p,o)=>{const s=clamp(p.smile,-1,1.1),op=clamp(p.open,0,1),k=smooth(.02,.3,op),pos=clamp(s/.6,0,1),W=(s>.6?68+(s-.6)*12:s>0?mix(40,68,s/.6):mix(40,34,-s))*(1-k*mix(.3,.2,pos)-op*mix(.18,.12,pos)),yc=1.5-(s-.6)*(s>.6?8:9),S=s>.6?28.5+(s-.6)*18:s>0?s*28.5/.6:s*17;
 const T=mix(S,s>0?S*.3-13*(1-pos):S*.9-5,k),B=Math.min(mix(S,Math.max(S*.82,4)+8+op*mix(38,26,pos),k),57-yc),g=(w,a,sg)=>`C${f1(-w*sg*mix(.76,.96+.26*(1-pos),a))} ${f1(yc+(a?mix(.6,.66,a)*B:.6*T))} ${f1(-w*sg*mix(.38,.56+.2*(1-pos),a))} ${f1(yc+(a?B:T))} 0 ${f1(yc+(a?B:T))}`;
 const half=(w,a,sg)=>`C${f1(w*sg*mix(.38,.56+.2*(1-pos),a))} ${f1(yc+(a?B:T))} ${f1(w*sg*mix(.76,.96+.26*(1-pos),a))} ${f1(yc+(a?mix(.6,.66,a)*B:.6*T))} ${f1(w*sg)} ${f1(yc)}`;
 let d=`M${f1(-W)} ${f1(yc)}${g(W,0,1)}${half(W,0,1)}`;if(k>0)d+=g(W,k,-1)+half(W,k,-1)+'Z';
 o.mf={d,display:k>0?'inline':'none'};o.ml={d};
 const room=B-T,ry=clamp(room*.3,0,13);o.tongue={cy:f1(yc+B-ry*.72),rx:f1(k?W*.54:0),ry:f1(k*ry)};
 const fy=yc+T*.8,fs=clamp((room-9)/15,0,1)*pos*.75;[-1,1].forEach((q,i)=>{const x=q*W*.5;o['fang'+i]={d:fs>.05?`M${f1(x-5.5*fs)} ${f1(fy+(q<0?-1:1)*T*.07*-1)}Q${f1(x-2)} ${f1(fy+10*fs)} ${f1(x)} ${f1(fy+11*fs)}Q${f1(x+2)} ${f1(fy+10*fs)} ${f1(x+5.5*fs)} ${f1(fy+(q<0?1:-1)*T*.07*-1*-1)}Z`:'M0 0'}});
 [-1,1].forEach((q,i)=>o['tick'+i]={transform:`translate(${f1(q*W)} ${f1(yc)}) scale(${f3(q*mix(.75,1,pos))} ${f3(mix(.75,1,pos)*(s<0?-1:1))}) rotate(${f1(clamp(s-.6,-1,.5)*-10)})`,opacity:f1(clamp(abs(s)*3,0,1))})};
const face=p=>{const o={};eye(1,p,o,0);eye(-1,p,o,1);mouth(p,o);
 const lx=p.lx,ly=p.ly;o.face={transform:`translate(${f1(lx*8)} ${f1(ly*7)})`};o.snout={transform:`translate(${f1(lx*13)} ${f1(ly*9-p.joy*2-clamp(p.open,0,1)*3)})`};o.jaw={transform:`translate(${f1(299+lx*10)} ${f1(253+ly*7)})`};
 o.blush={opacity:f3(clamp(p.joy*.5+clamp(p.pup-1.1,0,.25)*2.2*clamp(p.smile,0,1),0,.62)),transform:`translate(${f1(lx*6)} ${f1(ly*5-p.joy*5)})`};return o};
// Arms turn at the shoulder. Hands together or to the face: they come in and up. Hands up: they swing out and over.
const arm=(a,s,lag)=>{const inw=a[0]*s,up=clamp(-a[1],-5,48)/42,w=smooth(7,14,inw),u=up>0?up*(1.5-.5*Math.min(up,1))*up/(up+.04):up*.4,t=(1-w)*(u*146-Math.min(inw,0)*2.4*clamp(up*2,.4,1)-Math.max(inw,0)*1.4)+w*(-clamp(inw,0,22)*1.5-up*26);
 return `translate(${f1(s*(w*clamp(inw,0,22)*.9-(1-w)*Math.max(u,0)*4))} ${f1(-w*up*52-(1-w)*Math.max(u,0)*10)}) rotate(${f1(t*s)} ${s>0?194:403.5} 358) `};
const body=(p,a)=>{const o={},sx=1+p.sq,sy=1/sx,lag=p.lag,air=clamp(-p.y/14,0,1);
 o.root={transform:`translate(${f1(p.x*.6/U)} ${f1(p.y/U)}) translate(299 590) rotate(${f1(p.lean*.8)}) scale(${f3(sx)} ${f3(sy)}) translate(-299 -590)`};
 // the heavy head comes a moment after the body
 o.head={transform:`translate(${f1(p.lx*5)} ${f1(p.ly*4-clamp(lag,-30,30)*.38+a.bob)}) rotate(${f1(p.head*.85+p.lean*.25)} 299 322)`};
 const fl=a.flap,open=air*10+p.buzz*9+clamp(-p.brow,0,1)*-9;[1,-1].forEach((s,i)=>o['wing'+i]={transform:`rotate(${f1(s*(fl+open+lag*.8))} ${s>0?212:385.5} 330) translate(${s>0?212:385.5} 330) scale(${f3(1-abs(fl)*.003)} ${f3(clamp(1+fl*.008,.7,1.3))}) translate(${s>0?-212:-385.5} -330)`});
 o.tail={transform:`rotate(${f1(a.wag-lag*.45)} 432 478)`};o.arm0={transform:arm(p.al,1,lag)};o.arm1={transform:arm(p.ar,-1,lag)};[p.al,p.ar].forEach((v,i)=>o['shade'+i]={opacity:f1(clamp(1-(abs(v[0])+abs(v[1])-2)*.12,0,1))});return o};
const STILL={flap:0,wag:0,bob:0};
// ---- Markup, already in the rest pose
const at=(o,k)=>Object.entries(o[k]).map(([a,v])=>` ${a}="${v}"`).join('');
const pic=n=>{const b=PART[n];return `<image href="art/dragon-${n}.webp" x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" preserveAspectRatio="none"${n==='snout'?'':` onerror="var g=this.parentNode,f=g.querySelector('.d-flat'),h=g.querySelector('.d-soft');f&&f.setAttribute('display','inline');h&&h.remove()"`}/>`};
window.dragonInner=()=>{const o={...body(REST,STILL),...face(REST)},c=k=>`class="d-${k}"${at(o,k)}`,flat=x=>`<g class="d-flat" display="none" stroke="#5f1f28" stroke-width="7" stroke-linejoin="round">${x}</g>`;
 const eyeArt=(i,x)=>`<g transform="translate(${x} 185)"><clipPath id="dgn-eye${i}"><path ${c('clip'+i)}/></clipPath><path ${c('sock'+i)} stroke="#d94a4c" stroke-width="13" fill="none" stroke-linecap="round"/><g ${c('ball'+i)}><g class="d-cut${i}" clip-path="url(#dgn-eye${i})"><path d="M-44-50H44V50H-44Z" fill="#dccbd6"/><ellipse cx="${i?4:-4}" cy="28" rx="37" ry="42" fill="#fffbf4"/>`
  +`<g ${c('iris'+i)}><ellipse rx="23.6" ry="29.6" fill="${DARK}"/><ellipse cy="9" rx="17.500" ry="15.500" fill="#59262f"/><ellipse cy="9.500" rx="15" ry="13.500" fill="#79333b"/><ellipse cy="15" rx="11" ry="7.500" fill="#98414a"/><ellipse cy="-1" rx="12" ry="15" fill="${DARK}"/><g ${c('hi'+i)}><ellipse rx="7.200" ry="7.800" fill="#fff"/></g><g ${c('pk'+i)}><circle r="3.600" fill="#e58a8a"/></g><circle ${c('sp'+i)} cx="-10" cy="10" fill="#ffe3dc"/></g></g></g>`
  +`<path ${c('low'+i)} stroke="${LID}" stroke-width="3" fill="none" stroke-linecap="round"/><path ${c('lash'+i)} fill="${DARK}"/><path ${c('top'+i)} stroke="${DARK}" fill="none" stroke-linejoin="round"/><path ${c('br'+i)} fill="${LID}" stroke="${LID}" stroke-width="2.600" stroke-linejoin="round"/></g>`;
 const shade=i=>[11,6].map(w=>`<path d="${i?'M349 433L341 451L352 456L355 470L368 471L371 482':'M248.500 433L256.500 451L245.500 456L242.500 470L229.500 471L226.500 482'}" stroke="#c9824a" stroke-width="${w}" opacity=".2" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`).join('');
 const tick=i=>`<path ${c('tick'+i)} d="M9.500 5Q6-4-3-4.500Q-5-3-3-1Q3 0 8 6Q9.500 6.500 9.500 5Z" fill="${LINE}" stroke="${LINE}" stroke-width="1" stroke-linejoin="round"/>`;
 return `<g class="rig" data-rig="dragon"><g transform="translate(-84 -84) scale(${f3(U*10)/10})"><g ${c('root')}><g ${c('tail')}>${flat('<path d="M420 440Q500 450 522 402Q530 490 440 505Z" fill="#fb6d64"/>')}${pic('tail')}</g><g ${c('wing0')}>${flat('<path d="M215 325Q170 330 115 262Q50 268 14 334Q50 325 72 364Q100 345 132 378Q160 350 215 345Z" fill="#fccf66"/>')}${pic('wing-l')}</g><g ${c('wing1')}>${flat('<g transform="matrix(-1 0 0 1 597.5 0)"><path d="M215 325Q170 330 115 262Q50 268 14 334Q50 325 72 364Q100 345 132 378Q160 350 215 345Z" fill="#fccf66"/></g>')}${pic('wing-r')}</g>`
 +`<g>${flat('<path d="M202 330Q150 420 166 500Q100 480 104 540Q150 610 240 560H358Q448 610 494 540Q498 480 432 500Q448 420 396 330Z" fill="#fb6d64"/><path d="M250 330Q190 450 243 556H355Q408 450 348 330Z" fill="#fde7b8" stroke="none"/>')}${pic('body')}</g>`
 +`<g ${c('head')}>${flat('<path d="M190 90Q165 40 188 12Q205 40 232 60ZM408 90Q433 40 410 12Q393 40 366 60Z" fill="#fccf66"/><path d="M299 45C200 45 160 110 160 190C100 270 200 326 299 326S498 270 438 190C438 110 398 45 299 45Z" fill="#fb6d64"/>')}${pic('head')}<g ${c('blush')} fill="url(#dgn-blush)"><radialGradient id="dgn-blush"><stop stop-color="#ff3f70"/><stop offset=".45" stop-color="#ff3f70" stop-opacity=".7"/><stop offset="1" stop-color="#ff3f70" stop-opacity="0"/></radialGradient><ellipse cx="190" cy="238" rx="33" ry="21"/><ellipse cx="408" cy="238" rx="33" ry="21"/></g><g ${c('snout')}>${pic('snout')}</g><g ${c('face')}>${eyeArt(0,220)}${eyeArt(1,377.5)}</g>`
 +`<g ${c('jaw')}><path ${c('mf')} fill="#64182b"/><ellipse ${c('tongue')} fill="#ff8790"/><path ${c('fang0')} fill="#fff6e2"/><path ${c('fang1')} fill="#fff6e2"/><path ${c('ml')} stroke="${LINE}" stroke-width="4.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${tick(0)}${tick(1)}</g></g>`
 +`<g ${c('arm0')}><g ${c('shade0')}><g class="d-soft">${shade(0)}</g></g>${flat('<path d="M172 372Q160 440 222 472Q262 462 244 424L216 372Z" fill="#fb6d64"/>')}${pic('arm-l')}</g><g ${c('arm1')}><g ${c('shade1')}><g class="d-soft">${shade(1)}</g></g>${flat('<g transform="matrix(-1 0 0 1 597.5 0)"><path d="M172 372Q160 440 222 472Q262 462 244 424L216 372Z" fill="#fb6d64"/></g>')}${pic('arm-r')}</g></g></g></g>`};
let born=0;
const put=(n,o)=>{for(const k in o){const e=n[k];if(!e)continue;const c=n.was[k]||(n.was[k]={});for(const a in o[k]){const v=''+o[k][a];if(c[a]!==v)e.setAttribute(a,c[a]=v)}}};
RIG.kinds.dragon={
 make(g){const n={was:{},f:0,w:0,t:0,wake:0};g.querySelectorAll('[class^="d-"]').forEach(e=>n[e.getAttribute('class').slice(2)]=e);
  // each dragon on the page cuts its eyes with its own shapes
  const id=++born;[0,1].forEach(i=>{const c=n['clip'+i],u=n['cut'+i];if(c&&u){c.parentNode.id=`dgn-eye${i}-${id}`;u.setAttribute('clip-path',`url(#dgn-eye${i}-${id})`)}});const b=n.blush,r=b&&b.firstElementChild;if(r){r.id='dgn-blush-'+id;b.setAttribute('fill',`url(#dgn-blush-${id})`)}return n},
 draw(n,p){const calm=matchMedia_.matches,dt=clamp(p.t-(n.t||p.t),0,.05);n.t=p.t;const air=clamp(-p.y/12,0,1),b=clamp(Math.max(p.buzz,air),0,1.2);
  // running clocks, so a change of speed never makes a wing jump
  n.f+=dt*(2.1+b*21);n.w+=dt*(2.4+b*11);
  const a=calm?STILL:{flap:sin(n.f+p.seed*6)*(3.5+b*20)+b*4,wag:sin(n.w+p.seed*9)*(5+b*13),bob:sin(p.t*2.1+p.seed*9-.7)*1.6};
  put(n,body(p,a));put(n,face(p))}};
const matchMedia_=matchMedia('(prefers-reduced-motion:reduce)');
})();
