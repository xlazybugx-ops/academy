const {chromium}=require('playwright');
(async()=>{let b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});try{
let p=await b.newPage({viewport:{width:390,height:844},hasTouch:true});
await p.goto('http://127.0.0.1:8901');await p.evaluate(()=>{pick6(2);tick8(0,0);db.pet6.style63={hat:0,cape:1};room9().outfit=0;open11('care');document.querySelector('[aria-label="Ласка"]').click()});
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.waitForSelector('[data-portrait] canvas');
await p.evaluate(()=>{
 const gl=WebGLRenderingContext.prototype,draw=gl.drawElements;
 window.stats={start:performance.now(),frames:0,loss:0};
 gl.drawElements=function(...args){stats.frames++;return draw.apply(this,args)};
 document.addEventListener('webglcontextlost',()=>stats.loss++,true)
});
const cdp=await p.context().newCDPSession(p);
for(let n=0;n<15;n++){
 await p.waitForTimeout(60000);
 const r=await p.evaluate(()=>({...stats,seconds:(performance.now()-stats.start)/1000,live:document.querySelector('[data-emotion] [data-fallback]')?.style.display==='none'}));
 console.log(n+1,r,Math.round(r.frames/r.seconds*10)/10,(await cdp.send('Runtime.getHeapUsage')).usedSize,errors);
 if(!r.live||r.loss||errors.length||!r.frames)throw Error('animation interrupted')
}
}finally{await b.close()}})()
