const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python3',['-m','http.server','8879','--bind','127.0.0.1'],{stdio:'ignore'});
(async()=>{
 await new Promise(r=>setTimeout(r,700));
 const engine=process.env.WK?webkit:chromium;
 const b=await engine.launch(engine===webkit?{}:{executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:393,height:798}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:8879/');
 await p.evaluate(()=>{pick6(0);tick8(0,0);const create=affection63;affection63=(...args)=>window.currentRig=create(...args)});
 let max=0,count=0;
 for(const [width,height] of [[393,798],[798,393]]){
  await p.setViewportSize({width,height});
  for(let type=0;type<6;type++)for(let wing=0;wing<12;wing++){
   const dressed=(width===798);
   await p.evaluate(([type,wing,dressed])=>{
    db.pet6.type=type;room9().outfit=null;
    db.pet6.style63=dressed?{wing,hat:0,mantle:0,vest:1}:{wing};home64()
   },[type,wing,dressed]);
   await p.waitForFunction(()=>document.querySelector('.space9 [data-fallback]')?.style.display==='none',null,{timeout:8000});
   const result=await p.evaluate(async()=>{
    const svg=document.querySelector('.model8 svg[data-model]'),wing=svg.querySelector('[data-layer=wing]');
    const [x,y]=shoulder712[+svg.dataset.model],k=2*(y/5*61+x/5);
    const img=new Image();img.src=wing.querySelector('image').getAttribute('href');await img.decode();
    const mesh=currentRig.driver.mesh,canvas=svg.parentNode.querySelector('[data-portrait] canvas');
    let drift=0;
    for(const angle of [-10,0,10]){
     const ok=currentRig.preview(.6,[angle,angle,4,0,0,0,0,0,0,0]);
     if(!ok||mesh.areas.some(n=>n<=0))throw Error('invalid pose');
     const pos=new DOMPoint(0,0).matrixTransform(wing.getScreenCTM()).matrixTransform(svg.getScreenCTM().inverse());
     drift=Math.max(drift,Math.hypot(pos.x*1.5-mesh.xy[k],pos.y*1.5-mesh.xy[k+1]));
    }
    const rect=canvas.getBoundingClientRect(),a=svg.getBoundingClientRect();
    const cloak=svg.querySelector('[data-layer=mantle]');
    return [drift,!!(cloak&&wing.compareDocumentPosition(cloak)&4),Math.abs(rect.x+rect.width/2-a.x-a.width/2),Math.abs(rect.bottom-a.bottom),getComputedStyle(svg.parentNode).animationName]
   });
   const [drift,cloak,center,base,anim]=result;
   assert(drift<.15&&cloak===dressed&&center<1&&base<1&&anim==='none',JSON.stringify({type,wing,result}));
   max=Math.max(max,drift);count+=3
  }
  console.log(engine.name(),width,count,max)
 }
 assert.deepEqual(errors,[]);console.log('PASS wings')
 }finally{await b.close()}
})().finally(()=>server.kill())
