const assert=require('node:assert/strict'),{chromium}=require('playwright');
const server=require('child_process').spawn('python3',['-m','http.server','8881','--bind','127.0.0.1'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true});
 p.setDefaultTimeout(10000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:8881/');
 await p.evaluate(()=>{pick6(1);tick8(0,0);room9().placed.bed=true;room9().bought.bed=true;home64()});
 const live=()=>p.waitForFunction(()=>document.querySelector('[data-fallback]')?.style.display==='none');
 await live();
 for(let n=0;n<50;n++){
  await p.setViewportSize(n%2?{width:390,height:844}:{width:844,height:390});
  await p.evaluate(()=>sleep9());await p.waitForSelector('.night9 canvas');
  await p.evaluate(()=>sleep9());await live()
 }
 console.log('PASS 50 rotations and sleep/wake cycles');
 for(let i=0;i<5;i++){
  await p.emulateMedia({reducedMotion:'reduce'});await p.waitForSelector('canvas',{state:'detached'});
  await p.emulateMedia({reducedMotion:'no-preference'});await live()
 }
 assert.equal(await p.locator('[data-eye]').count(),2);
 for(let i=0;i<250;i++){
  await p.evaluate(()=>open11('care'));await live();
  await p.evaluate(()=>home64());await live()
 }
 console.log('PASS 500 transitions, reduced motion');
 await p.evaluate(()=>{go62('parents');parent=true;studio64()});
 const save=()=>p.evaluate(()=>JSON.stringify(db));
 const original=await save();
 await p.check('#gear64');await p.selectOption('#mood64',{index:7});
 await p.click('#undo64');assert.equal(await p.inputValue('#lid64'),'0');
 await p.click('#redo64');assert.equal(await p.inputValue('#lid64'),'100');
 for(let i=1;i<=6;i++)await p.selectOption('#map64',{index:i});
 const [file]=await Promise.all([p.waitForEvent('download'),p.click('#export64')]);
 const contents=JSON.parse(require('node:fs').readFileSync(await file.path(),'utf8'));
 const upload=data=>p.setInputFiles('#file64',{name:'pose.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))});
 await p.click('#reset64');await upload(contents);await p.waitForFunction(()=>document.querySelector('#lid64').value==='100');
 contents.offsets[0][0]=200;await upload(contents);await p.waitForFunction(()=>document.querySelector('#status64').textContent.includes('формат'));
 assert.equal(await p.inputValue('#lid64'),'100');
 for(let i=0;i<100;i++){
  if(i)await p.evaluate(()=>studio64());
  await live();
  for(let j=0;j<2;j++){await p.evaluate(()=>document.querySelector('#gear64').click());await live()}
  await p.evaluate(()=>document.querySelector('#close64').click());await p.waitForSelector('#studio64',{state:'detached'})
 }
 assert.equal(await save(),original);console.log('PASS 100 studio cycles, 200 gear changes, undo/redo, export/import, reject out-of-range, unchanged save');
 await p.evaluate(()=>{
  open11('care');document.querySelector('[aria-label="Ласка"]').click();
  const c=document.querySelector('.model8');
  c.innerHTML=dragon8(3,false);
  window.probe=affection63(c,3,null,false,{manual:true})
 });
 await live();
 await p.evaluate(async()=>{
  const moods=['idle','curious','happy','enough','ear','tickle','enjoy','purr','touch','nuzzle','bite','sleepy'];
  for(let n=0;n<1000;n++){
   const name=moods[n%12];probe.sample(n/60,name);
   if(document.querySelector('[data-emotion]').dataset.emotion!==name||probe.driver.mesh.areas.some(a=>!(a>0)))throw Error('pose '+n);
   await new Promise(requestAnimationFrame)
  }
  probe.destroy()
 });
 console.log('PASS 1000 emotional transitions');
 await p.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...args){return k.startsWith('webgl')?null:get.call(this,k,...args)}});
 await p.reload();await p.evaluate(()=>home64());await p.waitForSelector('[data-fallback]');
 assert.equal(await p.locator('canvas').count(),0);
 assert.deepEqual(errors,[]);console.log('PASS WebGL fallback and no uncaught errors')
 }finally{await b.close()}
})().finally(()=>server.kill())
