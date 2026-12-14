// Run against a local static server on port 8800.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME,args:['--no-sandbox']}: {});
 try{
 const errors=[];
 const p=await browser.newPage({hasTouch:true,reducedMotion:'reduce'});
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:8800/');await p.addStyleTag({content:'*{animation:none!important;transition:none!important}'});
 const fs=require('node:fs');
 fs.mkdirSync('qa-visual',{recursive:true});
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 const check=async label=>{
   await p.evaluate(async()=>{await Promise.all([...document.images].map(img=>img.decode()))});
   const issues=await p.evaluate(()=>{
     const bad=[];
     const v=document.querySelector('#view');
     for(const el of v.querySelectorAll('.panel7,.list8,.hud7,.paper8,.trialCells7,.book7,.shelf7,.trialGrid7')){
       if(el.clientWidth&&el.scrollWidth>el.clientWidth+3)bad.push([el.className,el.clientWidth,el.scrollWidth]);
     }
     return bad
   });
   if(issues.length)errors.push({label,issues});
 };
 await p.evaluate(()=>{pick6(1);tick8(0,0);const m=room9();m.gems=120;for(const k of Object.keys(furniture9))furnish9(k);dress8('cape',0);necklace9();m.sets={0:true,1:true,2:true,3:true};set9(1);show8('day')});
 for(const [width,height] of [[375,667],[390,844],[667,375],[844,390],[1180,820]]){
  await p.setViewportSize({width,height});
  for(const page of ['day','wear','room','more','goals','quarter','school']){
    await p.evaluate(page=>{home64();show8(page)},page);
    await check(width+' '+page);
    if(page==='day'||page==='room')await p.screenshot({path:'qa-visual/'+width+page+'.png'});
  }
  for(const room of ['main','food','nest','shop','study','parents','console','games']){
   await p.evaluate(r=>{home64();go62(r)},room);
   await check(width+' '+room)
  }
  for(let i=0;i<8;i++){
   await p.evaluate(i=>Trials7.start(i),i);
   await check(width+' game '+i);
   if(width===390)await p.screenshot({path:'qa-visual/game'+i+'.png'})
  }
  await p.evaluate(()=>{Trials7.exit();home64()})
 }
 await p.setViewportSize({width:844,height:390});
 for(let t=0;t<6;t++)for(let s=0;s<4;s++){
   await p.evaluate(([t,s])=>{db.pet6.type=t;room9().outfit=s;show8('wear')},[t,s]);
   await check('outfit '+t+s);
   await p.locator('.preview11').screenshot({animations:'disabled',path:'qa-visual/pet'+t+s+'.png'})
 }
 await p.evaluate(()=>{go62('shop')});
 await p.locator('.artifact7').first().click({timeout:2000});
 await p.locator('.itemDetail7 button').first().click({timeout:2000});
 assert(await p.locator('.market7').isVisible());
 console.log(JSON.stringify(errors));assert.deepEqual(errors,[]);
}finally{await browser.close()}})()
