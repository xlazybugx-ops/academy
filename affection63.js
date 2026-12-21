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
function affection63(model,type,hint,reduced,options={}){
 const svg=model.querySelector('svg[data-model]'),body=svg.querySelector('[data-layer=body]');
 const original=options.scene?svg.innerHTML:null;
 if(!options.scene)svg.dataset.emotion='idle';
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
 for(const [k,v] of Object.entries({cx:85,cy:boot?185:180,rx:75,ry:boot?9:7,fill:'#37142e',opacity:.21}))shadow.setAttribute(k,v);
 svg.prepend(shadow);
 const ref=body.querySelector('image').getAttribute('href');
 const eye=(...args)=>Eyes701.markup(uid,type,...args);
 body.innerHTML=`<g transform="scale(.66666667)">
 <defs><image id="${uid}art" width="300" height="300" href="${ref}"/>
 <linearGradient id="${uid}lid" gradientUnits="userSpaceOnUse" x1="0" y1="-17" x2="0" y2="16"><stop stop-color="${dark}"/><stop offset=".62" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
 </defs>
 <image data-fallback="" href="${ref}" width="300" height="300"/>
 <foreignObject width="300" height="300" pointer-events="none"></foreignObject>
 <g data-joint="tail"/><g data-joint="paw"/>
 <g data-joint="head">
 ${eye('near',ex,ey,false)}${eye('far',fx,fy,true)}
 <g transform="translate(${mx} ${my})"><g data-joint="mouth">
 <path fill="#763042" d="M-13 1Q-6 -1 0 0T13 -2Q1 13 -13 1"/>
 <path fill="#f58983" d="M-7 4Q0 0 7 3Q1 9 -7 4"/></g>
 <path data-tongue="" fill="#ff948b" d="M-6 2Q-8 -10 0 -7Q6 -4 3 2Z" opacity="0"/>
 </g></g></g>`;
 const driver=Rig64.mount(body,type,ref,jaw,ax,ay);
 const [sx,sy]=shoulder712[type],socket=(sy/5*61+sx/5)*2;
 function pinWing(degrees,ready){
  if(!wing)return;
  const xy=driver.mesh.xy;
  const x=ready?xy[socket]:sx,y=ready?xy[socket+1]:sy;
  set(wing,`translate(${round((x-sx)*2/3)} ${round((y-sy)*2/3)}) rotate(${round(degrees)} ${sx*2/3} ${sy*2/3})`)
 }
 const joint=k=>body.querySelector('[data-joint="'+k+'"]');
 const neck=joint('head'),tip=joint('tail'),fin=joint('ear'),leg=joint('paw'),chest=joint('chest'),mouth=joint('mouth');
 const eyes=Eyes701.bind(body),tongue=body.querySelector('[data-tongue]');
 const magic=document.createElementNS(ns,'g');
 magic.setAttribute('aria-hidden','true');svg.append(magic);
 const spark=['M0 -7Q6 0 0 5Q-5 2 0 -7','M-5 0H5M0 -5V5M-4 -4L4 4M-4 4L4 -4','M0 5Q-8 -1 4 -6Q7 2 0 5','M0 -6L1 -1L6 0L1 1L0 6L-1 1L-6 0L-1 -1Z','M2 -6L-4 1H0L-2 6L4 -1H1Z','M-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M0 -5v-2M0 5v2M-5 0h-2M5 0h2'][type];
 const gold=['#ff9448','#bcf4ff','#92df75','#f8caff','#b5ddff','#ffdf61'][type];
 magic.innerHTML=[0,1,2].map(()=>`<path d="${spark}" fill="${gold}" stroke="#fff4bc" stroke-width=".8" opacity="0"/>`).join('');
 const start=performance.now();
 let last=start,touch=-1e5,hover=-1e5,total=0,zone='',since=start,lastVoice=-1e5,rest=-1e5;
 let sway=0,lag=0,speed=0,turn=0,heading=null;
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
  const blade=wing?.querySelector('[data-elbow]');
  const feather=blade&&pt.matrixTransform(blade.getScreenCTM().inverse());
  let area=face(mx-9,my-8,16,10)?'nose':face(ax+5,ay,24,27)?'ear':face(89,jaw-4,33,12)?'chin':
   face(94,71,41,33)?'head':face(91,100,47,34)?'cheek':
   ellipse(84,257,64,22,toe.x,toe.y)?'paw':feather&&ellipse(38,-30,42,37,feather.x,feather.y)?'wing':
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
  const vx=x*300-px,vy=y*325.5-25.5-py,gap=now-touch;
  if(gap>250){speed=turn=0;heading=null}
  else if(Math.hypot(vx,vy)>.8){
   speed=.72*speed+.28*Math.hypot(vx,vy)/Math.max(8,gap);
   const phi=Math.atan2(vy,vx);
   if(heading!==null)turn=.94*turn+Math.sin(phi-heading);
   heading=phi
  }
  svg.dataset.stroke=Math.abs(turn)>2?'circle':speed>.67?'fast':'slow';
  px=x*300;py=y*325.5-25.5;touch=now;total=ms;
  // Submit the first pose before audio decoding and without starting a second RAF loop.
  if(gap>430&&!options.manual&&!options.preview)draw(now,true);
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
 function draw(now,first=false){
  if(!active||!model.isConnected)return;
  if(!first&&!options.manual)frame=requestAnimationFrame(draw);
  if(document.hidden||!first&&now-last<(reduced?80:options.scene?32:15))return;
  const dt=Math.min(100,Math.max(first?16:0,now-last)),f=1-Math.exp(-dt/86),t=(now-start)/1000;
  last=now;
  const pause=now-touch,petting=options.state?!["idle","curious"].includes(options.state):pause<430,reach=total>15000&&pause>1100&&pause<2750&&total<90000;
  if(reach&&!asked&&!ending){asked=true;if(Math.random()<.22){hint.textContent='Эй… А кто разрешил останавливаться?';voice('peep1')}}
  if(!options.manual&&now>next&&!ending){
   const pool=total>=60000&&petting?[0,1,3,4,8,10]:[0,1,2,3,4,5,6,7,8,9,10,11];
   action=choose(pool.filter(i=>i!==previous));previous=action;micro=now;next=now+3500+Math.random()*4900;
   if(action===11&&petting&&total<45000)voice('sneeze')
  }
  if(now>blink+299)blink=now+2100+Math.random()*3200;
  const blinkNow=delay=>{const u=clamp((now-blink-delay)/255);return Math.sin(pi*.5*Math.min(1,u/.36,(1-u)/.52))},a=sin(pi*clamp((now-micro)/1050));
  const m=i=>action===i&&!reduced&&!ending?a:0;
  const snap=(now-rest)/1000,hit=ending?sin(pi*clamp((snap-.38)/.52)):0;
  const state=options.state||(ending?'bite':!petting?(reach||now-hover<1400?'curious':'idle'):
   total>=90000?'enough':total>=60000?'sleepy':now-since<850&&total<850?'touch':
   zone==='belly'?'tickle':zone==='ear'?'ear':total>=45000?'nuzzle':total>=30000?'happy':
   total>=15000?'purr':total>=3000?'enjoy':'curious');
  const scene=options.scene?.(now);
  if(scene){if(svg.dataset.life!==scene.name)svg.dataset.life=scene.name}
  else if(svg.dataset.emotion!==state)svg.dataset.emotion=state;
  const is=s=>state===s,dir=clamp((px-91)/68,-1,1),up=clamp((py-108)/70,-1,1);
  const [pace,energy]=Memory70.traits[type];
  const [nod,flutter,delay]=[[1.18,1,76],[.78,.65,136],[.96,.81,99],[.82,1.1,120],[1.14,1.2,68],[1,1.06,87]][type];
  const breath=sin(t*1.65*pace),wiggle=sin(t*4.6*pace),laugh=is('tickle')?sin(t*12):0;
  const intensity=reduced?0:1;
  const tilt=is('ear')?12+2*wiggle:is('enough')?(total>=110000?10:6):is('sleepy')?-6+1.5*breath:is('nuzzle')?6*sin(t*3):
    ending?(snap>1?10:6-11*hit):zone==='chin'&&petting?7:zone==='tail'&&petting?8:(petting||is('curious'))?dir*4-up*3:0;
  angle=smooth(angle,intensity*(tilt+nod*(1.6*laugh+3*m(4)+breath*.6)),f);
  dx=smooth(dx,intensity*(ending?-4+hit*dir*13:petting?dir*5:reach?-4:0),f);
  dy=smooth(dy,intensity*(ending?-2+hit*up*9:is('sleepy')?6+breath:is('touch')?-4:petting?up*3+2*laugh+(is('nuzzle')?3*sin(3*t):0):breath*.7)+m(11)*3,f);
  const circle=petting&&Math.abs(turn)>2,fast=petting&&speed>.67;
  const shut=is('sleepy')?.99:ending&&snap>1?.84:is('ear')||is('nuzzle')?1:is('tickle')?.84+.16*laugh:is('purr')?.94+.06*breath:is('enjoy')?.74+.08*breath:is('enough')?.46:is('happy')?.28:0;
  closed=smooth(closed,Math.max(shut,circle?.94:0,m(5),m(11)),f);
  smile=smooth(smile,Math.max(hit,circle?.46:fast?.32:0,is('tickle')?.75+.24*laugh:is('happy')?.8:is('touch')?.5:0,m(3),m(9)),f);
  lift=smooth(lift,intensity*Math.max(m(7),reach?.9:zone==='paw'&&petting?.8:is('tickle')?.6+.3*laugh:is('ear')?.35+.28*wiggle:0),f);
  flap=smooth(flap,intensity*(is('happy')||petting&&zone==='wing'?-7-4*flutter*wiggle:is('sleepy')?4:-5*m(6)+breath),f);
  swish=smooth(swish,intensity*(is('enough')?9*sin(6*t):petting&&zone==='tail'?-10+3*wiggle:(fast?5:2)*energy*sin(t*2.2*pace)-6*m(8)),f);
  const basePose=scene&&[angle,dx,dy,closed,smile,lift,flap,swish];
  if(scene){
   const {name,phase:u,value}=scene,arc=sin(u*pi);
   if(name==='wake'){closed=1-u;smile=arc;angle=6*arc;flap=-9*arc;lift=.7*arc;dy=-4*arc}
   if(name==='play')angle=4*scene.ball;
   if(name==='flight'){angle=4*value+6*arc;dy=-4*arc;lift=arc;swish+=energy*5*arc;flap=-6*arc}
   if(name==='basket'||name==='win'){flap=-9*arc;smile=arc;lift=arc;swish=8*arc}
   if(name==='miss'){angle=-5*arc;closed=.85*arc;dy=3*arc}
   if(name==='soap'){angle=6*(value-.5);smile=.6;closed=.65;lift=.25+.2*wiggle}
   if(name==='rinse'){angle=3;closed=1;dy=2}
   if(name==='dry'){angle=5*sin(14*t);closed=.88;smile=.5;swish=5*sin(14*t-.85)}
   if(name==='fresh'){angle=arc*7*sin(17*t);swish=8*arc;smile=arc}
   if(name==='taste'){angle=6*arc;dy=-2*arc;smile=.4*arc}
   if(name==='chew'){
    const chew=(1-Math.cos(6*pi*clamp((u-.22)/.78)))/2;
    smile=arc*(.2+.8*chew);dy=arc*(4*chew-2);angle=arc*(3-5*chew);
    closed=Math.max(closed,arc*(value?.98:.56));swish+=arc*(value?7:3)
   }
   if(name==='greet'){angle+=4*arc;smile=Math.max(smile,.52*arc);swish+=5*arc*energy;lift=.7*arc*energy}
  }
  const pose=(scale)=>`translate(${round(dx*scale)} ${round(dy*scale)}) rotate(${round(angle)} ${106*scale} ${(jaw-4)*scale})`;
  const chestY=intensity*(breath*1.5+(is('purr')?.48*sin(61*t):0)+laugh);
  const ok=driver.paint({a:angle,dx,dy,s:swish,time:t,e:intensity*(m(1)*7+wiggle*(is('ear')?4:1)),b:chestY,l:lift});
  if(!ok){if(body.querySelector('[data-fallback]').style.display==='none')return;angle=dx=dy=lift=0}
  set(neck,pose(1));for(const g of hats)set(g,pose(2/3));
  set(tip,`rotate(${round(swish*.45)} ${tx} ${ty})`);
  lag=smooth(lag,angle,1-Math.exp(-dt/(delay+35)));sway=smooth(sway,lag,1-Math.exp(-dt/190));
  clothes.forEach((g,i)=>set(g,`translate(0 ${round(chestY*.55)}) rotate(${round((i===1?lag*.36:i===2?sway*.24:i===3?sway*.13:angle*.09))} 68 98)`));
  pinWing(flap,ok);
  set(leg,`translate(${-6*lift} ${-5*lift})`);set(boot,`translate(${-4*lift} ${-10*lift/3})`);
  set(mouth,'scale(1 '+round(smile)+')');tongue.setAttribute('opacity',round(m(2)));
  const tracking=petting||is('curious')||ending;
  eyes(Math.max(closed,blinkNow(0)),scene?.kind==='play'?scene.ball:tracking?dir:m(10),scene?.name==='flight'?-sin(pi*scene.phase):scene?.name==='taste'?.8:tracking?up:0,Math.max(closed,m(0),blinkNow(18+type*5)));
  if(scene)[angle,dx,dy,closed,smile,lift,flap,swish]=basePose;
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
 if(!options.preview&&!options.manual)frame=requestAnimationFrame(draw);
 return {driver,point,move,sample(time,state){
  if(!options.manual)return;
  options.state=state;ending=state==='bite';rest=start;last=start+time*1000-80;draw(start+time*1000)
 },preview(time,c,face={}){
  eyes(face.closed||0,face.x||0,face.y||0);
  const a=c[0],l=c[2]/8;
  set(mouth,'scale(1 '+(face.smile||0)+')');
  const ok=driver.paint({time,s:10*sin(time*2.4),edit:[0,...c.slice(3)],a,b:sin(time*2),l});
  set(neck,'rotate('+a+' 106 '+(jaw-4)+')');
  hats.forEach(g=>set(g,'rotate('+a+' 70.666 '+(jaw-4)*2/3+')'));
  pinWing(c[1],ok);set(boot,'translate('+(-4*l)+' '+(-10*l/3)+')');
  return ok
 },finish(done){
  ending=true;rest=performance.now();timer=setTimeout(()=>voice('nip',true),510);
  const end=setTimeout(done,1650);this.cancel=()=>clearTimeout(end)
 },destroy(){
  driver.dispose();
  if(active&&original&&svg.isConnected){svg.innerHTML=original;delete svg.dataset.life}
  active=false;this.cancel?.();clearTimeout(timer);cancelAnimationFrame(frame);
  model.removeEventListener('pointermove',look);if(!options.scene&&!options.preview)sound62.stop()
 }}
}
