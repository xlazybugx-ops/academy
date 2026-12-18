const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8849'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({reducedMotion:'no-preference'}),errors=[];
 p.setDefaultTimeout(3000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8849');
 await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
 const tap=name=>p.getByRole('button',{name,exact:true}).click();
 await p.setViewportSize({width:390,height:844});
 await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
 await p.evaluate(()=>{const m=room9();m.gems=80;m.placed={bed:true,picture:true,showcase:true,rug:true,lamp:true};db.pet6.style63={vest:2,cape:4,wing:4,hat:0};save();open11('care')});
 const shot=async n=>{await p.waitForTimeout(150);await p.screenshot({path:'/tmp/b46-'+n+'.png'})};
 const noRoom=async()=>assert.equal(await p.locator('.case31,.bed9,.rug9,.picture9,.extra10,.lamp9,.tree9').count(),0);
 await tap('Покормить');await noRoom();await shot('food');
 assert.equal(await p.locator('.model8 [data-layer]').count(),5);
 await tap('‹ Назад');await tap('Душ');await noRoom();
 await tap('Магазин ванн');await shot('shop');
 assert.equal(await p.locator('[data-tub="1"]').count(),1);
 await tap('Купить за 10 ♦');await tap('Выбрать для душа');
 assert.equal(await p.evaluate(()=>room9().gems),70);
 assert.equal(await p.locator('[data-tub="1"]').count(),1);
 await p.reload();assert.equal(await p.locator('.tub46').count(),0);await tap('Забота');await tap('Душ');
 assert.equal(await p.locator('[data-tub="1"]').count(),1);
 const r=await p.locator('.model8').boundingBox();
 await p.mouse.move(r.x+r.width*.5,r.y+r.height*.5);await p.mouse.down();await p.waitForTimeout(700);await p.mouse.up();
 const value=()=>p.locator('progress').evaluate(e=>e.value);
 const partial=await value();assert(partial>0&&partial<1);await p.waitForTimeout(200);assert.equal(await value(),partial);
 await tap('Губка');await p.locator('button[aria-label="Душ"]').waitFor();await tap('Душ');await shot('rinse');await tap('‹ Назад');
 assert.equal(await p.locator('.brush46,.suds46,.tub46,.rain46').count(),0);
 assert.equal(await p.locator('.model8 [data-layer]').count(),5);
 await p.evaluate(()=>{room9().baths46={1:true,2:true,3:true,4:true}});
 for(const [width,height] of [[390,844],[320,568],[667,375],[844,390],[1024,768]]){
  await p.setViewportSize({width,height});
  for(let type=0;type<6;type++){
   await p.evaluate(t=>{db.pet6.type=t;openBath46(0)},type);
   for(let i=0;i<5;i++){
    const fit=await p.evaluate(i=>{
     const tub=document.querySelector('[data-tub]'),img=tub.lastElementChild.getBoundingClientRect(),dock=document.querySelector('.tools40').getBoundingClientRect();
     const rect=tub.querySelector('svg').getBoundingClientRect();
     return +tub.dataset.tub===i&&img.left>=-1&&img.right<=innerWidth+1&&img.bottom<=innerHeight+1&&(img.bottom<=dock.top||img.right<=dock.left)&&rect.top>=0&&tub.querySelectorAll('[data-layer]').length===1
    },i);
    if(!fit)errors.push([width,i,type]);
    if(type===0&&[390,667].includes(width))await shot(width+'-'+i);
    await tap('Сменить ванну');
   }
  }
  await tap('‹ Назад');await tap('Мяч');await shot('ball'+width);
  if(width===390){
   await p.locator('.ready46').waitFor();await tap('Бросить');await p.waitForTimeout(800);
   assert((await p.locator('.hint40').innerText()).includes('1/3'))
  }
  await tap('‹ Назад');
 }
 await tap('Душ');await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});assert.deepEqual(await p.evaluate(async()=>(await axe.run('#view')).violations.map(v=>v.id)),[]);
 console.log(errors.slice(0,6));assert.deepEqual(errors,[]);console.log('PASS 150 bath combinations, purchase, reload, pause, clean exit, throw')
 }finally{await b.close();server.kill()}
})()
