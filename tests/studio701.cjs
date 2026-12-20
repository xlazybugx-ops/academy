const assert=require('node:assert/strict'),{chromium,webkit}=require('playwright');
const server=require('child_process').spawn('python3',['-m','http.server','8883','--bind','127.0.0.1'],{stdio:'ignore'});
(async()=>{
 const engine=process.env.WK?webkit:chromium;
 const b=await engine.launch(engine===webkit?{}:{executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true});
  p.setDefaultTimeout(5000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:8883/');
  await p.evaluate(()=>{pick6(1);tick8(0,0);go62('parents');parent=true;studio64()});
  const dims=[[320,568],[375,667],[390,844],[393,852],[440,956],[430,932],[768,1024],[1180,820]];
  for(const [width,height] of [...dims,...dims.map(([w,h])=>[h,w])]){
   await p.setViewportSize({width,height});
   await p.locator('#reset64').tap();
   await p.selectOption('#map64',{index:4});
   const result=await p.evaluate(()=>{
    const d=document.querySelector('#studio64'),a=d.querySelector('.aside64'),box=d.querySelector('.article64').getBoundingClientRect();
    return [d.scrollWidth-d.clientWidth,a.scrollWidth-a.clientWidth,Math.round(box.width),Math.round(box.height),Math.round(box.top),Math.round(box.bottom)]
   });
   const [dx,dxa,w,h,t,u]=result;
   assert(dx<=2&&dxa<=2&&w>=100&&h>=100&&t>=0&&u<=height,[width,height,...result].join(' '))
  }
  await p.tap('#close64');await p.waitForSelector('#studio64',{state:'detached'});
  assert.deepEqual(errors,[]);console.log(engine.name(),'16 studio sizes')
 }finally{await b.close()}
})().finally(()=>server.kill())
