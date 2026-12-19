const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8854'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({hasTouch:true,reducedMotion:"no-preference"}),errors=[];
 p.setDefaultTimeout(3000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8854');
 await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
 const tap=name=>p.getByRole('button',{name,exact:true}).click();
 await p.setViewportSize({width:390,height:844});
 await p.evaluate(()=>{journal62().openingCoins+=100;save()});
 await tap('Забота');await tap('Мяч');
 const shot=async n=>{await p.waitForTimeout(200);await p.screenshot({path:'/tmp/court54-'+n+'.png'})};
 for(const [width,height] of [[320,568],[667,375],[844,390],[390,844]]){
  await p.setViewportSize({width,height});await shot(width);
  const a=await p.locator('.lane46').boundingBox(),d=await p.locator('.tools40').boundingBox();
  assert(a.y+a.height<d.y||a.x+a.width<d.x)
 }
 await tap('Площадки и мячи');await shot('kit');
 await tap('Лунный сад · 20 мон.');await shot('shop');
 assert.equal(await p.locator('.preview54').count(),1);
 await tap('Купить за 20 мон.');await tap('Выбрать для игры');
 await tap('Площадки и мячи');await tap('Первый снег · 15 мон.');await tap('Купить за 15 мон.');await tap('Выбрать для игры');
 await p.reload();await tap('Забота');await tap('Мяч');await shot('bought');
 assert.deepEqual(await p.evaluate(()=>[selected54('court'),selected54('orb'),purchases26()]),[1,2,2]);
 const c=await p.context().newCDPSession(p);
 for(let i=0;i<3;i++){
  const r=await p.locator('.shot46').boundingBox(),a=await p.locator('.hoop46').boundingBox();
  const touch=(type,x)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y:r.y+r.height/2,id:1}]:[]});
  await touch('touchStart',r.x+r.width/2);
  await touch('touchMove',a.x+a.width/2);await p.waitForTimeout(100);
  await touch('touchEnd');await p.waitForTimeout(850)
 }
 assert(await p.evaluate(()=>db.pet6.care40.play));assert.equal(await p.locator('.arena46,.kits54').count(),0);
 assert.deepEqual(errors,[]);console.log('PASS court, shop, reload, three touch shots')
 }finally{await b.close();server.kill()}
})()
