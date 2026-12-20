const assert=require('node:assert/strict'),{chromium}=require('playwright');
const server=require('child_process').spawn('python3',['-m','http.server','8862','--bind','127.0.0.1'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:320,height:568},hasTouch:true});
 p.setDefaultTimeout(5000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{
  window.heard=[];
  const old=AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start=function(...args){old.apply(this,args);heard.push(this.buffer.duration)}
 });
 await p.goto('http://127.0.0.1:8862/');
 await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
 await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
 const tap=name=>p.getByRole('button',{name,exact:true}).tap();
 const count=()=>p.evaluate(()=>heard.length);
 await tap('Меню');
 const button=p.locator('.sound62');
 assert.equal(await button.getAttribute('aria-pressed'),'true');
 assert(await button.evaluate(e=>e.getBoundingClientRect().right<=innerWidth));
 await tap('Звук');await p.reload();await tap('Меню');
 assert.equal(await button.getAttribute('aria-pressed'),'false');
 await p.evaluate(()=>collect37('coin',1));await p.waitForTimeout(300);assert.equal(await count(),0);
 await p.context().setOffline(true);
 await tap('Звук');await p.waitForFunction(()=>heard.length===1);
 await p.evaluate(()=>{collect37('coin',1);collect37('gem',2)});
 await p.waitForFunction(()=>heard.length===2);
 assert(await p.evaluate(()=>heard[1]>.7));
 for(const cue of ['coin','yum','ready','win','sleep','splash','purr']){
  const n=await count();await p.evaluate(k=>sound62.play(k),cue);assert.equal(await count(),n+1,cue)
 }
 assert.deepEqual(errors,[]);console.log('PASS 9 offline samples, mute persistence, reward batching');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.kill())
