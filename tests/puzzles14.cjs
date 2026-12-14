const assert=require('node:assert/strict');const P=require('../puzzles14.js');
function rng(seed){return ()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)}
for(let level=1;level<=3;level++)for(let seed=1;seed<=500;seed++){
 const m=P.maze(level,rng(seed)),route=P.solveMaze(m);assert(route);assert(route.length>=[10,15,22][level-1]);if(level>1)assert(m.budget>=route.length);let pos=0,key=false,bits=0;
 for(const cell of route){assert(P.neighbours(pos,m.n).includes(cell));assert(!m.walls.includes(cell));if(cell===m.door)assert(key);pos=cell;if(cell===m.key)key=true;if(m.relics.includes(cell))bits|=1<<m.relics.indexOf(cell)}assert.equal(pos,m.goal);assert.equal(bits,(1<<m.relics.length)-1);
 const rule=P.rule(level,rng(seed)),odd=rule.cards.map((c,j)=>P.valid(level,c)?null:j).filter(j=>j!==null);assert.deepEqual(odd,[rule.answer]);assert(new Set(rule.cards.filter((_,j)=>j!==rule.answer).map(JSON.stringify)).size>=3);
 const b=P.balance(level,rng(seed)),a=b.rows[0].sum/2,moon=b.rows[1].sum-a,gem=level===3?b.rows[2].sum-moon:0;
 assert.equal(b.answer,b.target.reduce((sum,k)=>sum+({star:a,moon,gem}[k]),0));assert.equal(new Set(b.options).size,4);assert(b.options.includes(b.answer));assert(b.options.every(n=>n>0));
}
for(let level=1;level<=3;level++){assert(P.solveMaze(P.maze(level,()=>0)));assert.equal(P.balance(level,()=>0).options.length,4)}
console.log('PASS 1500 solvable mazes, 1500 unique rule puzzles, 1500 balance puzzles, deterministic fallback');
