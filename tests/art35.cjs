const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8868'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(4000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8868');
 await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
 for(const [width,height] of [[320,568],[390,844],[768,1024],[667,375],[844,390],[1180,820]]){
  await p.setViewportSize({width,height});
  await p.evaluate(()=>{
   for(let t=-1;t<=8;t++)for(let n=0;n<4;n++){
    const item=k=>n?k+'24_'+(n-1):k;
    roomDesign24().theme=t;
    room9().placed={[beds29[n]]:true,[item('lamp')]:true,[item('picture')]:true,[item('rug')]:true,[item('plant')]:true};
    open11('home');
    const rect=s=>document.querySelector(s).getBoundingClientRect();
    const pic=rect('.picture9'),lamp=rect('.lamp9'),plant=rect('.tree9'),bed=rect('.bed9');
    if(pic.right>=lamp.left||(pic.left<plant.right&&pic.bottom>plant.top)||plant.right>bed.left||pic.top<0)throw Error([t,n,innerWidth,pic.right,lamp.left,pic.bottom,plant.top,plant.right,bed.left]);
    for(const [s,k] of [['.lamp9',4],['.picture9',0],['.rug9',12],['.tree9',8]]){
     const el=document.querySelector(s);
     if(!(el.src||getComputedStyle(el).backgroundImage).includes('art35/room'+(k+n)+'.webp'))throw Error(s+n)
    }
   }
  });
 }
 const count=await p.evaluate(async()=>{
  const urls=new Set();let count=0;
  for(let t=0;t<6;t++)for(const [k,spec] of Object.entries(cuts12))for(let i=0;i<spec.count;i++){
   const box=document.createElement('div');box.innerHTML=dragon8(t,false,{[k]:i});
   if(!box.querySelector(k==='wing'?'[data-wing]':'[data-art]')||box.querySelector('path,polygon,ellipse'))throw Error([k,i,t]);
   box.querySelectorAll('image').forEach(x=>urls.add(x.getAttribute('href')));count++;
  }
  for(let i=0;i<16;i++)urls.add('assets/art35/room'+i+'.webp');
  await Promise.all([...urls].map(async url=>{const img=new Image();img.src=url;await img.decode()}));
  return count;
 });
 assert.deepEqual(errors,[]);console.log('PASS',count,'gear combinations and 240 furnished rooms');
 }finally{await b.close()}
})().finally(()=>server.kill())
