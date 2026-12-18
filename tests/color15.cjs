const {chromium,webkit}=require('playwright');const {spawn}=require('node:child_process');const assert=require('node:assert/strict');const fs=require('node:fs');
(async()=>{const server=spawn('python',['-m','http.server','8846'],{stdio:'ignore'});let browser;const engine=process.env.BROWSER==='webkit'?webkit:chromium;
try{browser=await engine.launch(engine===chromium&&process.env.CHROME?{executablePath:process.env.CHROME,args:['--no-sandbox']}:{});const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'}),errors=[];p.setDefaultTimeout(5000);fs.mkdirSync('qa-color15',{recursive:true});p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});await p.goto('http://127.0.0.1:8846/');
await p.evaluate(()=>{pick6(0);tick8(0,0);journal62().openingCoins+=2000;room9().skins12={1:true,2:true,3:true,4:true};save();home64()});
// Regression is visual: saving a filter string was insufficient in WebKit.
for(let type=0;type<6;type++){
 await p.evaluate(t=>{db.pet6.type=t;db.pet6.style63={};db.pet6.equipped={};room9().outfit=null;room9().chain=false;room9().skin12=0;save();home64()},type);
 await p.evaluate(async()=>{await Promise.all(['assets/rooms/attic.webp',...Array.from(document.querySelectorAll('.model8 image'),e=>e.getAttribute('href'))].map(async src=>{const im=new Image();im.src=src;await im.decode()}))});
 const original=await p.locator('.model8').screenshot();const captures=[original];
 for(let skin=1;skin<=4;skin++){
  await p.evaluate(s=>skinChoose12(s),skin);assert.equal(await p.evaluate(()=>focus11),'home');assert.equal(await p.evaluate(()=>room9().skin12),skin);
  const body=await p.locator('.model8').screenshot();assert.equal(body.equals(original),false,'unchanged model '+type+' skin '+skin);assert(captures.every(image=>!image.equals(body)),'identical color '+type+' skin '+skin);captures.push(body);
  await p.reload();assert.equal(await p.evaluate(()=>room9().skin12),skin);assert((await p.locator('.model8').screenshot()).equals(body),'reload changed pixels');
  await p.evaluate(()=>category11('skin'));assert.equal(await p.evaluate(()=>cursor11),skin);assert.equal(await p.getByRole('button',{name:'Этот цвет выбран',exact:true}).isDisabled(),true);
  if(type===0)await p.screenshot({path:'qa-color15/skin'+skin+'.png'})
 }
 await p.evaluate(()=>skinChoose12(0));const reset=await p.locator('.model8').screenshot();if(!reset.equals(original)){fs.writeFileSync('qa-color15/fail-native-'+type+'-'+(process.env.BROWSER||'chromium')+'.png',original);fs.writeFileSync('qa-color15/fail-reset-'+type+'-'+(process.env.BROWSER||'chromium')+'.png',reset)}assert(reset.equals(original),'native color did not return '+type)
}
// All UI actions, not just direct calls: paid color -> room -> reopen active choice.
await p.evaluate(()=>{db.pet6.type=0;room9().skins12={};room9().skin12=0;home64()});const bank=await p.evaluate(()=>balance());
await p.getByRole('button',{name:'Меню',exact:true}).tap();await p.getByRole('button',{name:'Одежда',exact:true}).tap();await p.getByRole('button',{name:'Расцветки дракона',exact:true}).tap();await p.getByRole('button',{name:'Следующий вариант',exact:true}).tap();await p.getByRole('button',{name:'Купить и применить',exact:true}).tap();assert.equal(await p.evaluate(()=>balance()),bank-25);assert.equal(await p.evaluate(()=>focus11),'home');
await p.getByRole('button',{name:'Меню',exact:true}).tap();await p.getByRole('button',{name:'Одежда',exact:true}).tap();await p.getByRole('button',{name:'Расцветки дракона',exact:true}).tap();assert.equal(await p.evaluate(()=>cursor11),1);await p.evaluate(()=>skinChoose12(1));assert.equal(await p.evaluate(()=>balance()),bank-25);
// Classic palette choice must remove the custom tint rather than hide a changed type.
await p.evaluate(()=>color62(1));assert.equal(await p.evaluate(()=>db.pet6.type),1);assert.equal(await p.evaluate(()=>room9().skin12),0);assert.equal(await p.locator('[data-layer=body]').getAttribute('filter'),null);
// Previously bought generic 'pet color' is redeemed once, with no second charge.
await p.evaluate(()=>{db.pet6.type=0;const m=room9();m.skin12=0;m.skins12={};db.purchases=[{id:0,cost:25,status:'owned',week:monday(today)}];db.ledger62={openingXP:0,openingCoins:25,entries:{},purchaseOffset:0};save();go62('console')});assert.equal(await p.evaluate(()=>balance()),0);
await p.getByRole('button',{name:'Выбрать оплаченный цвет',exact:true}).tap();await p.getByRole('button',{name:'Следующий вариант',exact:true}).tap();await p.getByRole('button',{name:'Применить цвет',exact:true}).tap();assert.equal(await p.evaluate(()=>balance()),0);assert.equal(await p.evaluate(()=>room9().skin12),1);assert.equal(await p.evaluate(()=>db.purchases[0].skinRedeemed15),1);
await p.evaluate(()=>{category11('skin');open11('closet',2)});assert(await p.getByRole('button',{name:'Заработать монеты',exact:true}).isVisible());await p.getByRole('button',{name:'Заработать монеты',exact:true}).tap();assert.equal(await p.evaluate(()=>room9().skin12),1);assert.equal(await p.evaluate(()=>focus11),'tasks');
// Old generic purchase opens a choice and never charges without applying a color.
await p.evaluate(()=>{db.purchases=[];db.ledger62={openingXP:0,openingCoins:50,entries:{},purchaseOffset:0};home64();buy(0)});assert.equal(await p.evaluate(()=>balance()),50);assert.equal(await p.evaluate(()=>kind11),'skin');assert.equal(await p.evaluate(()=>db.purchases.length),0);
// Same native filter is used on the front wing layer, including the cloak case.
await p.evaluate(()=>{room9().skin12=1;db.pet6.style63={mantle:0,cape:0};home64()});assert(await p.locator('[data-layer=wing-front]').getAttribute('filter'));const clothed=await p.locator('.model8').screenshot();await p.evaluate(()=>{room9().skin12=0;render()});assert(!(await p.locator('.model8').screenshot()).equals(clothed));
await p.evaluate(()=>{db.pet6.style63={wing:0};home64()});const wing0=await p.locator('.model8').screenshot();await p.evaluate(()=>{db.pet6.style63.wing=1;render()});assert(!(await p.locator('.model8').screenshot()).equals(wing0),'wing color unchanged');
assert.deepEqual(errors,[]);console.log('PASS '+(process.env.BROWSER||'chromium')+': 24 visible recolors, native reset, reload pixels, UI apply, active picker, classic palette, paid credit, insufficient funds, front wing');
}finally{if(browser)await browser.close();server.kill()}})().catch(e=>{console.error(e);process.exitCode=1});
