// Preview worker adapter. Install only in server code. The runtime, approved
// feature keys and plan bindings must come from the server, never the browser.
import {draft,mapPlans} from './mapping.mjs'
import {inspectClubPlan} from './nativeAccess.ts'

function denied(status){
  return Response.json({error:status===503?'Membership verification unavailable':
    status===401?'Sign in required':'Membership access required'},
    {status,headers:{'Cache-Control':'private, no-store'}})
}

// Wrap an existing handler AFTER its ordinary release, role and ownership checks.
// Evaluates the current membership for this request, including scheduled cancellations.
export async function requireNativeMembership(request,rt,feature,handler){
  if(rt.environment!=='preview'||rt.app!==draft.clubApp)return denied(403)
  const tiers=Object.hasOwn(rt.features??{},feature) && rt.features[feature]
  if(!Array.isArray(tiers)||!tiers.length)return denied(403)
  let verified
  try{
    const account=await rt.principal(request)
    if(!account || typeof account.id!=='string'||!account.id.trim())return denied(401)
    // Keep approved historical IDs when closing new Founders enrollment.
    const links=mapPlans(rt.bindings,await rt.readCatalog())
    const grants=await rt.getEntitlements(request,rt.env)
    const {review,match}=inspectClubPlan(grants,links)
    if(review)return denied(503)
    if(!match || !tiers.includes(match.link.tier))return denied(403)
    verified={member:account.id,tier:match.link.tier,offer:match.link.offer,term:match.link.term}
  }catch{return denied(503)}
  return handler(verified)
}
