const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8851'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(4000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.clock.setFixedTime(new Date('2026-12-21T20:55:00'));
 await p.goto('http://127.0.0.1:8851');
 const tap=name=>p.getByRole('button',{name,exact:true}).click();
 await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
 const keys=()=>p.evaluate(()=>['06:45','12:00','16:45','20:00','20:55','21:20','21:30'].map(t=>helper51.choose(new Date(today+'T'+t))?.[0]||'-'));
 assert.deepEqual(await keys(),['morning','-','start','soon','urgent','evening','-']);
 await p.evaluate(()=>{const d=d6();d.home=[1,0];d.flow38={stage:'run',order:[1,0],progress:{1:1,0:0}};save();open11('home')});
 await p.locator('.helper51').waitFor({timeout:13500});
 assert.match(await p.locator('.helper51').innerText(),/Математика/);
 await p.locator('.helper51').click();assert.equal(await p.evaluate(()=>focus11),'lesson');
 for(const [width,height] of [[320,568],[844,390],[390,844]]){
  await p.setViewportSize({width,height});
  for(const k of ['home','wardrobe-menu','lesson']){
   await p.evaluate(k=>{open11(k);helper51.show()},k);
   const bubble=p.locator('.helper51');
   assert.match(await bubble.innerText(),/Математика/);
   if(k==='home')assert.match(await p.locator('.next27').innerText(),/Математика/);
   await p.screenshot({path:'/tmp/helper'+k+width+'.png'});
   const box=await bubble.boundingBox();
   assert(box.x>=0&&box.x+box.width<=width&&box.y>=0&&box.y+box.height<=height,JSON.stringify([k,width,box]));
   if(k==='wardrobe-menu'){await bubble.click();assert.equal(await p.evaluate(()=>focus11),'lesson')}
  }
 }
 await p.evaluate(()=>{open11('home');for(const r of route6)day(today).checks[r.i]=true});
 assert.deepEqual(await keys(),['morning','-','-','evening','evening','evening','-']);
 await p.evaluate(()=>{day(today).routines8=[[true,true,true],[true,true,true]]});
 assert((await keys()).every(x=>x==='-'));
 await p.evaluate(()=>{db.settings.pin='4567';save();go62('parents')});
 await p.fill('#pin','4567');await tap('Войти');await tap('Настройки');await tap('Время и цены');
 await p.getByLabel('Время сна для напоминаний').fill('20:45');
 await p.reload();assert.equal(await p.evaluate(()=>helper51.bedtime()),'20:45');
 await p.clock.setFixedTime(new Date('2026-12-26T19:00:00'));await p.reload();
 await p.evaluate(()=>{home64();d6().home=[]});
 assert.equal(await p.evaluate(()=>helper51.choose(new Date())?.[0]),undefined);
 await p.evaluate(()=>{d6().home=[1]});
 assert.equal(await p.evaluate(()=>helper51.choose(new Date())?.[0]),'soon');
 assert.deepEqual(errors,[]);console.log('PASS helper timing, layouts, task links, completion, parent bedtime');
 }finally{await b.close();server.kill()}
})()
