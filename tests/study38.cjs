const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('child_process').spawn('python',['-m','http.server','8838'],{stdio:'ignore'});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(4000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto('http://127.0.0.1:8838');
 const tap=name=>p.getByRole('button',{name,exact:true}).click();
 const lesson=()=>p.evaluate(()=>open11('lesson'));
 await p.evaluate(()=>{pick6(0);home64()});await lesson();
 await tap('Русский язык');await tap('Математика');await tap('Следующий вариант');await tap('Окружающий мир');
 await tap('К подготовке · 3');await tap('Готово · выбрать порядок');
 await tap('Русский язык');await tap('Отменить последний выбор');
 await tap('Математика');await tap('Окружающий мир');await tap('Русский язык');
 await p.screenshot({path:'/tmp/order38.png'});
 await tap('Начать · Математика');
 for(const [i,next] of [[1,'Дальше · Окружающий мир'],[4,'Дальше · Русский язык'],[0,'К итогам']]){
  assert.equal(await p.evaluate(()=>current38()),i);
  await tap('Сделано');
  if(i===1){await p.reload();await lesson();assert(await p.getByText('Реши в тетради').isVisible());await p.screenshot({path:'/tmp/go38.png'})}
  await tap('Сделано');await tap(next)
 }
 await tap('Сделано');await tap('Сделано');await tap('Завершить');
 assert(await p.getByText('Уроки готовы!').isVisible());
 assert.deepEqual(await p.evaluate(()=>[...day(today).checks,used26('coins'),used26('gems')]),[true,true,true,true,true,5,10]);
 await p.reload();await lesson();assert(await p.getByText('Уроки готовы!').isVisible());
 await p.evaluate(()=>localStorage.clear());await p.reload();
 await p.setViewportSize({width:320,height:568});
 await p.evaluate(()=>{
  pick6(0);home64();open11('lesson');
  subjects6.forEach((_,i)=>toggleHome(i,true));prepare38();order38(-1);
  const order=subjects6.map((_,i)=>i).reverse();
  order.forEach(order38);start38();
  for(const i of order)for(let n=0;n<3;n++){
   if(current38()!==i||!document.body.innerText.includes(study38[i][2*n]))throw Error('wrong step '+i);
   const list=document.querySelector('.list8');if(list.scrollWidth>list.clientWidth+2)throw Error('overflow '+i);
   advance38(i,n);advance38(i,n)
  }
  for(let n=0;n<3;n++)end38(n);
  if(!route6.every(r=>day(today).checks[r.i])||used26('gems')!==10||used26('coins')!==5)throw Error('limits')
 });
 assert.deepEqual(errors,[]);console.log('PASS order, undo, reload, flow, limits')
 }finally{await b.close()}
})().finally(()=>server.kill())
