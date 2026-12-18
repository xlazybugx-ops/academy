const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8841'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(3000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8841');
 await p.setViewportSize({width:320,height:568});await p.evaluate(()=>{adminEnter62();if(admin62)throw Error("PIN bypass");parent=true;adminEnter62()});
 assert(await p.evaluate(()=>age63()>0&&db.pet6.type!=null));await p.evaluate(()=>adminExit62());assert(await p.evaluate(()=>db.pet6.type==null));
 await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
 const tap=name=>p.getByRole('button',{name,exact:true}).click();
 await p.setViewportSize({width:390,height:844});
 const shot=async n=>{await p.waitForTimeout(150);await p.screenshot({path:'/tmp/p'+n+'.png'})};
 await tap('Меню');await tap('Родителям');await shot(0);
 assert.equal(await p.getByText('Открыть всё').count(),0);
 await p.locator('#pin').fill('1234');await tap('Войти');await shot(1);
 const real=await p.evaluate(()=>localStorage.getItem(key));
 await tap('Тестирование');await tap('Открыть всё');await shot(2);
 assert(await p.evaluate(()=>admin62&&!parent&&catalog32(true).concat(catalog32(false)).every(x=>x.owned)&&results39().hits.every(h=>h.length)));
 await tap('Одежда');await shot(3);
 await tap('Выйти из теста');
 assert.equal(await p.evaluate(()=>localStorage.getItem(key)),real);
 await tap('Меню');await tap('Родителям');await p.locator('#pin').fill('1234');await tap('Войти');
 await tap('Тестирование');await tap('Проверить покупки');
 await p.evaluate(()=>{room9().gems=0;economy26().purchases=[{date:today},{date:today}];open11('furniture',1)});
 await shot(4);await tap('Взять бесплатно');
 assert(await p.evaluate(()=>shelf32.receipt&&room9().gems===0));
 await p.evaluate(()=>open11('closet'));await tap('Взять бесплатно');
 await p.evaluate(()=>open11('family'));await tap('Проверить обмен');
 assert(await p.evaluate(()=>family22().requests.length===1&&room9().gems===0));
 await p.evaluate(()=>go62('games'));await shot(5);
 await p.reload();assert(await p.evaluate(()=>!admin62&&!parent&&family22().requests.length===0));
 for(const [width,height] of [[320,568],[667,375],[1180,820]]){
 await p.setViewportSize({width,height});await p.evaluate(()=>{parent=true;go62("parents")});
 await tap('Четверть');await tap('Календарь четвертей');await tap('‹ Назад');await tap('‹ Назад');await tap('Тестирование');await tap("Открыть всё");await tap("Забота");
 assert(await p.evaluate(()=>[...document.querySelectorAll(".hud7 button:not([hidden])")].every(e=>e.getBoundingClientRect().right<=innerWidth+1)));await tap("Выйти из теста");
 }
 assert.deepEqual(errors,[]);console.log('PASS parents')
 }finally{await b.close();server.kill()}
})()
