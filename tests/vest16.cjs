const {chromium,webkit}=require('playwright');
const {PNG}=require('pngjs');
const {spawn}=require('node:child_process');
const assert=require('node:assert/strict');
(async()=>{
 const server=spawn('python',['-m','http.server','8847'],{stdio:'ignore'});let browser;
 try{
 const engine=process.env.BROWSER==='webkit'?webkit:chromium;
 browser=await engine.launch(engine===chromium?{executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']}:{});
 const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
 await page.goto('http://127.0.0.1:8847/');
 await page.evaluate(async()=>{
  await Promise.all(['fire','ice','forest','star','storm','sun'].flatMap(t=>['sprites','v6'].map(dir=>'assets/'+dir+'/'+t+'.webp')).map(async src=>{const im=new Image();im.src=src;await im.decode()}));
  document.body.innerHTML='<div id="sample" style="width:200px;height:217px;background:#d7c6ad"></div>';
 });
 const sample=page.locator('#sample');
 const capture=async(type,skin,vest)=>{
  await page.evaluate(({type,skin,vest})=>{document.querySelector('#sample').innerHTML=dragon8(type,false,{skin,vest});document.querySelector('#sample svg').style='width:200px;height:217px'}, {type,skin,vest});
  return PNG.sync.read(await sample.screenshot());
 };
 // Compare actual rendered pixels. Dressing must change the chest while leaving
 // the face, wing, tail and bare forelegs intact, including recoloured dragons.
 let cases=0;
 for(let t=0;t<6;t++)for(const skin of [0,2]){
  const bare=await capture(t,skin,null);
  for(let vest=0;vest<11;vest++){
   const dressed=await capture(t,skin,vest);let changed=0;
   for(let y=0;y<217;y++)for(let x=0;x<200;x++){
    const n=(y*200+x)*4;
    if([0,1,2,3].some(c=>bare.data[n+c]!==dressed.data[n+c])){
     changed++;
     assert(x>=39&&x<=92&&y>=116&&y<=175,`cloth escaped torso: dragon ${t}, ${x},${y}`);
    }
   }
   assert(changed>600,`missing vest ${t}/${skin}/${vest}`);cases++;
  }
 }
 console.log('PASS '+(process.env.BROWSER||'chromium')+': '+cases+' vest pixel checks, chest coverage, bare limbs, face, wings, tail and recolours');
 }finally{if(browser)await browser.close();server.kill()}
})().catch(e=>{console.error(e);process.exitCode=1});
