const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:393,height:852},hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:8901/');
 const start=await p.evaluate(()=>{
  pick6(0);tick8(0,0);home64();
  const make=affection63;window.duration=0;window.states=new Set();
  affection63=(...args)=>{const r=make(...args),m=r.move;r.move=(t,...a)=>{duration=t;m(t,...a)};return r};
  open11('care');document.querySelector('[aria-label="Ласка"]').click();
  const el=document.querySelector('[data-emotion]');
  new MutationObserver(()=>states.add(el.dataset.emotion)).observe(el,{attributes:true,attributeFilter:['data-emotion']});
  return [balance(),room9().gems]
 });
 await p.waitForSelector('[data-portrait] canvas');
 const r=await p.locator('[data-emotion]').boundingBox();
 const tick=Date.now();let next=15000;
 await p.mouse.move(r.x+r.width*.32,r.y+r.height*.30);await p.mouse.down();
 for(let i=0;Date.now()-tick<180000;i++){
  const t=i%14;
  await p.mouse.move(r.x+r.width*(.234+Math.min(t,14-t)*.024),r.y+r.height*.30);
  await p.waitForTimeout(24);
  if(i%30===0){
   const [ms,emotion,done]=await p.evaluate(()=>[duration,document.querySelector('[data-emotion]')?.dataset.emotion,db.pet6.care40.love]);
   if(ms>=next){console.log(Date.now()-tick,Math.round(ms),emotion,done);next+=15000}
   if(ms>=120000)break;
  }
 }
 await p.mouse.up();await p.waitForSelector('[data-emotion]',{state:'detached',timeout:5000});
 const result=await p.evaluate(()=>[duration,[...states],db.pet6.care40.love,[balance(),room9().gems]]);
 console.log(result,errors);
 assert(result[0]>=120000&&result[1].includes('bite')&&result[2]);assert.deepEqual(start,result[3]);assert.deepEqual(errors,[]);
 console.log('PASS real time')
 }finally{await b.close()}
})()
