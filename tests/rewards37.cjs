const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8887'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:"no-preference"}),errors=[];
 p.setDefaultTimeout(4000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8887');
 await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
 await p.waitForTimeout(260);
 assert.equal(await p.locator('.drop37').count(),1);
 await p.waitForTimeout(1100);
 await p.evaluate(()=>awardTrial7());
 await p.waitForTimeout(360);
 assert.equal(await p.locator('.drop37').count(),5);
 if(process.env.SHOT)await p.screenshot({path:'/tmp/reward37.png'});
 await p.getByRole('button',{name:'Забота',exact:true}).click();
 await p.waitForTimeout(1100);
 await p.evaluate(()=>awardTrial7());await p.waitForTimeout(100);
 assert.equal(await p.locator('.collect37').count(),0);
 await p.emulateMedia({reducedMotion:'reduce'});
 await p.evaluate(()=>{grant26('test',30);award62('bonus',0,10);home64()});
 await p.waitForTimeout(130);
 assert.deepEqual((await p.locator('.collect37 b').allTextContents()).sort(),['+15','+4']);
 assert.equal(await p.locator('.drop37').count(),0);
 await p.reload();assert.equal(await p.locator('.collect37').count(),0);
 assert.deepEqual(errors,[]);console.log('PASS rewards');
 }finally{await b.close()}
})().finally(()=>server.kill())
