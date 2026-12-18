// Shared with the Club preview. Caller must supply the signed-in user’s verified server entitlements.
export type PaidTier = 'Silver' | 'Gold' | 'Platinum' | 'Diamond'
export type PriceLink = {
  planId: string
  productPlanId: number
  offer: 'founders' | 'standard'
} & ({ tier: 'Diamond', term: 'lifetime' } | { tier: Exclude<PaidTier,'Diamond'>, term: 'year' | 'month' })

type Grant = {
  plan_id: string; product_plan_id: number; entitlement_type: string; status: string
  period_end: string | null; kind: string; interval?: string
}

// Only use the authenticated app's native entitlement list. A partial result,
// overlapping plans, or a partial ID match must never trigger another sale.
export function inspectClubPlan<T extends Grant>(grants: readonly T[], links: readonly PriceLink[], now = Date.now()) {
  type Match = { link:PriceLink; grant:T }
  const review = {review:true,match:null}
  if (!Array.isArray(grants) || grants.length >= 50 || !Number.isFinite(now)) return review
  let match: Match | null = null
  for (const grant of grants as readonly T[]) {
    if (!grant || typeof grant !== 'object') return review
    const candidates = links.filter(x => x.planId === grant.plan_id || x.productPlanId === grant.product_plan_id)
    if (!candidates.length) continue // unrelated product, e.g. a guide
    const link = candidates[0]
    if (candidates.length !== 1 || !link.planId.trim() || !Number.isSafeInteger(link.productPlanId) ||
        link.productPlanId < 1 || link.planId !== grant.plan_id || link.productPlanId !== grant.product_plan_id) return review
    if (['refunded','revoked','expired'].includes(grant.status)) continue
    if (grant.period_end != null) {
      const end=Date.parse(grant.period_end)
      if(!Number.isFinite(end))return review
      if(end<=now)continue
    }
    if (match || grant.status !== 'active' || !['access','both'].includes(grant.entitlement_type)) return review
    if (link.term === 'lifetime') {
      if (link.tier !== 'Diamond' || grant.kind !== 'lifetime') return review
    } else if (!grant.period_end || grant.kind !== 'subscription' || grant.interval !== link.term ||
               (link.offer === 'founders' && link.term !== 'year')) return review
    match = {link, grant}
  }
  return {review:false,match}
}

export function resolveClubPlan<T extends Grant>(grants: readonly T[], links: readonly PriceLink[], now = Date.now()) {
  return inspectClubPlan(grants,links,now).match
}
