const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8846'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(3000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8846');
 await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
 await p.setViewportSize({width:390,height:844});
 const count=await p.evaluate(()=>{
  let count=0;
  const box=document.createElement('div'),m=room9();
  for(let type=0;type<6;type++)for(let vest=0;vest<15;vest++)for(let mantle=0;mantle<11;mantle++)for(let neck=0;neck<4;neck++){
   m.chain=true;
   const seasonal=vest>=11,hat=count%2===0;
   premium23().worn=neck?{1:2+neck,3:9}:{0:0,2:7};
   const look={mantle,cape:count%13,...(hat?{hat:count%10}:{horn:count%10}),...(seasonal?{outfit:vest-11}:{vest,wing:count%12})};
   box.innerHTML=dragon8(type,true,look);
   const names=[...box.querySelectorAll('[data-layer]')].map(e=>e.dataset.layer);
   const expect=[...(!hat?['horn-back']:[]),'wing','body','necklace','vest','mantle','scarf',...(seasonal?['paws']:[]),hat?'hat':'horn'];
   if(names.join()!==expect.join()||!m.chain||box.querySelectorAll('[data-premium]').length!==2)throw Error([type,vest,mantle,neck,names]);
   count++
  }
  premium23().worn={};m.chain=false;db.pet6.style63={vest:2,mantle:1,cape:5,wing:4};m.outfit=null;
  save();open11('wardrobe-menu');tab32(true);pickShelf32('premium','premium-3');render();return count
 });
 assert.equal(count,3960);
 const screenshot=async n=>{await p.waitForTimeout(170);await p.screenshot({path:'/tmp/neck'+n+'.png'})};
 const saved=await p.evaluate(()=>JSON.stringify(db));
 const {PNG}=require('pngjs'),diff=require('pixelmatch');
 const pixels=async()=>PNG.sync.read(await p.locator('.fitting21 .model8').screenshot({animations:'disabled'}));
 await screenshot(1);
 const before=await pixels();
 await p.getByText('Показать кулон',{exact:true}).click();await screenshot(2);
 assert.equal(await p.locator('[data-layer=vest]').isVisible(),false);
 const uncovered=await pixels();
 assert(diff(before.data,uncovered.data,null,before.width,before.height)>100);
 await p.getByText('Весь наряд',{exact:true}).click();
 assert.equal(await p.locator('[data-layer=vest]').isVisible(),true);
 const restored=await pixels();
 assert.equal(diff(before.data,restored.data,null,before.width,before.height),0);
 assert.equal(await p.evaluate(()=>JSON.stringify(db)),saved);
 await p.evaluate(()=>{tab32(false);home64()});
 assert.equal(await p.locator('[data-layer=necklace]').count(),0);
 await p.evaluate(()=>{premium23().worn={1:3};save();open11('home')});
 await p.reload();assert.deepEqual(await p.locator('.model8 [data-layer]').evaluateAll(a=>a.map(e=>e.dataset.layer)),['wing','body','necklace','vest','mantle','scarf']);
 await p.evaluate(()=>open11('care'));await p.getByText('Душ',{exact:true}).click();
 assert.equal(await p.locator('.model8 [data-layer]').count(),1);
 assert.deepEqual(errors,[]);console.log('PASS',count,'combined looks, preview isolation, reload, bath')
 }finally{await b.close();server.kill()}
})()
