// Preview handler contract. All dependencies are private managed server lookups.
// Reuse the same decision at session mint under an atomic per-member reservation.
// A response here permits displaying checkout, never granting benefits.
import {draft,mapPlans} from './mapping.mjs'

function reply(status,body={ready:false}){
  return Response.json(body,{status,headers:{'Cache-Control':'private, no-store'}})
}
export async function checkOffer(request,rt){
  if(request.method!=='POST')return reply(405)
  if(!request.headers.get('authorization')?.startsWith('Bearer ') ||
     request.headers.get('content-type')?.split(';')[0]!=='application/json')return reply(403)
  if(rt.app!==draft.clubApp || rt.environment!==draft.environment)return reply(403)
  const input=await request.json().catch(()=>null)
  if(!input || typeof input.key!=='string'||Object.keys(input).length!==1)return reply(400)
  try{
    const account=await rt.principal(request)
    if(!account || typeof account.id!=='string' || !account.id.trim())return reply(401)
    const item=draft.offerings.find(p=>p.key===input.key)
    const config=rt.enrollment
    if(!item || !config || config.phase!==item.offer ||
      !Array.isArray(config.approved) || !config.approved.includes(item.key))return reply(403)
    const catalog=await rt.readCatalog()
    const links=mapPlans(rt.bindings,catalog)
    const link=links.find(p=>p.tier===item.tier && p.offer===item.offer && p.term===item.term)
    if(!link)return reply(403)
    const plan=catalog.find(p=>p.planId===link.planId)
    if(plan.active!==true || plan.provider!=='whop' || plan.access!==true ||
       plan.kind!==(item.term==='lifetime'?'lifetime':'subscription'))return reply(403)
    // Read current native grants from this signed request even if the
    // billing history is a little behind a purchase in another tab.
    const grants=await rt.getEntitlements(request,rt.env)
    if(!Array.isArray(grants) || grants.length>=50)return reply(503)
    const state=await rt.readBillingAccount(account.id)
    // Require an authoritative answer for this same account, including historical passes,
    // recent transactions and pending checkout attempts. Do not silently reprice a Founder.
    if(state?.app!==rt.app || state.member!==account.id || state.complete!==true ||
       !Array.isArray(state.grants) || state.grants.length>=50)return reply(503)
    if(state.existingPass!==false || state.pending!==false || state.previousMembership!==false ||
       [...grants,...state.grants].some(g=>links.some(p=>p.planId===g.plan_id || p.productPlanId===g.product_plan_id)))return reply(409)
    return reply(200,{ready:true,member:account.id,key:item.key,currency:draft.currency,
      cents:item.cents,renewalCents:item.renewalCents,term:item.term,plan:link.planId,productPlan:link.productPlanId})
  }catch{return reply(503)}
}
