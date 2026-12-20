// Coordinates are in the original square portrait, normalized to 300 units.
// Eyes, muzzle, jaw, ear base, tail joint, highlight and shadow for eyelids.
const portraits63=[
 [96,101,54,92,65,120,134,132,107,184,227,'#ffb347','#c94c1c'],
 [95,102,53,94,64,120,135,134,105,182,226,'#f3f5ff','#92b7ed'],
 [95,104,55,96,65,121,136,135,107,187,226,'#c7df63','#729635'],
 [90,102,49,94,60,119,134,127,99,181,218,'#cb8aff','#7333bb'],
 [91,96,50,90,60,114,128,128,99,178,211,'#e1ddfa','#847eac'],
 [92,96,51,89,61,113,128,129,99,185,225,'#ffe68b','#ee9c24']
];
let serial63Love=0;
function affection63(model,type,hint,reduced){
 const svg=model.querySelector('svg[data-model]'),body=svg.querySelector('[data-layer=body]');
 svg.dataset.emotion='idle';
 const uid='pet63-'+(++serial63Love)+'-',ns=svg.namespaceURI;
 const [ex,ey,fx,fy,mx,my,jaw,ax,ay,tx,ty,light,dark]=portraits63[type];
 const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(n,b)),sin=Math.sin,pi=Math.PI;
 const wrap=el=>{
  if(!el)return null;
  const g=document.createElementNS(ns,'g');el.before(g);g.append(el);return g
 };
 const layer=k=>svg.querySelector('[data-layer="'+k+'"]');
 const hats=[layer('hat'),layer('horn'),layer('horn-back'),svg.querySelector('[data-premium="2"]')].map(wrap);
 const clothes=['vest','scarf','necklace','mantle'].map(k=>wrap(layer(k)));
 const boot=wrap(layer('paws')?.children[2]),wing=wrap(layer('wing'));
 const set=(e,v)=>{if(e&&e.getAttribute('transform')!==v)e.setAttribute('transform',v)};
 const shadow=document.createElementNS(ns,'ellipse');
 for(const [k,v] of Object.entries({cx:85,cy:180,rx:75,ry:7,fill:'#37142e',opacity:.21}))shadow.setAttribute(k,v);
 svg.prepend(shadow);
 const ref=body.querySelector('image').getAttribute('href');
 // Independent, overlapping joints. Keep the unmodified colour filter on the parent.
 const head='M0 0H212V'+(jaw+23)+'H'+(ax+9)+'L'+(ax-8)+' '+(jaw-5)+'Q94 '+(jaw+6)+' 65 '+(jaw-1)+'H0Z';
 const tail='M'+tx+' '+ty+' Q'+(tx+21)+' '+(ty+8)+' '+(tx+4)+' 300H300V122H219Z';
 const ear='M'+ax+' '+ay+'l-5 -'+(ay-67)+'L193 40V154L'+(ax+6)+' '+(ay+27)+'Z';
 const paw='M103 211 Q101 236 69 255L61 290H119L124 252Q122 241 140 217Z';
 const clip=(id,d)=>'<clipPath id="'+uid+id+'"><path d="'+d+'"/></clipPath>';
 const part=(id,c)=>'<g data-joint="'+id+'"><use href="#'+uid+'art" clip-path="url(#'+uid+c+')"/></g>';
 const eye=(id,x,y,far)=>`<g transform="translate(${x} ${y}) scale(${far?.33:1} ${far?.79:1})">
 <clipPath id="${uid+id}iris"><ellipse rx="14" ry="10.6"/></clipPath>
 <g clip-path="url(#${uid+id}iris)"><g data-gaze=""><use href="#${uid}art" transform="scale(${far?1/.33:1} ${far?1/.79:1}) translate(${-x} ${-y})"/></g></g>
 <g data-lid="" opacity="0">
 <path d="M-19 6Q-14 -20 17 -11L26 -6Q21 3 16 9Q4 18 -19 6" fill="url(#${uid}lid)"/>
 <path d="M-16 3Q-3 13 16 2l4 -2" stroke="#432131" stroke-width="2.3" stroke-linecap="round" fill="none"/>
 <path d="M-12 7Q0 14 12 7" fill="none" stroke="${light}" stroke-width="1.6"/>
 </g></g>`;
 body.innerHTML=`<g transform="scale(.66666667)">
 <defs><image id="${uid}art" width="300" height="300" href="${ref}"/>
 <linearGradient id="${uid}lid" x2="0" y2="1"><stop stop-color="${dark}"/><stop offset=".62" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
 ${clip('face',head)}${clip('tail',tail)}${clip('ear',ear)}${clip('paw',paw)}
 ${clip('torso',`M0 ${jaw+10} H79V${jaw+2}H${ax-11}L${ax-5} ${jaw+26}H207V${ty-3}H${tx+3}Q${tx+24} ${ty+8} ${tx+7} 300H117L120 262Q112 259 87 252L69 272V300H0Z`)}
 ${clip('chest','M65 154Q88 129 125 142L143 193L113 227Q85 237 60 196Z')}
 ${clip('throat',`M80 ${jaw+4}h${ax-92}v21H80Z`)}
 </defs>
 ${part('tail','tail')}${part('torso','torso')}
 <g transform="translate(0 -8)"><use href="#${uid}art" clip-path="url(#${uid}throat)"/></g>
 ${part('chest','chest')}${part('paw','paw')}
 <g data-joint="head"><use href="#${uid}art" clip-path="url(#${uid}face)"/>
 ${type===1?'':part('ear','ear')}
 ${eye('near',ex,ey,false)}${eye('far',fx,fy,true)}
 <g transform="translate(${mx} ${my})"><g data-joint="mouth">
 <path fill="#763042" d="M-13 1Q-6 -1 0 0T13 -2Q1 13 -13 1"/>
 <path fill="#f58983" d="M-7 4Q0 0 7 3Q1 9 -7 4"/></g>
 <path data-tongue="" fill="#ff948b" d="M-6 2Q-8 -10 0 -7Q6 -4 3 2Z" opacity="0"/>
 </g></g></g>`;
 const joint=k=>body.querySelector('[data-joint="'+k+'"]');
 const neck=joint('head'),tip=joint('tail'),fin=joint('ear'),leg=joint('paw'),chest=joint('chest'),mouth=joint('mouth');
 const lids=body.querySelectorAll('[data-lid]'),gaze=body.querySelectorAll('[data-gaze]'),tongue=body.querySelector('[data-tongue]');
 const magic=document.createElementNS(ns,'g');
 magic.setAttribute('aria-hidden','true');svg.append(magic);
 const spark=['M0 -7Q6 0 0 5Q-5 2 0 -7','M-5 0H5M0 -5V5M-4 -4L4 4M-4 4L4 -4','M0 5Q-8 -1 4 -6Q7 2 0 5','M0 -6L1 -1L6 0L1 1L0 6L-1 1L-6 0L-1 -1Z','M2 -6L-4 1H0L-2 6L4 -1H1Z','M-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M0 -5v-2M0 5v2M-5 0h-2M5 0h2'][type];
 const gold=['#ff9448','#bcf4ff','#92df75','#f8caff','#b5ddff','#ffdf61'][type];
 magic.innerHTML=[0,1,2].map(()=>`<path d="${spark}" fill="${gold}" stroke="#fff4bc" stroke-width=".8" opacity="0"/>`).join('');
 const start=performance.now();
 let last=start,touch=-1e5,hover=-1e5,total=0,zone='',since=start,lastVoice=-1e5,rest=-1e5;
 let px=95,py=110,angle=0,dx=0,dy=0,closed=0,smile=0,flap=0,lift=0,swish=0;
 let frame,timer,ending=false,active=true,asked=false,previous=-1,action=-1,micro=0,next=start+3500,blink=start+2200;
 const choose=a=>a[Math.floor(Math.random()*a.length)];
 const voice=(id,force=false)=>{
  const now=performance.now();
  if(force||now-lastVoice>2800){lastVoice=now;sound62.play(id)}
 };
 function point(e){
  const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;
  const p=pt.matrixTransform(svg.getScreenCTM().inverse());
  const x=p.x*1.5,y=p.y*1.5;
  const q=pt.matrixTransform(neck.getScreenCTM().inverse());
  const ellipse=(a,b,w,h,X=x,Y=y)=>((X-a)/w)**2+((Y-b)/h)**2<=1;
  const face=(a,b,w,h)=>ellipse(a,b,w,h,q.x,q.y);
  const local=pt.matrixTransform(tip.getScreenCTM().inverse());
  const toe=pt.matrixTransform(leg.getScreenCTM().inverse());
  const feather=wing&&pt.matrixTransform(wing.getScreenCTM().inverse());
  let area=face(mx-9,my-8,16,10)?'nose':face(ax+5,ay,24,27)?'ear':face(89,jaw-4,33,12)?'chin':
   face(94,71,41,33)?'head':face(91,100,47,34)?'cheek':
   ellipse(84,257,64,22,toe.x,toe.y)?'paw':feather&&ellipse(137,90,44,40,feather.x,feather.y)?'wing':
   ellipse(96,186,35,43)?'belly':ellipse(143,199,50,43)||ellipse(106,149,25,29)?'back':
   ellipse(238,237,50,45,local.x,local.y)?'tail':'';
  return {x:x/300,y:(y+25.5)/325.5,inside:!!area,area,t:e.timeStamp,id:e.pointerId}
 }
 function move(ms,x,y,area){
  if(ending)return;
  const now=performance.now();
  if(now-touch>700){since=now;asked=false}
  if(area!==zone||now-touch>950){
   zone=area;
   if(area==='nose'){voice('sneeze');micro=now;action=11;next=now+4000}
   if(area==='belly')voice('giggle');
   if(area==='ear')voice(choose(['peep1','peep2']))
  }
  px=x*300;py=y*325.5-25.5;touch=now;total=ms;
  if(ms>=110000){if(now-lastVoice>6000)voice('grumble')}
  else if(ms>=60000){if(now-lastVoice>10000)voice('sigh')}
  else if(now-lastVoice>4400)voice(choose(['purr1','purr2','purr3']))
 }
 function look(e){
  if(e.pointerType==='mouse'&&!e.buttons){
   const p=point(e);px=p.x*300;py=p.y*325.5-25.5;hover=performance.now()
  }
 }
 model.addEventListener('pointermove',look);
 const smooth=(a,b,f)=>a+(b-a)*f,round=n=>+n.toFixed(2);
 function draw(now){
  if(!active||!model.isConnected)return;
  frame=requestAnimationFrame(draw);
  if(document.hidden||now-last<(reduced?80:15))return;
  const dt=Math.min(100,now-last),f=1-Math.exp(-dt/86),t=(now-start)/1000;
  last=now;
  const pause=now-touch,petting=pause<430,reach=total>15000&&pause>1100&&pause<2750&&total<90000;
  if(reach&&!asked&&!ending){asked=true;if(Math.random()<.22){hint.textContent='Эй… А кто разрешил останавливаться?';voice('peep1')}}
  if(now>next&&!ending){
   const pool=total>=60000&&petting?[0,1,3,4,8,10]:[0,1,2,3,4,5,6,7,8,9,10,11];
   action=choose(pool.filter(i=>i!==previous));previous=action;micro=now;next=now+3500+Math.random()*4900;
   if(action===11&&petting&&total<45000)voice('sneeze')
  }
  if(now>blink+260)blink=now+2100+Math.random()*3200;
  const blinkNow=sin(pi*clamp((now-blink)/260)),a=sin(pi*clamp((now-micro)/1050));
  const m=i=>action===i&&!reduced&&!ending?a:0;
  const snap=(now-rest)/1000,hit=ending?sin(pi*clamp((snap-.38)/.52)):0;
  const state=ending?'bite':!petting?(reach||now-hover<1400?'curious':'idle'):
   total>=90000?'enough':total>=60000?'sleepy':now-since<850&&total<850?'touch':
   zone==='belly'?'tickle':zone==='ear'?'ear':total>=45000?'nuzzle':total>=30000?'happy':
   total>=15000?'purr':total>=3000?'enjoy':'curious';
  if(svg.dataset.emotion!==state)svg.dataset.emotion=state;
  const is=s=>state===s,dir=clamp((px-91)/68,-1,1),up=clamp((py-108)/70,-1,1);
  const breath=sin(t*1.65),wiggle=sin(t*4.6),laugh=is('tickle')?sin(t*12):0;
  const intensity=reduced?0:1;
  const tilt=is('ear')?12+2*wiggle:is('enough')?(total>=110000?10:6):is('sleepy')?-6+1.5*breath:is('nuzzle')?6*sin(t*3):
    ending?(snap>1?10:6-11*hit):zone==='chin'&&petting?7:zone==='tail'&&petting?8:(petting||is('curious'))?dir*4-up*3:0;
  angle=smooth(angle,intensity*(tilt+1.6*laugh+3*m(4)+breath*.6),f);
  dx=smooth(dx,intensity*(ending?-4+hit*dir*13:petting?dir*5:reach?-4:0),f);
  dy=smooth(dy,intensity*(ending?-2+hit*up*9:is('sleepy')?6+breath:is('touch')?-4:petting?up*3+2*laugh+(is('nuzzle')?3*sin(3*t):0):breath*.7)+m(11)*3,f);
  const shut=is('sleepy')?.99:ending&&snap>1?.84:is('purr')||is('ear')||is('nuzzle')||is('tickle')||is('enjoy')?.99+.01*breath:0;
  closed=smooth(closed,Math.max(shut,blinkNow,m(5),m(11)),f);
  smile=smooth(smile,Math.max(hit,is('tickle')?.75+.24*laugh:is('happy')?.8:is('touch')?.5:0,m(3),m(9)),f);
  lift=smooth(lift,intensity*Math.max(m(7),reach?.9:zone==='paw'&&petting?.8:is('tickle')?.6+.3*laugh:is('ear')?.35+.28*wiggle:0),f);
  flap=smooth(flap,intensity*(is('happy')||petting&&zone==='wing'?-7-4*wiggle:is('sleepy')?4:-5*m(6)+breath),f);
  swish=smooth(swish,intensity*(is('enough')?9*sin(6*t):petting&&zone==='tail'?-10+3*wiggle:2*sin(t*2.2)-6*m(8)),f);
  const pose=(scale)=>`translate(${round(dx*scale)} ${round(dy*scale)}) rotate(${round(angle)} ${106*scale} ${(jaw-4)*scale})`;
  set(neck,pose(1));for(const g of hats)set(g,pose(2/3));
  set(fin,`rotate(${round(intensity*(m(1)*7+wiggle*(is('ear')?4:1)))} ${ax} ${ay})`);
  set(tip,`rotate(${round(swish)} ${tx} ${ty})`);
  const chestY=intensity*(breath*1.5+(is('purr')?.48*sin(61*t):0)+laugh);
  set(chest,`translate(0 ${round(chestY)})`);
  clothes.forEach((g,i)=>set(g,`translate(0 ${round(chestY*.55)}) rotate(${round(angle*(i===1?.36:.09))} 68 98)`));
  set(wing,`rotate(${round(flap)} 90 125)`);
  set(leg,`rotate(${round(lift*12)} 114 218)`);set(boot,`rotate(${round(lift*12)} 76 145.33)`);
  set(mouth,'scale(1 '+round(smile)+')');tongue.setAttribute('opacity',round(m(2)));
  lids.forEach((l,i)=>l.setAttribute('opacity',round(Math.max(closed,i?m(0):0))));
  const tracking=petting||is('curious')||ending;
  gaze.forEach((g,i)=>set(g,`translate(${round(tracking?dir*(i?1:2.6):m(10)*2)} ${round(tracking?up*1.8:0)})`));
  const magicOn=!reduced&&petting&&!ending&&(is('happy')||zone==='nose'||is('nuzzle'));
  if(magicOn||!magic.hasAttribute('display')){
   magic.setAttribute('display',magicOn?'inline':'none');
   if(magicOn)Array.from(magic.children).forEach((el,i)=>{
    const u=(t*.65+i/3)%1;
    set(el,`translate(${round(30-20*u+3*sin(i+t*3))} ${round(76-29*u+i*3)}) scale(${round(.42+.24*u)})`);
    el.setAttribute('opacity',round(.9*sin(pi*u)))
   })
  }
 }
 frame=requestAnimationFrame(draw);
 return {point,move,finish(done){
  ending=true;rest=performance.now();timer=setTimeout(()=>voice('nip',true),510);
  const end=setTimeout(done,1650);this.cancel=()=>clearTimeout(end)
 },destroy(){
  active=false;this.cancel?.();clearTimeout(timer);cancelAnimationFrame(frame);
  model.removeEventListener('pointermove',look);sound62.stop()
 }}
}
