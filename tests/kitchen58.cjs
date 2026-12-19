const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8858'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({...(process.env.CHROME?{executablePath:process.env.CHROME}:{}),args:['--no-sandbox']});
 try{
 const p=await b.newPage({hasTouch:true,reducedMotion:"no-preference",viewport:{width:390,height:844}}),errors=[];
 p.setDefaultTimeout(3000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8858');
 await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
 const tap=name=>p.getByRole('button',{name,exact:true}).tap();
 const click=sel=>p.locator(sel).click();
 const saved=()=>p.evaluate(()=>JSON.parse(JSON.stringify(db.pet6.kitchen58)));
 await tap('Забота');await tap('Еда · Покормить');
 assert.match(await p.locator('.space9').evaluate(el=>getComputedStyle(el,'::before').backgroundImage),/kitchen60\.webp/);
 await tap('Лавка');
 assert.match(await p.locator('.kitchen58').evaluate(el=>getComputedStyle(el).backgroundImage),/shop60\.webp/);
 await p.keyboard.press('Escape');
 assert.equal(await p.locator('.kitchen58').count(),0);
 const before=await saved();
 await tap('Лавка');
 await click('[data-buy="5"]');
 assert.equal((await saved()).stock[5],before.stock[5]+2);
 assert.equal(await p.evaluate(()=>balance()),0);
 await click('[data-buy="3"]');assert.equal((await saved()).stock[3],1);
 assert.equal(await p.evaluate(()=>purchases26()),0);
 await click('.top58 button');await tap('Кухня');await tap('Готовить');
 await tap('Тыква');await click('.top58 button');assert.equal((await saved()).stock[5],3);
 await tap('Готовить');await tap('Тыква');await tap('Молоко');
 const c=await p.context().newCDPSession(p);
 const r=await p.locator('.bowl58').boundingBox();
 const touch=(type,t)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:r.x+r.width*(.5+.25*Math.cos(t)),y:r.y+r.height*(.4+.2*Math.sin(t)),id:1}]});
 await touch('touchStart',0);
 for(let i=1;i<=15;i++)await touch('touchMove',i*.24);
 const forward=await p.locator('.bowl58').evaluate(e=>parseFloat(e.style.getPropertyValue('--spin')));
 for(let i=14;i>=0;i--)await touch('touchMove',i*.24);
 const reverse=await p.locator('.bowl58').evaluate(e=>parseFloat(e.style.getPropertyValue('--spin')));
 assert(reverse<forward,'spoon must reverse with finger');
 for(let i=1;i<=86&&await p.locator('.bowl58').count();i++)await touch('touchMove',i*.24);
 await touch('touchEnd',0);
 await p.waitForFunction(()=>{const e=document.querySelector('.timing58 i');return e&&Math.abs(parseFloat(e.style.left)-50)<9});
 await click('.go58');
 assert.equal((await saved()).stock[6],1);
 await tap('Угостить дракона');
 assert.equal((await saved()).level,100);
 assert.equal((await saved()).stock[6],0);
 await tap('Сыт');await tap('Кухня и лавка');await tap('Кухня');
 assert.equal(await p.locator('.go58').innerText(),'В лавку');
 await p.reload();assert.equal((await saved()).stock[5],2);
 const checks=await p.evaluate(()=>{
  const h=Date.prototype.getHours;let hour=8;Date.prototype.getHours=()=>hour;
  try{
   return Array.from({length:6},(_,type)=>{
    hour=8;const pet={type,fed:0},state={},k=kitchen58(pet,state);
    if(k.value(k.special)!==85||!k.eat(12)||!k.eat(1)||!k.eat(0)||!k.full())throw Error('breakfast');
    const lvl=k.sync();state.play=true;
    if(k.sync()!==lvl-10||k.sync()!==lvl-10)throw Error('play');
    for(hour of [12,18]){
     if(k.full())throw Error('meal');
     for(const i of [12,1,0])k.eat(i);
     if(!k.full()||pet.fed!==1)throw Error('credit')
    }
    return k.special
   })
  }finally{Date.prototype.getHours=h}
 });
 assert.equal(new Set(checks).size,6);
 await p.emulateMedia({reducedMotion:'reduce'});
 await p.evaluate(()=>{db.pet6.kitchen58.level=25;db.pet6.kitchen58.stock.fill(4,0,6);save();open11('care')});
 await tap('Еда · Покормить');await tap('Кухня');
 for(let i=0;i<6;i++){
  const stock=(await saved()).stock;
  const recipe=6+i;
  await tap('Готовить');
  await click('.needs58 button:first-child');await click('.needs58 button:last-child');
  await p.locator('.bowl58').evaluate(el=>{for(let n=0;n<13;n++)el.click()});
  await click('.go58');
  const cooked=(await saved()).stock;
  assert.equal(cooked[recipe],stock[recipe]+1);
  assert.equal(cooked.reduce((s,n,j)=>s+stock[j]-n,0),1);
  await click('.top58 button');
  await tap('Кухня');await tap('Следующий рецепт')
 }
 await click('.top58 button');
 for(const [width,height] of [[320,568],[568,320],[390,844],[844,390]]){
  await p.setViewportSize({width,height});
  for(let n=0;n<5;n++){
   assert(await p.locator('.rack58').evaluate(e=>{
    const r=e.getBoundingClientRect();
    return r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight&&e.scrollWidth<=e.clientWidth+1
   }));
   await tap('Ещё еда')
  }
 }
 assert.deepEqual(errors,[]);console.log('PASS groceries, coins, cancellation, circular touch, timing, feeding, save, six types, daily credit')
 }finally{await b.close();server.kill()}
})()
