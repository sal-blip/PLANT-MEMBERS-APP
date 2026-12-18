import assert from 'node:assert/strict'
import {draft} from './mapping.mjs'
import {checkOffer} from './checkout.mjs'
const catalog=draft.offerings.map((offer,i)=>({...offer,planId:'plan_fixture'+i,productPlanId:i+1,
  currency:'USD',billingSystem:'overskill-native',purpose:'club-membership',environment:'preview',app:draft.clubApp,active:true,
  provider:'whop',access:true,kind:offer.term==='lifetime'?'lifetime':'subscription'}))
const state={app:draft.clubApp,member:'42',complete:true,existingPass:false,pending:false,previousMembership:false,grants:[]}
const rt={environment:'preview',app:draft.clubApp,bindings:catalog,readCatalog:()=>catalog,
  getEntitlements:()=>[],readBillingAccount:()=>state,principal:()=>({id:'42'}),enrollment:{phase:'founders',approved:catalog.map(p=>p.key)}}
async function check(status,overrides={},body={key:'silver-founders'}){
  const res=await checkOffer(new Request('https://club.example.test/api/club/checkout',{
    method:'POST',headers:{authorization:'Bearer fake','content-type':'application/json'},body:JSON.stringify(body)
  }),{...rt,...overrides})
  assert.equal(res.status,status)
  const result=await res.json()
  assert.equal(result.ready,status===200)
  return result
}
for(const p of catalog){
  const response=await check(200,{enrollment:{phase:p.offer,approved:[p.key]}},{key:p.key})
  assert.equal(response.plan,p.planId)
  assert.equal(response.cents,p.cents)
  assert.equal(response.renewalCents,p.renewalCents)
  assert.equal(response.term,p.term)
  await check(403,{enrollment:{phase:p.offer==='standard'?'founders':'standard',approved:[p.key]}},{key:p.key})
}
await check(403,{environment:'production'})
await check(403,{app:draft.dropApp})
await check(403,{enrollment:undefined})
await check(403,{bindings:[]})
await check(401,{principal:()=>null})
await check(503,{getEntitlements:()=>{throw Error()}})
await check(503,{getEntitlements:()=>null})
await check(503,{getEntitlements:()=>Array(50).fill({})})
await check(409,{getEntitlements:()=>[{plan_id:catalog[0].planId}]})
await check(409,{getEntitlements:()=>[{product_plan_id:catalog[1].productPlanId}]})
await check(200,{getEntitlements:()=>[{plan_id:'guide',product_plan_id:888}]})
await check(400,{},{key:'silver-founders',member:'42'})
for(const patch of [{member:'43'},{complete:false},{grants:Array(50).fill({})}])
  await check(503,{readBillingAccount:()=>({...state,...patch})})
for(const patch of [{existingPass:true},{pending:true},{previousMembership:true},{grants:[{plan_id:catalog[1].planId}]}])
  await check(409,{readBillingAccount:()=>({...state,...patch})})
await check(200,{readBillingAccount:()=>({...state,grants:[{plan_id:'guide',product_plan_id:555}]})})
for(const patch of [{active:false},{kind:'one_time'},{access:false},{provider:'other'}])
  await check(403,{readCatalog:()=>catalog.map(p=>({...p,...patch}))})
await check(503,{readCatalog:()=>catalog.map(p=>({...p,cents:1}))})
for(const billingSystem of ['whop-direct',undefined]){
  await check(503,{readCatalog:()=>catalog.map(p=>({...p,billingSystem}))})
}
console.log('PASS checkout contract for all eleven prices, phase isolation, legacy pass, account mismatch, pending and existing purchases')
const {compile,worksheet}=await import('./catalog.mjs')
const output=compile({catalog,bindings:catalog})
assert.equal(output.clubPrices.length,11)
assert.equal(output.enrollment.phase,'closed')
assert.equal(Object.keys(output.variables).length,11)
assert.equal(output.variables.VITE_PLAN_CLUB_SILVER_FOUNDERS,catalog.find(p=>p.key==='silver-founders').planId)
assert.throws(()=>compile({catalog,bindings:[]}))
assert.throws(()=>compile({catalog:catalog.map(p=>({...p,kind:'one_time'})),bindings:catalog}))
assert.equal(worksheet().trim().split('\n').length,12)
console.log('PASS offline provisioning worksheet, mapping and closed enrollment defaults')
