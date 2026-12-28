import {test} from 'node:test'
import assert from 'node:assert/strict'
import {redeemProduct} from './fulfillment.mjs'
const request={sku:'guide',request_id:'r',expected_points:90,expected_balance:100}
function setup(){
 const actor={member:'a',verified:true,environment:'sandbox',app:'erBlBx'}
 const catalog=new Map([['guide',{kind:'guide',product_id:'plant',points:90}]])
 let row=null,spent=0,available=100
 const orders={
  lookup:()=>row,
  reserve:quote=>{
    if(row)return row
    if(quote.points>available||quote.expected_balance!==available)throw Error('Stale')
    available-=quote.points
    return row={...quote,operation:'op1',state:'held'}
  },
  releaseIfHeld:()=>{if(row.state==='held'){row.state='released';available+=row.points}},
  finalizeIfHeld:()=>{if(row.state==='held'){row.state='fulfilled';spent+=row.points}return row.state==='fulfilled'}
 }
 const merchant={supports:()=>true,eligible:()=>true,deliverOrInspect:q=>({...q,verified:true,state:'delivered',receipt:'ok'})}
 return {actor,orders,catalog,merchant,summary:()=>[available,spent]}
}
test('unsupported, already owned and stale quotes cannot spend points',async()=>{
 const rt=setup()
 await assert.rejects(redeemProduct(rt,{...request,sku:'other'}))
 await assert.rejects(redeemProduct(rt,{...request,expected_balance:99}))
 await assert.rejects(redeemProduct(rt,{...request,expected_points:2}))
 rt.merchant.eligible=()=>false
 await assert.rejects(redeemProduct(rt,request))
 assert.deepEqual(rt.summary(),[100,0])
})
test('lost confirmation stays pending, retry verifies once, replay cannot spend again',async()=>{
 const rt=setup()
 const ok=rt.merchant.deliverOrInspect
 rt.merchant.deliverOrInspect=()=>{throw Error('timeout')}
 assert.equal((await redeemProduct(rt,request)).status,'pending')
 assert.deepEqual(rt.summary(),[10,0])
 rt.merchant.deliverOrInspect=q=>({...ok(q),member:'b'})
 assert.equal((await redeemProduct(rt,request)).status,'pending')
 assert.deepEqual(rt.summary(),[10,0])
 rt.merchant.deliverOrInspect=ok
 for(let i=0;i<2;i++)assert.equal((await redeemProduct(rt,request)).status,'fulfilled')
 assert.deepEqual(rt.summary(),[10,90])
})
test('verified rejection releases the hold',async()=>{
 const rt=setup()
 rt.merchant.deliverOrInspect=q=>({...q,verified:true,state:'rejected'})
 await assert.rejects(redeemProduct(rt,request))
 assert.deepEqual(rt.summary(),[100,0])
})
