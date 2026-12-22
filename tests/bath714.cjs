// Run from the project root. Optional BATH_SHOTS directory for visual review.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python3',['-m','http.server','8914','--bind','127.0.0.1'],{stdio:'ignore'});
(async()=>{
 await new Promise(r=>setTimeout(r,600));
 for(const engine of [chromium,webkit]){
  const b=await engine.launch(engine===chromium?{executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']}:{});
  try{
   const p=await b.newPage({hasTouch:true,viewport:{width:393,height:798}});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto('http://127.0.0.1:8914');
   await p.evaluate(()=>{pick6(4);tick8(0,0);home64();room9().baths46=[true,true,true,true,true];openBath46(0)});
   const model=p.locator('.spa46 .model8'),change=p.locator('[aria-label^="Сменить ванну"]');
   for(const [width,height] of [[393,798],[798,393]]){
    await p.setViewportSize({width,height});
    for(let i=0;i<6;i++)for(let j=0;j<5;j++){
     await p.evaluate(i=>db.pet6.type=i,i);
     await change.evaluate(el=>el.click());
     await p.waitForFunction(()=>document.querySelector('.tub46 [data-fallback]')?.style.display==='none'&&document.querySelector('.tub46 img')?.naturalWidth);
     const id=[engine.name(),width,i,(j+1)%5].join('-');
     const ok=await model.evaluate((m,[type,tub])=>{
      const box=m.querySelector('.bather714'),svg=box.querySelector('svg[data-model]');
      const a=svg.getBoundingClientRect(),c=box.querySelector('[data-portrait]>canvas').getBoundingClientRect();
      const f=m.querySelector('.tub46>img:last-child');
      return +svg.dataset.model===type&&+f.parentElement.dataset.tub===tub&&m.querySelectorAll('canvas').length===1&&
       Math.abs(a.width-a.height)<1&&Math.abs(c.x-a.x-a.width*8.5/217)<1&&Math.abs(c.y-a.y-a.height*17/217)<1&&
       Math.abs(c.width-a.width*200/217)<1&&getComputedStyle(box).clipPath!=='none'&&+getComputedStyle(f).zIndex>0
     },[i,(j+1)%5]);
     assert(ok,id);
     if(process.env.BATH_SHOTS)await p.screenshot({clip:await model.boundingBox(),path:process.env.BATH_SHOTS+'/'+id+'.png'});
    }
   }
   console.log(engine.name(),'PASS 60 bath layouts');
   await p.setViewportSize({width:320,height:568});
   const box=await model.boundingBox();
   await p.mouse.move(box.x+box.width*.4,box.y+box.height*.46);await p.mouse.down();
   for(let i=0;i<8;i++){await p.waitForTimeout(35);await p.mouse.move(box.x+box.width*(i%2?.42:.58),box.y+box.height*.47)}
   await p.mouse.up();
   const progress=()=>p.locator('.hint40 progress').evaluate(e=>e.value);
   const v=await progress();assert(v>0);await p.waitForTimeout(250);assert.equal(await progress(),v);
   await change.tap();assert.equal(await progress(),v);
   await model.focus();
   for(const name of ['Губка','Душ','Полотенце']){
    assert((await model.getAttribute('aria-label')).startsWith(name));
    await p.evaluate(async name=>{
     const el=document.querySelector('.spa46 .model8');
     for(let k=0;k<200&&el.closest('.spa46')&&el.getAttribute('aria-label').startsWith(name);k++){
      el.dispatchEvent(new KeyboardEvent('keydown',{key:k%2?'ArrowLeft':'ArrowRight',bubbles:true}));
      await new Promise(r=>setTimeout(r,34))
     }
    },name);
   }
   assert.equal(await p.locator('.spa46,.tub46,.rain46,.brush46,.suds46').count(),0);
   await p.emulateMedia({reducedMotion:'reduce'});
   await p.waitForFunction(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
   await p.evaluate(()=>openBath46(2));
   await p.waitForSelector('.bather714 svg[data-model]');
   await model.locator('canvas').waitFor({state:'detached',timeout:4000});
   assert.equal(await model.locator('canvas').count(),0);
   await p.locator('.tools40 button').first().tap();
   assert.equal(await p.locator('.tub46').count(),0);
   assert.deepEqual(errors,[]);console.log(engine.name(),'PASS pause, switch, wash, cleanup, reduced motion');
  }finally{await b.close()}
 }
})().finally(()=>server.kill())
