const server=require('child_process').spawn('python3',['-m','http.server','8870','--bind','127.0.0.1'],{stdio:'ignore'});
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{let b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});try{
let p=await b.newPage({viewport:{width:390,height:844},hasTouch:true});p.setDefaultTimeout(4500);
let errors=[];p.on('pageerror',e=>errors.push(e.message)&&console.log(e.message));
await p.goto('http://127.0.0.1:8870');await p.evaluate(()=>{pick6(0);tick8(0,0);home64()});
const tap=name=>p.getByRole('button',{name,exact:true}).tap();
const life=async n=>p.waitForFunction(n=>!!document.querySelector('[data-life="'+n+'"]'),n);
await life('home');
for(let i=0;i<8;i++){await p.evaluate(()=>open11('menu'));await p.evaluate(()=>home64())}
await p.waitForSelector('canvas');assert.equal(await p.locator('canvas').count(),1);
await tap('Забота');await life('main');console.log('PASS home and care');
await tap('Еда · Покормить');await life('eat');
const stock=()=>p.evaluate(()=>db.pet6.kitchen58.stock.reduce((x,y)=>x+y,0));
const a=await stock();await p.locator('.rack58 button').first().tap();await life('taste');assert.equal(await stock(),a);
await p.locator('.model8').tap();await life('chew');assert.equal(await stock(),a-1);await p.locator('.pantry58 button').filter({hasText:'Назад'}).tap();console.log('PASS v66');
await tap('Душ');await life('bath');
await p.locator('.model8').focus();
for(let i=0;i<5;i++){await p.keyboard.press(i%2?'ArrowLeft':'ArrowRight');await p.waitForTimeout(35)}
await life('soap');assert.equal(await p.locator('.tub46 canvas').count(),1);
await p.locator('.tools40 button').first().tap();assert.equal(await p.locator('.tub46').count(),0);console.log('PASS v67');
await tap('Мяч');await life('play');await tap('Бросить');await life('flight');
await p.waitForFunction(()=>['basket','miss'].includes(document.querySelector('[data-life]')?.dataset.life));
await p.locator('.tools40 button').first().tap();assert.equal(await p.locator('.shot46').count(),0);console.log('PASS v68');
await p.evaluate(()=>{room9().placed.bed=true;room9().bought.bed=true;home64();sleep9()});
await p.waitForSelector('.night9 canvas');assert.equal(await p.locator('.night9 [data-layer=hat]').count(),0);
await p.evaluate(()=>sleep9());await life('wake');assert.equal(await p.locator('.sleep34').count(),0);console.log('PASS v69');
await p.evaluate(()=>open11('care'));await tap('Ласка');
const coins=await p.evaluate(()=>balance());
await p.evaluate(()=>{const m=document.querySelector('.model8');for(let i=0;i<108;i++)m.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}))});
assert.equal(await p.evaluate(()=>db.pet6.bond70.scores.head),1);
await p.reload();await p.evaluate(()=>open11('care'));await tap('Ласка');
assert.match(await p.locator('.hint40').innerText(),/макушке/);assert.equal(await p.evaluate(()=>balance()),coins);
console.log('PASS v70 persistent preference, stable balance');

assert.deepEqual(errors,[]);console.log('PASS no page errors')
}finally{await b.close()}})().finally(()=>server.kill())
