const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8852'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(4000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 const day=async d=>{await p.clock.setFixedTime(new Date(d+'T15:00:00'));await p.goto('http://127.0.0.1:8852')};
 const tap=name=>p.getByRole('button',{name,exact:true}).click();
 await day('2026-12-14');await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
 await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
 await tap('Меню');await tap('Мои дела');await tap('Дневник');
 for(let i=14;i<=18;i++){
  if(i!==14){await day('2026-12-'+i);await p.evaluate(()=>diary52.enter())}
  await tap('Математика');await tap('Русский язык');await tap('К оценкам · 2');
  await tap('5');
  if(i===14){
   for(const [width,height] of [[320,568],[667,375],[390,844]]){
    await p.setViewportSize({width,height});await p.screenshot({path:'/tmp/diary'+width+'.png'});
    assert(await p.locator('.pet52 svg[data-model]').isVisible());
    assert.deepEqual(await p.evaluate(async()=>(await axe.run('#view')).violations.map(v=>v.id)),[]);
   }
   await p.reload();await p.evaluate(()=>diary52.enter());
   assert.equal(await p.locator('.answers52 h2').innerText(),'Русский язык')
  }
  await tap('Без оценки');await tap('Всё верно · сохранить')
 }
 await tap('Неделя');await tap('Закрепить расписание');
 await day('2026-12-21');await p.evaluate(()=>diary52.enter());
 assert.equal(await p.locator('.answers52 h2').innerText(),'Математика');
 await tap('4');await tap('3');await p.getByText('+ оценка',{exact:true}).first().click();await tap('5');
 await tap('Всё верно · сохранить');
 await p.evaluate(()=>{db.settings.pin='4567';save();go62('parents')});
 await p.fill('#pin','4567');await tap('Войти');await tap('Неделя');await tap('Оценки за неделю');
 await p.locator('.page41 input[type=date]').fill('2026-12-18');
 assert.equal(await p.locator('#grades').inputValue(),'5 5 5 5 5');
 await tap('Подтвердить');
 assert.deepEqual(await p.evaluate(()=>results39().hits[2]),['2026-12-14']);
 await day('2027-01-11');await p.evaluate(()=>diary52.enter());await tap('Математика');
 assert.deepEqual(errors,[]);console.log('PASS diary and cup')
 }finally{await b.close();server.kill()}
})()
