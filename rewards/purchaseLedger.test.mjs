import {DatabaseSync} from 'node:sqlite'
import test from 'node:test'
import assert from 'node:assert/strict'
import {earned,reconcile,schema} from './purchaseLedger.mjs'

test('one credit per unique paid order across providers, no drawing eligibility',()=>{
  const db=new DatabaseSync(':memory:')
  db.exec(schema)
  const sale={orderKey:'a',member:'one',verified:true,source:'whop',revision:1,paidCents:700,state:'paid'}
  const apply=update=>reconcile(db,{...sale,...update})
  for(const patch of [{verified:false},{member:''},{state:'failed'},{state:'pending'},{source:'unknown'}])assert.equal(apply(patch),false)
  apply({orderKey:'free',paidCents:0})
  assert.equal(earned(db,'one').perks,0)
  assert.ok(apply({}))
  assert.equal(apply({source:'club'}),false)
  assert.equal(apply({member:'two',revision:2}),false)
  assert.equal(earned(db,'two').perks,0)
  assert.deepEqual(earned(db,'one'),{perks:100,ticketEligible:0})
  assert.ok(apply({orderKey:'b',source:'club'}))
  assert.deepEqual(earned(db,'one'),{perks:200,ticketEligible:0})
  assert.ok(apply({state:'refunded',revision:2}))
  assert.equal(apply({}),false)
  assert.deepEqual(earned(db,'one'),{perks:100,ticketEligible:0})
  assert.ok(apply({state:'disputed',revision:2,orderKey:'b'}))
  assert.equal(earned(db,'one').perks,0)
  db.close()
})

test('refund arriving first prevents a stale award and an unrelated order remains eligible',()=>{
  const db = new DatabaseSync(':memory:')
  db.exec(schema)
  const order = {orderKey:'first',member:'member',verified:true,source:'whop',revision:1,paidCents:700,state:'paid'}
  assert.ok(reconcile(db,{...order,state:'refunded',revision:2}))
  assert.equal(reconcile(db,order),false)
  assert.equal(reconcile(db,{...order,source:'club'}),false)
  assert.deepEqual(earned(db,'member'),{perks:0,ticketEligible:0})
  assert.ok(reconcile(db,{...order,orderKey:'second'}))
  assert.ok(reconcile(db,{...order,orderKey:'second',source:'club',revision:2}))
  assert.deepEqual(earned(db,'member'),{perks:100,ticketEligible:0})
  db.close()
})
