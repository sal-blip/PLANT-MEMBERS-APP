import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {draft as d,mapPlans,memberPolicy} from './mapping.mjs'

assert.equal(d.mode,'draft')
assert.deepEqual(d.bindings,[])
assert.equal(d.offerings.length,11)
assert.equal(d.freeClub.paymentRequired,false)
assert.deepEqual(d.tiers.map(t=>t.name), ['Bronze','Silver','Gold','Platinum','Diamond'])
const pricing={Silver:[700,7000],Gold:[2700,27000],Platinum:[4700,47000]}
for(const tier of d.tiers){
  assert.deepEqual(memberPolicy(d.dropApp,tier.name),{entrantAccess:'free',membershipRequired:false,extraRoles:[],adjustTicketsByTier:false})
  assert.deepEqual(memberPolicy(d.clubApp,tier.name),{tier:tier.name,memberRole:'member',extraRoles:[],release:'q1'})
}
assert.throws(()=>memberPolicy(d.clubApp,'admin'))
const catalog=d.offerings.map((p,i)=>{
  assert.equal(p.enrollment,false)
  assert.deepEqual(p.extraRoles,[])
  if(p.term==='lifetime'){
    assert.equal(p.tier,'Diamond')
    assert.equal(p.renewalCents,null)
    assert.equal(p.cents,p.offer==='founders'?29700:149700)
  }else{
    const [month,year]=pricing[p.tier]
    assert.equal(p.introductory,undefined)
    assert.equal(p.renewalCents,p.cents)
    if(p.offer==='founders'){
      assert.equal(p.term,'year')
      assert.equal(p.cents,year/10)
    } else {
      assert.equal(p.offer,'standard')
      assert.equal(p.cents,p.term==='month'?month:year)
    }
  }
  return {...p,planId:'test-'+i,productPlanId:i+1,app:d.clubApp,environment:'preview',currency:'USD',billingSystem:'overskill-native',purpose:'club-membership'}
})
assert.equal(mapPlans(catalog,catalog).length,11)
assert.throws(()=>mapPlans([...catalog,catalog[0]],catalog))
for(const [tier,[month,year]] of Object.entries(pricing)){
  const choices=catalog.filter(p=>p.tier===tier)
  const founder=choices.find(p=>p.offer==='founders')
  assert.deepEqual(choices.map(p=>[p.offer,p.term,p.cents,p.renewalCents]),[
    ['founders','year',year/10,year/10],['standard','month',month,month],['standard','year',year,year]
  ])
  for(const bad of [{term:'month'},{offer:'standard'},{renewalCents:year},{introductory:{invoices:1}}]){
    assert.throws(()=>mapPlans([founder],[{...founder,...bad}]))
  }
  // Founder annual and standard monthly cost the same. Neither ID can be substituted.
  const standard=choices.find(p=>p.term==='month')
  assert.throws(()=>mapPlans([{...standard,key:founder.key}],catalog))
}
const silver=catalog.find(p=>p.key==='silver-year')
for(const bad of [{environment:'production'},{purpose:'guide'},{app:d.dropApp},{cents:700},{term:'month'},{tier:'Gold'},{currency:'EUR'},{renewalCents:700},{planId:'other'}]){
  assert.throws(()=>mapPlans([silver],[{...silver,...bad}]))
}
const db=new DatabaseSync(':memory:')
db.exec('PRAGMA foreign_keys=ON')
db.exec(readFileSync(new URL('accounts.sql',import.meta.url),'utf8'))
const create=db.prepare("INSERT INTO member_identity VALUES(?, 'test', ?)")
const link=db.prepare('INSERT INTO app_link VALUES(?,?,?)')
create.run('A','account-1'); create.run('B','account-2')
link.run('A',d.dropApp,'47'); link.run('A',d.clubApp,'97')
link.run('B',d.clubApp,'47')
assert.throws(()=>link.run('B',d.dropApp,'47'))
assert.throws(()=>link.run('A',d.clubApp,'99'))
assert.throws(()=>create.run('C','account-1'))
assert.throws(()=>link.run('C',d.dropApp,'98'))
assert.equal(db.prepare('SELECT member_id FROM app_link WHERE app_id=? AND app_user_id=?').get(d.clubApp,'97').member_id,'A')
db.close()
console.log('PASS five Club tiers, uniform free Drop access, eleven draft prices, locked annual renewals, lifetime terms, invalid bindings and member ID collisions')
