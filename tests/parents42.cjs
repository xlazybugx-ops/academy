const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8842'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(3000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8842');
 // Requires Playwright, axe-core, pngjs and pixelmatch 5.
 const {PNG}=require('pngjs'),diff=require('pixelmatch'),fs=require('fs');
 await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
 const tap=name=>p.getByRole('button',{name,exact:true}).click();
 await p.evaluate(()=>{db.settings.pin='4567';save();go62('parents')});
 const check=async name=>{
  await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))));
  const issues=await p.evaluate(async()=>{
   const page=document.querySelector('.page41');
   const out=page.scrollWidth>page.clientWidth+1?['overflow']:[];
   for(const e of document.querySelectorAll('.parents41 button')){
    const r=e.getBoundingClientRect();
    if(r.left<0||r.right>innerWidth+1||r.height<44)out.push(e.textContent)
   }
   if(innerWidth===390)for(const v of (await axe.run('.parents41')).violations)out.push([v.id,v.nodes[0].target]);
   return out
  });
  if(issues.length)errors.push([name,issues]);
  if(p.viewportSize().width===390)await p.screenshot({path:'/tmp/qa42-'+name+'.png'})
 };
 await p.setViewportSize({width:390,height:844});await check('pin');
 await p.fill('#pin','9999');await tap('Войти');assert(await p.locator('[role=alert]').isVisible());
 await p.fill('#pin','4567');await tap('Войти');
 for(const [width,height] of [[390,844],[320,568],[667,375],[1024,768]]){
  await p.setViewportSize({width,height});
  await p.reload();await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
  await p.evaluate(()=>go62('parents'));await p.fill('#pin','4567');await tap('Войти');await check('menu');
  await p.mouse.move(0,0);await p.waitForTimeout(120);const first=PNG.sync.read(await p.screenshot());
  let n=0;
  for(const name of await p.locator('.tile42 b').allTextContents()){
   await tap(name);await check('group'+n);
   for(const item of await p.locator('.row41').evaluateAll(bs=>bs.map(b=>b.firstChild.textContent))){
    await tap(item);await check('form'+n++);await tap('‹ Назад')
   }
   await tap('‹ Назад')
  }
  assert.equal(n,11);
  await p.evaluate(()=>document.fonts.ready);
  await p.mouse.move(0,0);await p.waitForTimeout(120);const last=PNG.sync.read(await p.screenshot());
  const changed=diff(first.data,last.data,null,width,height);
  if(changed)errors.push([width,changed]);
 }
 await p.setViewportSize({width:390,height:844});
 const dialogs=[];p.on('dialog',async d=>{dialogs.push(d.message());await d.dismiss()});
 await tap('Настройки');await tap('Время и цены');
 const base=await p.evaluate(()=>db.settings.base);
 await p.fill('#base','61');await tap('Сохранить');
 assert.equal(await p.evaluate(()=>db.settings.base),base);assert.equal(dialogs.length,1);
 await p.fill('#base','45');await tap('Сохранить');
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem(key)).settings.base),45);
 assert.equal(await p.locator('.page41 [role=status]').count(),1);
 await tap('‹ Назад');await tap('‹ Назад');await tap('Неделя');await tap('Оценки за неделю');
 await p.fill('#grades','6 5');await tap('Подтвердить');assert.equal(dialogs.length,2);
 await p.fill('#grades','5 4');await tap('Подтвердить');
 assert.deepEqual(await p.evaluate(()=>week(monday(today)).grades),[5,4]);
 await p.evaluate(()=>{family22().requests.push({id:'film',title:'Выбор фильма',cost:10,status:'pending',created:new Date().toISOString()});render()});
 await tap('‹ Назад');await tap('‹ Назад');await tap('Заявки');await tap('Семейные бонусы');
 await tap('Договорились');await tap('Бонус получен');
 assert.equal(await p.evaluate(()=>family22().requests[0].status),'done');
 await tap('Закрыть');assert.equal(await p.evaluate(()=>parent),false);
 console.log(JSON.stringify(errors));assert.deepEqual(errors,[]);
 console.log('PASS 4 sizes, PIN, 6 groups, 11 forms, axe and pixel comparisons')
 }finally{await b.close();server.kill()}
})()
