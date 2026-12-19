const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8840'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({hasTouch:true,reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(3000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8840');
 await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
 const tap=name=>p.getByRole('button',{name,exact:true}).click();
 await p.setViewportSize({width:390,height:844});
 await tap('Забота');
 const dragon=p.locator('.model8');
 const shot=async n=>{await p.waitForTimeout(300);await p.screenshot({path:'/tmp/care'+n+'.png'})};
 await shot(0);
 await tap('Еда · Покормить');await shot(3);
 await p.getByText('Яблоко',{exact:true}).dragTo(dragon);
 assert.equal(await p.evaluate(()=>db.pet6.care40.bites),1);
 for(const item of ['Ягоды','Булочка']){await tap(item);await dragon.click()}
 assert(await p.evaluate(()=>db.pet6.meal8===today));
 await tap('Душ');await tap('Губка');await p.waitForTimeout(400);assert.equal(await p.locator('progress').evaluate(e=>e.value),0);
 for(const name of ['Губка','Душ','Полотенце'])await require('./stroke47.cjs')(p,name,true,name==='Душ');
 await p.locator('.tub46').waitFor({state:'detached'});
 assert.equal(await p.locator('.brush46,.suds46,.rain46,.ghost40').count(),0);
 await tap('Ласка');for(let i=0;i<3;i++)await dragon.click();assert(!await p.evaluate(()=>db.pet6.care40.love));
 await dragon.evaluate(e=>{for(let i=0;i<110;i++)e.dispatchEvent(new KeyboardEvent('keydown',{key:i%2?'ArrowLeft':'ArrowRight'}))});await tap('Готово ✓');
 await tap('Мяч');await shot(2);for(const side of ['Вправо','Влево','Вправо']){
  await tap(side);await tap(side);await tap('Бросить');await p.waitForTimeout(250)
 }
 await p.reload();await tap('Забота');
 assert(await p.evaluate(()=>{let s=db.pet6.care40;return s.clean&&s.love&&s.play&&s.bites===3}));
 for(const [width,height] of [[320,568],[844,390]]){await p.setViewportSize({width,height});await shot(width);assert(await p.evaluate(()=>{const a=document.querySelector('.careDock49').getBoundingClientRect();return [...document.querySelectorAll('.careDock49 button')].every(b=>b.getBoundingClientRect().top>=a.top&&b.getBoundingClientRect().right<=a.right)&&(innerWidth>innerHeight?a.width<=innerWidth*.42:a.height<innerHeight*.28)}))}
 assert.deepEqual(errors,[]);console.log('care ok')
 }finally{await b.close();server.kill()}
})()
