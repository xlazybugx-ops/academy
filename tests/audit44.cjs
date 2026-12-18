const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8844'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(3000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8844');
 await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
 await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
 for(const [width,height] of [[390,844],[320,568],[667,375],[844,390],[1024,768]]){
 await p.setViewportSize({width,height});
 for(const page of ['home','menu','tasks','morning','evening','lesson','subjects','quests','cups','quarter','family','family-history','console25','care','wardrobe-menu','furniture']){
 await p.evaluate(page=>open11(page),page);
 const issues=await p.evaluate(async()=>{
 const v=document.getElementById('view'),out=[];
 const buttons=[...v.querySelectorAll('button,select,input')].filter(e=>e.getClientRects().length);
 if(v.scrollWidth>innerWidth+2||buttons.some(e=>{let b=e.getBoundingClientRect();return b.left < -2||b.right>innerWidth+2}))out.push('width');
 if(buttons.some(e=>e.getBoundingClientRect().height<40))out.push('small');
 const boxes=buttons.map(e=>e.getBoundingClientRect());
 if(boxes.some((a,i)=>boxes.slice(i+1).some(b=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)))out.push('collision');
 if(innerWidth===390)for(const e of (await axe.run('#view')).violations)out.push(e.id+':'+e.nodes[0].target);
 return out
 });
 if(issues.length)errors.push([width,page,issues]);
 if(width===390||width===320)await p.screenshot({path:'/tmp/v'+width+page+'.png'})
 }}
 await p.evaluate(()=>{for(let n=0;n<6;n++)award62('limit44:'+n,0,1);open11('evening')});
 assert(await p.getByText('Все доступные монеты уже собраны').isVisible());
 assert.deepEqual(errors,[]);console.log('PASS 16 screens × 5 viewports, axe, daily cap');
 }finally{await b.close();server.kill()}
})()
