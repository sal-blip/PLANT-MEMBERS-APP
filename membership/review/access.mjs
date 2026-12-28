import {inspectClubPlan as inspect, clubPrices as offers, clubUpgrades as extras, fullClub, earlyAccessHost} from './clubRelease.ts'
import assert from 'node:assert/strict'
const expiry='2030-12-01T00:00:00Z'
const base = o=>({plan_id:o.planId,product_plan_id:o.productPlanId,interval:o.term,status:'active',period_end:o.term==='lifetime'?null:expiry,entitlement_type:'access',kind:o.term==='lifetime'?'lifetime':'subscription'})
function resolve(...gs){return inspect(gs,offers,Date.parse('2026-12-28T00:00:00Z'))}
const [s,g,p,d]=offers.map(base)
for(const o of offers) assert.equal(resolve(base(o)).match.link.tier,o.tier)
for(const add of extras){
 const held=base(offers.find(o=>o.tier===add.from)),extra={...base(add),product_plan_id:123000}
 assert.equal(resolve(held,extra).match.link.tier,add.to)
 assert.equal(resolve(extra).match,null)
}
assert.equal(resolve(s,s).review,true)
assert.equal(resolve(s,g).match.link.tier,'Gold')
assert.equal(resolve({...s,product_plan_id:g.product_plan_id}).review,true)
for(const status of ['refunded','expired','revoked'])assert.equal(resolve({...p,status}).match,null)
assert.equal(resolve({...p,period_end:'2020-01-01'}).match,null)
assert.equal(resolve({...s,plan_id:'guide',product_plan_id:98765}).match,null)
assert.equal(earlyAccessHost('app.houseplantclub.com'),false)
assert.equal(earlyAccessHost('preview-erblbx.overskill.app'),true)
for(const role of ['member','moderator','admin','q2_tester','Gold','owner'])assert.equal(fullClub({roles:[role]},false),['admin','q2_tester'].includes(role))
assert(fullClub({},true)&&fullClub({is_creator:true},false)&&fullClub({is_team_member:true},false))
console.log('PASS native grants, 6 upgrades, conflicts, refunds, role and release logic')
const extra=add=>({...base(add),product_plan_id:234567})
const a=extras.find(x=>x.from==='Silver'&&x.to==='Gold'),b=extras.find(x=>x.from==='Silver'&&x.to==='Diamond')
console.log('Observed simultaneous Silver add-ons',resolve(s,extra(a),extra(b)).match?.link.tier)
console.log('Observed standalone Diamond add-on after base expiry',resolve({...s,status:'expired'},extra(b)).match?.link.tier??'no match')
