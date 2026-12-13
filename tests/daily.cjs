// Run against a local static server on port 8800.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME,args:['--no-sandbox']}: {});
 try{
 const errors=[];
 const p=await browser.newPage({hasTouch:true});
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:8800/');
for(const [width,height] of [[667,375],[390,844],[932,430]]){
 await p.setViewportSize({width,height});await p.evaluate(()=>{localStorage.clear()});await p.reload();
 const tap=async s=>p.locator(s).first().tap();
 await tap('.pick8 button');await tap('button:text("Уроки")');await tap('.tabs8 button');await tap('.row8');
 for(let i=0;i<3;i++)await tap('.task8:not(.checked8)');
 await tap('.row8');await tap('.meal8');await tap('button:text("Одежда")');
 for(let i=0;i<4;i++){await p.locator('.tabs8 button').nth(i).tap();await tap('.row8')}
 await p.reload();
 assert.deepEqual(await p.evaluate(()=>[db.pet6.style63,balance(),db.pet6.fed,age63()]),[{cape:0,hat:0,horn:0,wing:0},3,1,1]);
 await tap('button:text("Ещё")');await tap('button:text("Мини-игры")');await tap(width<height?'#rotate63 button':'.hud7 button');await tap('button:text("Сегодня")');await tap('button:text("Утро")');await tap('.task8');await tap('.task8');assert.equal(await p.evaluate(()=>balance()),4);
}
assert.deepEqual(errors,[]);
}finally{await browser.close()}})()
