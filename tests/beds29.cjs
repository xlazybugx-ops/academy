const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8883'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(3000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8883');
 await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
 for(const [width,height] of [[390,844],[320,568],[667,375],[1180,820]]){
  await p.setViewportSize({width,height});
  await p.evaluate(()=>open11('furniture',0));
  const before=await p.evaluate(()=>JSON.stringify(db));
  await p.getByRole('button',{name:'Магазин',exact:true}).click();await p.getByLabel('Категория').selectOption('bed');
  for(let i=0;i<6;i++){
   const toggle=p.locator('.bedPreview29');
   assert.equal(await p.locator('.space9').getAttribute('data-bed'),String(i));
   await toggle.click();
   assert(await p.locator('.night9 .quilt9').isVisible());
   if(i===2&&process.env.SHOTS)await p.screenshot({path:'/tmp/try'+width+'.png'});
   await toggle.click();
   assert.equal(await p.evaluate(()=>JSON.stringify(db)),before);
   await p.getByRole('button',{name:'Следующий вариант'}).click();
  }
  const checks=await p.evaluate(async()=>{
   let count=0;
   for(const [i,id] of beds29.entries()){
    const img=new Image();img.src='assets/beds/'+i+'.webp';await img.decode();
    for(let theme=-1;theme<9;theme++)for(const sleep of [true,false]){
     roomDesign24().theme=theme;
     const m=room9();m.placed={[id]:true,rug:true,plant:true,lamp:true,picture:true};m.sleep=sleep;open11('home');
     const scene=document.querySelector('.space9'),bed=scene.querySelector('.bed9'),r=bed.getBoundingClientRect(),box=scene.getBoundingClientRect();
     if(!getComputedStyle(bed).backgroundImage.includes('beds/'+i+'.webp')||r.x<0||r.right>box.right+1||r.bottom>box.bottom||r.bottom<box.y+.70*box.height)throw Error([theme,sleep,id]);
     if(sleep&&scene.querySelector('.quilt9').getBoundingClientRect().width!==r.width)throw Error(id);
     count++;
    }
   }
   return count;
  });
  assert.equal(checks,120);
 }
 await p.evaluate(()=>{const m=room9();m.bought.bed24_4=true;m.sleep=true;furnish9('bed24_4')});
 assert.equal(await p.evaluate(()=>room9().sleep),false);
 assert.deepEqual(errors,[]);console.log('PASS 480 layouts, 24 day/night previews, removal while asleep');
 }finally{await b.close()}
})().finally(()=>server.kill());
