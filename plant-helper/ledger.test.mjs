import {DatabaseSync} from 'node:sqlite'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {defaults,readBalance} from './preview/src/lib/plantTokens.ts'
import {schema,reserve,balance,finish,reconcilePack} from './ledger.mjs'
function setup(){
 const db=new DatabaseSync(':memory:')
 db.exec(schema)
 return db
}
const now=Date.parse('2027-02-01T04:59:59Z')
const m={app:'erBlBx',verified:true,previousScan:false,tier:'Bronze',member:'a'}
for(const [tier,cap] of [['Bronze',0],['Silver',10],['Gold',50],['Platinum',100],['Diamond',null]])test(tier+' allowances, duplicate, overlap and month boundary',()=>{
 const db=setup(), actor={...m,tier}
 const run=k=>reserve(db,actor,defaults,k,now)
 const get=()=>balance(db,actor,defaults,now)
 assert.deepEqual(readBalance(get(),'a',now),get())
 assert.equal(run('start').source,'intro')
 assert.equal(run('start').replay,true)
 assert.equal(get().introductory,false)
 finish(db,actor,'start',{member:'a',kind:'diagnosis',report:'report'})
 for(let i=0;i<(cap??101);i++) assert.equal(run('n'+i).status,'reserved')
 assert.equal(run('end').status,cap===null?'reserved':'exhausted')
 const next=balance(db,actor,defaults,now+1000)
 assert.equal(next.remaining,cap)
 assert.equal(next.introductory,false)
 db.close()
})
test('known failures, photo requests, repeated reports and verified follow-ups',()=>{
 const db=setup()
 for(const kind of ['failed','needs_photo','followup','diagnosis']){
   assert.equal(reserve(db,m,defaults,kind,now).source,'intro')
   const outcome={member:'a',kind,report:'r'}
   finish(db,m,kind,outcome)
   assert.equal(finish(db,m,kind,outcome),false)
 }
 const silver={...m,tier:'Silver'}
 reserve(db,silver,defaults,'same',now)
 finish(db,silver,'same',{kind:'diagnosis',report:'r',member:'a'})
 assert.equal(balance(db,silver,defaults,now).remaining,10)
 db.close()
})
test('existing use, account isolation and revocation of admin authority',()=>{
 const db=setup(), actor={...m,previousScan:true}, s={...defaults,admin_unlimited:true}
 assert.throws(()=>reserve(db,{...actor,verified:false},s,'k',now))
 assert.equal(reserve(db,actor,s,'k',now).status,'exhausted')
 assert.equal(reserve(db,{...actor,verifiedAdmin:true},s,'k',now).source,'admin')
 assert.equal(reserve(db,actor,s,'q',now).status,'exhausted')
 assert.equal(reserve(db,{...m,member:'b'},s,'q',now).source,'intro')
 db.close()
})
test('one verified test pack, duplicate receipt and early or late refund',()=>{
 const db=setup(), actor={...m,previousScan:true}
 const plans=new Map([['test',{units:5,cents:123,merchant:'sandbox'}]])
 const event={verified:true,app:m.app,plan:'test',receipt:'p',merchant:'sandbox',originalCents:123,revision:2,status:'settled',currency:'USD',member:'a'}
 const apply=o=>reconcilePack(db,actor,plans,{...event,...o})
 for(const data of [{member:'b'},{verified:false},{originalCents:1},{merchant:'other'},{plan:'other'}])assert.equal(apply(data),false)
 assert.ok(apply({}))
 assert.equal(apply({}),false)
 assert.equal(reserve(db,actor,defaults,'q',now).source,'pack')
 assert.equal(balance(db,actor,defaults,now).purchased,4)
 assert.ok(apply({revision:3,status:'refunded'}))
 assert.equal(apply({}),false)
 assert.ok(apply({receipt:'early',revision:4,status:'refunded'}))
 assert.equal(apply({receipt:'early'}),false)
 assert.equal(balance(db,actor,defaults,now).purchased,0)
 db.close()
})
