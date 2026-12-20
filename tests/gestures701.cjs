const assert=require('node:assert/strict'),{chromium,webkit}=require('playwright');
const server=require('child_process').spawn('python3',['-m','http.server','8882','--bind','127.0.0.1'],{stdio:'ignore'});
(async()=>{
 for(const engine of (process.env.WK?[webkit]:[chromium])){
  const b=await engine.launch(engine===webkit?{}:{executablePath:process.env.CHROME,args:['--no-sandbox']});
  try{
   const p=await b.newPage({viewport:{width:393,height:852},hasTouch:true});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto('http://127.0.0.1:8882/');
   await p.evaluate(()=>{
    pick6(0);tick8(0,0);home64();
    const make=affection63;
    affection63=(...args)=>window.testRig=make(...args);
    open11('care');document.querySelector('[aria-label="Ласка"]').click()
   });
   await p.waitForFunction(()=>document.querySelector('[data-emotion] [data-fallback]')?.style.display==='none',null,{timeout:6500});
   const result=await p.evaluate(async()=>{
    const svg=document.querySelector('[data-emotion]');
    const step=()=>new Promise(requestAnimationFrame);
    const start=performance.now();
    testRig.move(50,.33,.32,'head');
    while(svg.dataset.emotion!=='touch'&&performance.now()-start<500)await step();
    const latency=performance.now()-start;
    for(let i=0;i<10;i++){await step();testRig.move(100+i*16,.33+i*.005,.32,'head')}
    const slow=svg.dataset.stroke;
    for(let i=0;i<10;i++){await step();testRig.move(300+i*16,i%2?.43:.21,.32,'head')}
    const fast=svg.dataset.stroke;
    for(let i=0;i<20;i++){await step();testRig.move(600+i*16,.32+.04*Math.cos(i*.5),.32+.04*Math.sin(i*.5),'head')}
    return [slow,fast,svg.dataset.stroke,Math.round(latency)]
   });
   console.log(engine.name(), result);
   assert.deepEqual(result.slice(0,3),['slow','fast','circle']);
   assert(result[3]<=100);assert.deepEqual(errors,[]);
   if(process.env.CAPTURE)await p.screenshot({path:'/tmp/'+engine.name()+'701.png'})
  }finally{await b.close()}
 }
})().finally(()=>server.kill())
