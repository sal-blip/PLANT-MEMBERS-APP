// Dry run only. The inputs must come from an operator-approved, server-read catalogue.
// No network calls. Never infer a plan or a role from a label, amount, or user input.
import {readFileSync} from 'node:fs'
export const draft = JSON.parse(readFileSync(new URL('setup.json',import.meta.url),'utf8'))

export function mapPlans(bindings, catalog) {
  const usedKeys = new Set(), usedPlans = new Set(), usedProducts = new Set()
  return bindings.map(({key,planId,productPlanId})=>{
    const offer=draft.offerings.find(o=>o.key===key)
    const rows=catalog.filter(p=>p.planId===planId || p.productPlanId===productPlanId)
    const plan=rows[0]
    if(!offer || typeof planId!=='string' || !planId.trim() || planId.trim()!==planId ||
       !Number.isSafeInteger(productPlanId) || productPlanId<1 ||
       usedPlans.has(planId) || usedProducts.has(productPlanId) || usedKeys.has(key) ||
       rows.length!==1 || plan.planId!==planId || plan.productPlanId!==productPlanId ||
       plan.environment!==draft.environment || plan.app!==draft.clubApp || plan.currency!==draft.currency ||
       plan.purpose!=='club-membership' || plan.tier!==offer.tier ||
       plan.offer!==offer.offer || plan.introductory!=null ||
       (offer.offer==='founders' && offer.tier!=='Diamond' &&
         (plan.term!=='year' || plan.renewalCents!==plan.cents)) ||
       plan.term!==offer.term || plan.cents!==offer.cents || plan.renewalCents!==offer.renewalCents)
       throw Error('Unverified Club pricing configuration')
    usedPlans.add(planId);usedProducts.add(productPlanId);usedKeys.add(key)
    return {planId,productPlanId,tier:offer.tier,offer:offer.offer,term:offer.term}
  })
}

// One role policy for every tier. Only membership benefits vary.
// Staff permissions and release overrides are resolved separately by the app.
export function memberPolicy(app,tier='Bronze'){
  if(app===draft.dropApp)return {...draft.drop,extraRoles:[]}
  if(app!==draft.clubApp || !draft.tiers.some(t=>t.name===tier))throw Error('Unknown app or tier')
  return {tier,memberRole:draft.freeClub.memberRole,extraRoles:[],release:draft.freeClub.release}
}
