const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8855'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({hasTouch:true,reducedMotion:"no-preference",viewport:{width:390,height:844}}),errors=[];
 p.setDefaultTimeout(3000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8855');
 await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
 const tap=name=>p.getByRole('button',{name,exact:true}).tap();
 await tap('Забота');await tap('Ласка');
 const dragon=p.locator('.model8'),hint=p.locator('.hint40');
 for(let i=0;i<3;i++)await dragon.tap();
 assert(!await p.evaluate(()=>db.pet6.care40.love));
 const c=await p.context().newCDPSession(p);
 let r=await dragon.boundingBox();
 const touch=(type,t=0)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:r.x+r.width*(.4+Math.sin(t)*.12),y:r.y+r.height*(.5+Math.cos(t)*.11),id:1}]});
 await touch('touchStart');
 await p.waitForTimeout(1200);assert.equal(await p.locator('.heart55').count(),0);
 const start=Date.now();let seq=0,prior='',checks=[];
 while(Date.now()-start<55000){
  await touch('touchMove',++seq*.19);
  if(seq%12===0){
   const msg=await hint.innerText();
   if(msg!==prior){prior=msg;checks.push(msg);console.log(Date.now()-start,msg)}
   if(checks.length===2&&r.width>300){await touch('touchEnd');await p.setViewportSize({width:844,height:390});r=await dragon.boundingBox();await touch('touchStart')}
   if(await p.locator('.careDock49').count())break;
  }
 }
 await touch('touchEnd');assert(await p.evaluate(()=>db.pet6.care40.love));
 assert(await p.locator('.careDock49').isVisible());assert(checks.length>=11);
 assert.equal(await p.locator('.heart55').count(),0);
 await p.reload();assert(await p.evaluate(()=>db.pet6.care40.love));
 assert.deepEqual(errors,[]);console.log('PASS touch and rest')
 }finally{await b.close();server.kill()}
})()
