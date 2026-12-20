const assert=require('node:assert/strict'),{chromium}=require('playwright');
const server=require('child_process').spawn('python3',['-m','http.server','8863','--bind','127.0.0.1'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true});
 p.setDefaultTimeout(5000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8863/');
 await p.evaluate(()=>{pick6(0);tick8(0,0);home64();
  const make=affection63;affection63=(...args)=>window.testRig=make(...args)
 });
 const tap=name=>p.getByRole('button',{name,exact:true}).tap();
 const rig=p.locator('[data-emotion]');
 await tap('Забота');await tap('Ласка');
 const model=p.locator('.model8');
 const center=await model.boundingBox();
 await p.mouse.move(center.x+center.width*.32,center.y+center.height*.34);
 await p.mouse.down();await p.waitForTimeout(1550);
 assert.equal(await rig.getAttribute('data-emotion'),'idle');
 for(let i=0;i<6;i++){await p.waitForTimeout(40);await p.mouse.move(center.x+center.width*(.32+.027*i),center.y+center.height*.34)}
 await p.mouse.up();assert.equal(await rig.getAttribute('data-emotion'),'touch');
 await p.waitForTimeout(630);assert.equal(await rig.getAttribute('data-emotion'),'idle');
 const dims=[[320,568],[375,667],[390,844],[393,852],[440,956],[430,932],[768,1024],[1180,820]];
 for(const [w,h] of [...dims,...dims.map(([w,h])=>[h,w])]){
  await p.setViewportSize({width:w,height:h});
  for(let i=0;i<6;i++){
   await p.evaluate(i=>{db.pet6.type=i;db.pet6.style63=i%2?{horn:1,cape:2,wing:3,mantle:0}:{hat:0,cape:1,wing:2};room9().outfit=i%4;open11('care')},i);
   await tap('Ласка');
   const res=await p.evaluate(()=>{
    const s=document.querySelector('[data-emotion]'),r=s.getBoundingClientRect();
    const l=document.querySelector('.tools40').getBoundingClientRect();
    const h=document.querySelector('.hint40').getBoundingClientRect();
    return [r.left>=-1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1,
     !(r.left<l.right&&r.right>l.left&&r.bottom-r.height*.08>l.top),
     r.top+r.height*.12>h.bottom||r.right<=h.left,
     s.querySelectorAll('[data-layer=hat],[data-layer=horn]').length===1,!!s.querySelector('[data-layer=paws]')];
   });assert(res.every(Boolean),[w,h,i,res].join('/'))
  }
 }
 console.log('PASS 96 combinations');
 await p.setViewportSize({width:390,height:844});
 await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await p.context().setOffline(true);
 await p.evaluate(async()=>{
  for(const name of ['purr1','purr2','purr3','sigh','sneeze','grumble','nip','giggle','peep1','peep2']){
   const response=await fetch('audio/'+name+'.wav');
   if(!response.ok||(await response.arrayBuffer()).byteLength<44)throw Error(name);
  }
  const svg=document.querySelector('[data-emotion]');
  const check=(x,y)=>{const a=svg.createSVGPoint();a.x=x/1.5;a.y=y/1.5;
   const p=a.matrixTransform(svg.getScreenCTM());
   return testRig.point({clientX:p.x,clientY:p.y}).area};
  const found=new Set();
  for(let y=55;y<280;y+=12)for(let x=45;x<270;x+=12)found.add(check(x,y));
  for(const name of ['nose','head','cheek','ear','chin','wing','back','belly','paw','tail'])if(!found.has(name))throw Error('Missing zone '+name);
 });
 console.log('PASS 10 anatomical zones and offline audio');
 const states=new Set(['touch','idle']);
 for(const [ms,zone,state] of [[1200,'head','curious'],[4000,'chin','enjoy'],[5000,'ear','ear'],[9000,'belly','tickle'],[18000,'back','purr'],[33000,'wing','happy'],[47000,'cheek','nuzzle'],[77000,'head','sleepy'],[105000,'ear','enough']]){
  await p.evaluate(([ms,zone])=>testRig.move(ms,.4,.4,zone),[ms,zone]);
  console.log('checking',state);await p.waitForFunction(state=>document.querySelector('[data-emotion]').dataset.emotion===state,state);states.add(state)
 }
 const before=await p.evaluate(()=>[balance(),room9().gems]);
 await p.evaluate(()=>{const m=document.querySelector('.model8');for(let i=0;i<858;i++)m.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}))});
 await p.waitForFunction(()=>document.querySelector('[data-emotion]')?.dataset.emotion==='bite');
 states.add('bite');assert.equal(states.size,12);
 await p.waitForFunction(()=>!document.querySelector('[data-emotion]'));
 await tap('Ласка');assert.equal(await rig.count(),0);
 assert(await p.evaluate(()=>db.pet6.care40.love));
 assert.deepEqual(await p.evaluate(()=>[balance(),room9().gems]),before);
 assert.deepEqual(errors,[]);console.log('PASS 12 states, movement, pause, daily flag, forced break and balance')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.kill())
