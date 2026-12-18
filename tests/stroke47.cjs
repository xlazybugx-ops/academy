const assert=require('node:assert/strict');
module.exports=async function stroke(p,name,finish=true,fromTool=false){
 const c=await p.context().newCDPSession(p);
 const touch=(type,x,y)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]});
 const r=await p.locator('.model8').boundingBox();
 const tool=await p.getByRole('button',{name,exact:true}).boundingBox();
 const x=r.x+r.width*.38,y=r.y+r.height*.54;
 const value=()=>p.locator('progress').evaluate(e=>e.value);
 const before=await value();
 await touch('touchStart',fromTool?tool.x+tool.width/2:x,fromTool?tool.y+tool.height/2:y);
 await p.waitForTimeout(300);assert.equal(await value(),before);
 const move=j=>touch('touchMove',x+Math.sin(j*.19)*r.width*.14,y+Math.cos(j*.19)*r.height*.09);
 for(let i=0;i<16;i++)await move(i);
 // Let Chromium deliver the final coalesced touchmove before sampling.
 await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
 const partial=await value();assert(partial>before);
 await p.waitForTimeout(350);assert.equal(await value(),partial);
 const brush=await p.locator('.brush46').boundingBox();
 await move(24);await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));assert.equal(await value(),partial);
 const next=await p.locator('.brush46').boundingBox();
 assert(Math.abs(brush.x-next.x)>8&&Math.abs(brush.y-next.y)>4);
 await p.screenshot({path:'/tmp/stroke-'+name+'.png'});
 if(finish){
  const limit=Date.now()+9000;
  while(await p.locator('.tools40 button[aria-label="'+name+'"]').count()){
   assert(Date.now()<limit,'stalled '+name);
   for(let j=0;j<10;j++)await move(j)
  }
 }
 await touch('touchEnd');await c.detach();
 assert.equal(await p.locator('.brush46').count(),0)
}
