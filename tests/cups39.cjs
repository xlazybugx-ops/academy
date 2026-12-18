const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8839'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(3000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.clock.install({time:new Date('2026-12-18T12:00:00')});
 await p.goto('http://127.0.0.1:8839');
 await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
 const counts=()=>p.evaluate(()=>results39().hits.map(a=>a.length));
 assert.deepEqual(await counts(),[0,0,0,0,0,0]);
 await p.evaluate(()=>{db.weeks['2026-12-07']={extra:[],spent:0,approved:true,grades:[5,4]};db.weeks['2026-12-14']={extra:[],spent:0,approved:true,grades:[5]};
 for(let n=0;n<42;n++)day(shift('2026-09-01',n)).routines8=[[1,1,1],[1,1,1]];
 go62('parents');parent=true;render()});
 await p.getByRole('button',{name:'Четверть',exact:true}).click();await p.getByRole('button',{name:'Кубки за четверть',exact:true}).click();
 assert.deepEqual(await counts(),[6,5,0,0,0,0]);
 for(const [text,book,crown] of [['5 5 3',0,0],['4 5',1,0],['5 5',1,1]]){
  await p.fill('#marks39-0',text);await p.evaluate(()=>marks39(0));
  const c=await counts();assert.equal(c[3],book);assert.equal(c[5],crown)
 }
 await p.evaluate(()=>{day('2026-10-13').routines8=[[1,1,1],[1,1,1]];db.weeks['2026-12-07'].grades=[5,5];parent=false;room9().placed={picture:true,showcase:true,bed:true,lamp:true};save();home64()});
 assert.deepEqual(await counts(),[6,5,1,1,1,1]);
 await p.reload();assert.equal(await p.locator('.place39 img').count(),6);
 await p.locator('.case31').click();assert.equal(await p.locator('.cup39').count(),1);
 assert.deepEqual(errors,[]);console.log('PASS 6 trophies, thresholds, corrections, persistence and gallery')
 }finally{await b.close()}
})().finally(()=>server.kill())
