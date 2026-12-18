const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8878'],{stdio:'ignore'});
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
  const p=await browser.newPage({reducedMotion:'reduce'}), errors=[];
  p.setDefaultTimeout(2500);
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  await p.goto('http://127.0.0.1:8878');
  await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
  for(const [width,height] of [[390,844],[667,375],[1180,820],[320,568]]){
   await p.setViewportSize({width,height});
   for(const selector of ['.model8','.next27','.hud7 button:visible',...Array.from({length:4},(_,i)=>'.dock27 button:nth-child('+(i+1)+')')]){
    await p.evaluate(()=>open11('home'));
    const target=p.locator('#view '+selector).first();
    const rect=await target.boundingBox();
    assert(rect.y>=0&&rect.y+rect.height<=height+1,selector);
    await target.click();
    assert(await p.evaluate(()=>focus11!=='home'&&document.querySelector('#view').scrollWidth<=innerWidth+1),selector);
   }
  }
  assert.deepEqual(errors,[]);
  console.log('PASS 28 home interactions');
 }finally{await browser.close()}
})().finally(()=>server.kill());
