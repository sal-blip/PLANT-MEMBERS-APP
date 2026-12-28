import {test} from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {schema,reconcilePayment} from './paymentSource.mjs'
const merchant='demo',app='erBlBx',environment='sandbox'
const snapshot={merchant,id:'pay_test',plan:'pack',product:'topup',buyer:'buyer',environment,revision:1,state:'settled',currency:'USD',paidCents:499,originalCents:499,intent:'intent',quantity:1}
function setup(){
 const db=new DatabaseSync(':memory:')
 db.exec(schema)
 const catalog=new Map([['pack',{merchant,product:'topup',cents:499,points:500,kind:'points'}],
   ['sale',{merchant,product:'guide',cents:499,kind:'order'}]])
 const source={app,merchant,environment,catalog,intent:async()=>({member:'a',merchant,buyer:'buyer',paymentId:snapshot.id,plan:'pack',app}),
   linkedMember:async()=> 'a'}
 const apply=(patch={},override={})=>reconcilePayment(db,{...source,retrieve:async()=>({...snapshot,...patch}),...override},snapshot.id)
 const total=()=>db.prepare('SELECT COALESCE(sum(points),0) n FROM settled_points').get().n
 return {apply,total}
}
test('a point pack grants face value once, no 100 point bonus, refund wins',async()=>{
 const {apply,total}=setup()
 assert.equal((await Promise.all([apply(),apply()])).filter(Boolean).length,1)
 assert.equal(total(),500)
 assert.ok(await apply({state:'refunded',revision:2}))
 assert.equal(await apply(),false)
 assert.equal(total(),0)
})
test('a direct guide sale uses only a verified link and earns 100, dispute reverses',async()=>{
 const {apply,total}=setup(), order={intent:null,plan:'sale',product:'guide'}
 assert.equal(await apply(order,{linkedMember:async()=>null}),false)
 assert.ok(await apply(order))
 assert.equal(total(),100)
 assert.equal(await apply({...order,revision:2},{linkedMember:async()=>'other'}),false)
 assert.ok(await apply({...order,revision:3,state:'disputed'}))
 assert.equal(total(),0)
})
test('free, misbound and unsupported transactions never fund a wallet',async()=>{
 const {apply,total}=setup()
 for(const patch of [{paidCents:0},{quantity:2},{originalCents:500},{plan:'other'},{merchant:'other'},{intent:null},{buyer:'other'},{currency:'CAD'},{environment:'live'},{state:'pending'}])
   assert.equal(await apply(patch),false)
 assert.equal(total(),0)
})
test('refund arriving first blocks an older settlement',async()=>{
 const {apply,total}=setup()
 assert.ok(await apply({state:'reversed',revision:3}))
 assert.equal(await apply(),false)
 assert.equal(total(),0)
})
