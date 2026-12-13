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
 await p.setViewportSize({width:844,height:390});
 assert.deepEqual(await p.evaluate(()=>room9().placed),{});
 await p.evaluate(()=>{pick6(1);tick8(0,0);go62('games')});
 for(let round=1;round<=7;round++){
  await p.evaluate(()=>{Trials7.start(3);for(let n=0;n<12;n++)Trials7.choose(n)});
  assert.equal(await p.evaluate(()=>room9().gems),5*round)
 }
 await p.evaluate(()=>{Trials7.exit();home64();furnish9('rug');furnish9('bed');furnish9('rug');furnish9('rug');dress8('cape',0);necklace9();sleep9()});
 await p.reload();
 assert.deepEqual(await p.evaluate(()=>[room9().gems,room9().sleep,room9().chain,room9().placed,worn8('cape')]),[15,true,true,{rug:true,bed:true},0]);
 await p.evaluate(()=>{sleep9();prize9(3);prize9(3);db.dates63=['2026-10-25','2026-12-28','2027-03-19','2027-06-01'];for(let q=1;q<=4;q++){db.pendingQuarter62={[qkey62(q)]:q===2?4.3:5};parent=true;approveQuarter62(q);parent=false}set9(1)});
 await p.reload();
 assert.deepEqual(await p.evaluate(()=>[room9().gems,room9().outfit,Object.keys(room9().sets)]),[20,1,['0','1','2','3']]);
 assert.deepEqual(errors,[]);
}finally{await browser.close()}})()
