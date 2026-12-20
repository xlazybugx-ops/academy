const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
const out=process.env.FRAMES||'/tmp/frames701';
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:300,height:326}});
 p.setDefaultTimeout(5000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:8901');
 await p.evaluate(()=>{pick6(0);tick8(0,0);open11('menu');
 document.body.insertAdjacentHTML('beforeend','<div id="frame701" style="position:fixed;inset:0;background:#51334f;z-index:99999"></div>')});
 const states=['idle','touch','curious','enjoy','purr','happy','nuzzle','ear','tickle','sleepy','enough','bite'];
 for(const eye of [true,false])for(let i=0;i<6;i++)for(let g=0;g<(eye?1:4);g++){
 await p.evaluate(([i,g])=>{
 const c=document.querySelector('#frame701');window.rig?.destroy();
 c.innerHTML=dragon8(i,false,[{},{hat:0,wing:2,cape:1},{horn:1,wing:3,mantle:0,outfit:1},{hat:1,outfit:0,wing:0,cape:2}][g]);
 c.firstChild.style.cssText='width:100%;height:100%';
 window.rig=affection63(c,i,null,false,{manual:true})
 },[i,g]);
 await p.waitForFunction(()=>document.querySelector('#frame701 [data-fallback]').style.display==='none');
 for(let s=0;s<(eye?9:12);s++)for(let j=0;j<(eye?9:11);j++){
 const res=await p.evaluate(([eye,state,s,j])=>{
 if(eye)rig.preview(0,Array(10).fill(0),{closed:[0,.1,.25,.4,.55,.7,.85,.95,1][s],x:j%3-1,y:Math.floor(j/3)-1});
 else rig.sample(j*.1,state);
 const mesh=rig.driver.mesh;
 return [document.querySelector('#frame701 svg').dataset.emotion,mesh.areas.every(a=>a>0)]
 },[eye,states[s],s,j]);
 assert(res[1]);if(!eye)assert.equal(res[0],states[s]);
 await p.screenshot({path:out+'/'+(eye?'eye':'pose')+[i,g,String(s).padStart(2,'0'),String(j).padStart(2,'0')].join('-')+'.png',...(eye?{clip:{x:32,y:76,width:112,height:90}}:{})})
 }
 console.log(eye?'eyes':'poses',i,g,errors.length);
 }
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
