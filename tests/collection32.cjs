const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8884'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(4000);
 p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 const tap=name=>p.getByRole('button',{name,exact:true}).click();
 const choose=value=>p.getByLabel('Категория',{exact:true}).selectOption(value);
 const save=()=>p.evaluate(()=>JSON.stringify(db));
 const shot=async n=>{if(process.env.SHOTS){await p.waitForTimeout(140);await p.screenshot({path:'/tmp/shop32-'+n+'.png'})}};
 const count=async sel=>p.locator('.space9 '+sel).count();
 await p.goto('http://127.0.0.1:8884');
 await p.evaluate(()=>{pick6(0);tick8(0,0);room9().gems=60;journal62().openingCoins+=200;save();home64()});
 await tap('Комната');assert.equal(await count('.bed9,.rug9,.tree9,.lamp9,.picture9'),0);
 await shot(0);
 const fresh=await save();
 await tap('Магазин');await choose('bed');await tap('Следующий вариант');await shot(1);
 await tap('Показать сон');assert.equal(await count('.quilt9'),1);
 await tap('Моя комната');assert.equal(await count('.bed9'),0);assert.equal(await save(),fresh);
 await tap('Магазин');await choose('bed');await tap('Следующий вариант');await tap('Купить за 20 ♦');
 assert.equal(await count('.bed9'),0);await tap('К своим вещам');await shot(2);
 assert.equal(await count('.bed9'),0);assert.equal(await p.evaluate(()=>room9().gems),40);
 await tap('Поставить');await shot(3);assert.equal(await count('.bed9'),1);
 await tap('Магазин');await choose('finish');await tap('Следующий вариант');await tap('Моя комната');
 assert.equal(await p.locator('.space9').getAttribute('data-room24'),'-1');
 assert.equal(await p.locator('.space9').getAttribute('data-bed'),'1');
 await tap('Убрать');assert.equal(await count('.bed9'),0);await tap('Поставить');await tap('Домой');
 await tap('Одежда');await tap('Магазин');await choose('horn');await tap('Следующий вариант');await shot(4);
 await tap('Купить за 15 мон.');await tap('В примерочную');assert.equal(await count('[data-layer=horn]'),0);
 await tap('Надеть');await shot(5);assert.equal(await count('[data-layer=horn]'),1);
 const dressed=await save();
 await tap('Магазин');await choose('hat');assert.equal(await count('[data-layer=hat]'),1);
 await tap('Примерочная');assert.equal(await count('[data-layer=hat]'),0);assert.equal(await count('[data-layer=horn]'),1);
 await tap('Магазин');await choose('skin');assert(await p.locator('[data-layer=body]').getAttribute('filter'));
 assert(await p.locator('.collection32 button:disabled').count());await tap('Домой');assert.equal(await save(),dressed);
 await p.reload();assert.equal(await count('[data-layer=horn]'),1);assert.equal(await count('.bed9'),1);
 await tap('Одежда');await tap('Снять');assert.equal(await count('[data-layer=horn]'),0);
 await tap('Магазин');await choose('cape');await tap('Забрать бесплатно');await tap('В примерочную');await tap('Надеть');
 assert.equal(await p.evaluate(()=>worn8('cape')),0);
 const result=await p.evaluate(()=>{
  let tested=0;
  for(const room of [true,false]){
   open11(room?'furniture':'wardrobe-menu');tab32(true);
   const frozen=JSON.stringify(db);
   for(const x of catalog32(room).filter(x=>!x.owned)){
    pickShelf32(x.k,x.key);const {scene}=scene32();
    if(!scene.includes(sports54[x.k]?'preview54':'space9')||frozen!==JSON.stringify(db))throw Error('preview '+x.key);
    tested++
   }
  }
  return tested
 });
 assert(result>100);
 // Exercise an older profile and mutual exclusions without spending.
 await p.evaluate(()=>{db.pet6.style63={horn:0};room9().sets[1]=true;save()});
 await p.reload();await tap('Одежда');await choose('horn');await tap('Снять');
 await tap('Надеть');assert.equal(await count('[data-layer=horn]'),1);
 await choose('looks');await tap('Надеть');assert.equal(await p.evaluate(()=>room9().outfit),1);
 await tap('Магазин');await choose('premium');await tap('Примерочная');
 assert.equal(await count('[data-premium]'),0);assert.equal(await p.evaluate(()=>room9().outfit),1);
 await tap('Снять всё');assert.equal(await count('[data-layer=horn]'),0);
 assert.equal(await p.evaluate(()=>room9().outfit),null);
 assert.deepEqual(errors,[]);console.log('PASS',result,'previews, purchase vs placement, reload, cancellation and limit');
 }finally{await b.close()}
})().finally(()=>server.kill())
