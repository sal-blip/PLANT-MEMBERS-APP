import assert from 'node:assert/strict'
import {draft} from './mapping.mjs'
import {requireNativeMembership} from './native.mjs'
const request=new Request('https://example.test/private?member=other&tier=Diamond&status=succeeded')
const catalog=draft.offerings.map((o,i)=>({...o,app:draft.clubApp,environment:'preview',
  currency:'USD',purpose:'club-membership',billingSystem:'overskill-native',
  planId:'plan_test'+i,productPlanId:i+1,active:o.offer==='standard'}))
const grant=o=>({plan_id:o.planId,product_plan_id:o.productPlanId,
  status:'active',entitlement_type:'access',kind:o.term==='lifetime'?'lifetime':'subscription',
  period_end:o.term==='lifetime'?null:'2099-12-31T00:00:00Z',interval:o.term})
const silver=grant(catalog.find(o=>o.key==='silver-founders'))
const gold=grant(catalog.find(o=>o.key==='gold-month'))
const env={}
const base={app:draft.clubApp,environment:'preview',env,bindings:catalog,readCatalog:()=>catalog,
  principal:()=>({id:'signed-member'}),features:{example:['Silver','Gold','Platinum','Diamond']}}
async function test(status,list,patch={}){
  let calls=0
  const response=await requireNativeMembership(request,{...base,getEntitlements:(r,e)=>{
    assert.equal(request,r);assert.equal(env,e);return list
  },...patch},'example',verified=>{calls++;return Response.json(verified)})
  assert.equal(response.status,status)
  assert.equal(calls,status===200?1:0)
  return response.json()
}
for(const o of catalog){
  assert.deepEqual(await test(200,[grant(o)]),{member:'signed-member',tier:o.tier,offer:o.offer,term:o.term})
}
await test(200,[{...silver,cancel_at_period_end:true}])
await test(200,[{...silver,status:'expired'},gold])
await test(403,[{...silver,period_end:'2020-01-01T00:00:00Z'}])
await test(403,[{...silver,status:'refunded'}])
await test(403,[{...silver,plan_id:'guide',product_plan_id:789}])
await test(403,[])
await test(403,[silver],{features:{example:['Gold']}})
await test(403,[silver],{features:{}})
await test(401,[silver],{principal:()=>null})
await test(403,[silver],{app:draft.dropApp})
await test(403,[silver],{environment:'production'})
await test(503,[silver],{getEntitlements:()=>{throw Error()}})
await test(503,[silver],{readCatalog:()=>catalog.map(p=>({...p,billingSystem:'whop-direct'}))})
for(const grants of [[silver,gold],[silver,silver],[{...silver,interval:'month'}],
  [{...silver,product_plan_id:789}],[{...silver,status:'past_due'}],Array(50).fill(silver),null]){
  await test(503,grants)
}
console.log('PASS native feature gate, all 11 Club prices, expired and conflicting grants, guide and app isolation')

import preview from './founders-preview.json' with {type:'json'}
import {compile} from './catalog.mjs'
const config=compile(preview)
assert.equal(config.clubPrices.length,4)
assert.equal(config.clubPrices[0].tier,'Silver')
assert.equal(config.variables.VITE_PLAN_CLUB_SILVER_FOUNDERS,preview.catalog[0].planId)
assert.equal(config.enrollment.phase,'closed')
const runtime={readCatalog:()=>preview.catalog,bindings:preview.bindings}
const sample=grant(preview.catalog[0])
assert.deepEqual(await test(200,[sample],runtime),{member:'signed-member',tier:'Silver',offer:'founders',term:'year'})
await test(403,[],runtime)
await test(503,[{...sample,product_plan_id:42}],runtime)
await test(403,[sample],{...runtime,app:draft.dropApp})
assert.throws(()=>compile({...preview,catalog:[{...preview.catalog[0],renewalCents:7000}]}))
for (const plan of preview.catalog) {
  const sample=grant(plan)
  const member=await test(200,[sample],runtime)
  assert.equal(member.tier,plan.tier)
  assert.equal(member.offer,'founders')
  assert.equal(member.term,plan.tier==='Diamond'?'lifetime':'year')
  await test(403,[{...sample,status:'refunded'}],runtime)
  await test(503,[{...sample,kind:'one_time'}],runtime)
  await test(503,[{...sample,product_plan_id:0}],runtime)
}
await test(503,preview.catalog.map(grant),runtime)
console.log('PASS four Founders mappings with simulated grants, annual renewals and lifetime access')
