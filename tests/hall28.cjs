const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8882'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({reducedMotion:'reduce'}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8882');
 await p.evaluate(()=>{pick6(0);tick8(0,0);journal62().openingCoins+=2000;home64()});
 await p.evaluate(()=>open11('room24',0));
 const baseline=await p.evaluate(()=>JSON.stringify(db));
 assert.equal(await p.evaluate(()=>roomDesign24().theme),-1);
 for(let i=0;i<9;i++){
  assert.equal(await p.locator('.space9').getAttribute('data-room24'),String(i));
  await p.getByRole('button',{name:'Следующий вариант'}).click();
 }
 assert.equal(await p.evaluate(()=>JSON.stringify(db)),baseline);
 await p.evaluate(()=>{turn32(-1);buy32(shelf32.key);if(roomDesign24().theme!==-1)throw Error('automatic change');tab32(false);use32(shelf32.key);use32(shelf32.key);use32(shelf32.key)});
 await p.reload();
 assert.deepEqual(await p.evaluate(()=>[roomDesign24().theme,purchases26()]),[8,1]);
 for(const [width,height] of [[390,844],[320,568],[667,375],[1180,820]]){
  await p.setViewportSize({width,height});
  for(let i=4;i<=8;i++)for(let n=0;n<4;n++)for(const sleep of [false,true]){
   const result=await p.evaluate(async({i,n,sleep})=>{
    const room=room9();room.sleep=sleep;room.placed={};
    for(const k of ['rug','picture','lamp','plant','bed'])room.placed[n?k+'24_'+(n-1):k]=true;
    roomDesign24().theme=i;open11('home');
    const scene=document.querySelector('.space9'),rect=s=>scene.querySelector(s).getBoundingClientRect();
    const bg=getComputedStyle(scene,':before').backgroundImage;
    const img=new Image();img.src='assets/rooms/hall-'+i+'.webp';await img.decode();
    const box=scene.getBoundingClientRect(),floor=box.y+box.height*.695;
    return bg.includes('hall-'+i+'.webp') && img.naturalWidth>=1200 && rect('.bed9').bottom>floor && rect('.model8').bottom<=box.bottom && rect('.picture9').right<box.width*.60 && (sleep||rect('.tree9').bottom>=floor)
   },{i,n,sleep});
   assert(result,JSON.stringify({width,i,n,sleep}));
   if(process.env.SHOTS&&width===390&&!n&&!sleep)await p.screenshot({path:'/tmp/hall'+i+'.png'});
  }
 }
 assert.deepEqual(errors,[]);console.log('PASS 160 room states, 9 store previews and original finish, saved purchase and reuse');
 }finally{await b.close()}
})().finally(()=>server.kill());
