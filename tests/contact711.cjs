// Run from the repository root. Check painted pixels, not just DOM rectangles.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python3',['-m','http.server','8861','--bind','127.0.0.1'],{stdio:'ignore'});
(async()=>{
 await new Promise(r=>setTimeout(r,700));
 for(const engine of [chromium,webkit]){
  const b=await engine.launch(engine===chromium?{executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']}:{});
  try{
   const p=await b.newPage({viewport:{width:393,height:798},hasTouch:true,deviceScaleFactor:Number(process.env.DPR||1)});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto('http://127.0.0.1:8861');
   await p.evaluate(()=>{pick6(4);tick8(0,0);home64()});
   await p.addStyleTag({content:'#view .space9 .model8{background:rgb(0,255,0)!important;filter:none!important} #view .space9 .model8::before{visibility:hidden!important}'});
   for(const [width,height] of [[393,798],[798,393],[320,568],[844,390]]){
    await p.setViewportSize({width,height});
    for(const i of [4,0,1,2,3,5]){
     await p.evaluate(([i,dressed])=>{
      db.pet6.type=i;
      if(dressed){
       db.pet6.style63=i%2?{hat:0,cape:1,wing:2}:{horn:1,cape:2,wing:3,mantle:0};room9().outfit=i%4
      }
      open11('care')
     },[i,!!process.env.DPR]);
     for(const mode of ['main','love']){
      if(mode==='love')await p.evaluate(()=>document.querySelector('[aria-label="Ласка"]').click());
      await p.waitForFunction(()=>document.querySelector('[data-fallback]')?.style.display==='none',null,{timeout:10000});
      await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
      const box=await p.locator('.model8').boundingBox();
      const png=await p.screenshot({clip:box,scale:"css"});
      const gaps=await p.evaluate(async data=>{
       const img=new Image();img.src='data:image/png;base64,'+data;await img.decode();
       const canvas=document.createElement('canvas'),w=canvas.width=img.width,h=canvas.height=img.height;
       const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0);
       const rgb=ctx.getImageData(0,0,w,h).data;
       const shadow=document.querySelector('.model8 > svg > ellipse').getBoundingClientRect();
       const model=document.querySelector('.model8').getBoundingClientRect();
       const floor=shadow.top+shadow.height/2-model.top;
       let bottom=0;
       for(let y=Math.floor(h*.65);y<h-2;y++)for(let x=Math.floor(w*.12);x<w*.42;x++){
        const k=(y*w+x)*4;
        if(rgb[k+1]<220&&rgb[k]>18)bottom=y
       }
       return [(floor-bottom)/h,bottom/h]
      },png.toString('base64'));
      assert(Math.abs(gaps[0])<.055&&gaps[1]>.86&&gaps[1]<.98,[engine.name(),width,height,i,mode,...gaps].join(' '))
     }
    }
   }
   assert.deepEqual(errors,[]);console.log(engine.name(),'PASS 48 foot contacts')
  }finally{await b.close()}
 }
})().finally(()=>server.kill())
