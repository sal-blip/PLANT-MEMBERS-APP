// Presentation policy only. The managed handlers must independently enforce each access rule.
// Default the new member experience to the Club preview until server policy is deployed.
export const earlyAccessHost = (host: string) => host === 'preview-erblbx.overskill.app'
export const testerRole = 'q2_tester'

export function fullClub(context: unknown, admin: boolean) {
  if (admin === true) return true
  if (!context || typeof context !== 'object') return false
  const c = context as { roles?: unknown, is_creator?: boolean, is_team_member?: boolean }
  return c.is_creator === true || c.is_team_member === true ||
    (Array.isArray(c.roles) && (c.roles.includes('admin') || c.roles.includes(testerRole)))
}

// Only the three actual paid terms and the limited Founders offer can be mapped.
// An unrelated Whop guide, price, display name, staff role or profile never confers a tier.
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

const TIER_ORDER: PaidTier[] = ['Silver', 'Gold', 'Platinum', 'Diamond']

function upgradeGrantLive(grant: Grant, now: number) {
  if (!grant || typeof grant !== 'object') return false
  if (grant.status !== 'active' || !['access','both'].includes(grant.entitlement_type)) return false
  if (grant.period_end != null) {
    const end = Date.parse(grant.period_end)
    if (!Number.isFinite(end) || end <= now) return false
  }
  return true
}

/** An active upgrade add-on raises a member's pass without a second tier purchase. */
function upgradedTier(start: PaidTier, grants: readonly Grant[], now: number): PaidTier | null {
  let tier: PaidTier = start
  for (let step = 0; step < TIER_ORDER.length; step++) {
    const raised = grants.find((grant) => {
      const up = clubUpgrades.find((u) => u.planId === grant?.plan_id)
      if (!up || up.from !== tier) return false
      if (!upgradeGrantLive(grant, now)) return false
      return TIER_ORDER.indexOf(up.to) > TIER_ORDER.indexOf(tier)
    })
    if (!raised) break
    const up = clubUpgrades.find((u) => u.planId === raised.plan_id)
    if (!up) break
    tier = up.to
  }
  return tier === start ? null : tier
}

// Only use the authenticated app's native entitlement list. A partial result,
// overlapping plans, or a partial ID match must never trigger another sale.
export function inspectClubPlan<T extends Grant>(grants: readonly T[], links: readonly PriceLink[], now = Date.now()) {
  type Match = { link:PriceLink; grant:T }
  const review = {review:true,match:null}
  if (!Array.isArray(grants) || grants.length >= 50 || !Number.isFinite(now)) return review
  const matches: Match[] = []
  for (const grant of grants as readonly T[]) {
    if (!grant || typeof grant !== 'object') return review
    const candidates = links.filter(x => x.planId === grant.plan_id || x.productPlanId === grant.product_plan_id)
    if (!candidates.length) continue // unrelated product, e.g. a guide or an upgrade add-on
    const link = candidates[0]
    if (candidates.length !== 1 || !link.planId.trim() || !Number.isSafeInteger(link.productPlanId) ||
        link.productPlanId < 1 || link.planId !== grant.plan_id || link.productPlanId !== grant.product_plan_id) return review
    if (['refunded','revoked','expired'].includes(grant.status)) continue
    if (grant.period_end != null) {
      const end=Date.parse(grant.period_end)
      if(!Number.isFinite(end))return review
      if(end<=now)continue
    }
    if (grant.status !== 'active' || !['access','both'].includes(grant.entitlement_type)) return review
    if (link.term === 'lifetime') {
      if (link.tier !== 'Diamond' || grant.kind !== 'lifetime') return review
    } else if (!grant.period_end || grant.kind !== 'subscription' || grant.interval !== link.term ||
               (link.offer === 'founders' && link.term !== 'year')) return review
    matches.push({link, grant})
  }
  // A member who moved up holds TWO live passes — the one they started on and
  // the one they moved to. The highest pass they hold is the one they are on
  // now, so we never offer to sell them a pass they already own. Two live
  // grants for the SAME pass is still ambiguous and stays a review.
  const heldTiers = matches.map(m => m.link.tier)
  if (new Set(heldTiers).size !== heldTiers.length) return review
  let match: Match | null = matches.reduce<Match | null>((best, item) =>
    !best || TIER_ORDER.indexOf(item.link.tier as PaidTier) > TIER_ORDER.indexOf(best.link.tier as PaidTier) ? item : best, null)
  if (match) {
    const raised = upgradedTier(match.link.tier as PaidTier, grants as readonly Grant[], now)
    if (raised && raised !== match.link.tier) {
      const offer = match.link.offer
      const next = links.find(l => l.tier === raised && l.offer === offer)
      if (next) match = { link: next, grant: match.grant }
    }
  }
  return {review:false,match}
}

export function resolveClubPlan<T extends Grant>(grants: readonly T[], links: readonly PriceLink[], now = Date.now()) {
  return inspectClubPlan(grants,links,now).match
}

// Public identifiers from the native Club catalog and server-minted checkout.
// Provider receipts and URL parameters alone never grant access.
type NativePrice = PriceLink & {productId:number; externalProductId:string; cents:number}
export const clubPrices:readonly NativePrice[]=[
  {tier:'Silver', term:'year', offer:'founders', cents:700, productId:9321, externalProductId:'prod_aJwaumUbEdtJ4', planId:'plan_mm4gW6sDmJgNQ', productPlanId:11959},
  {tier:'Gold', term:'year', offer:'founders', cents:2700, productId:9328, externalProductId:'prod_6B86hYx4diE6r', planId:'plan_5q1avCbmTEF0d', productPlanId:11967},
  {tier:'Platinum', term:'year', offer:'founders', cents:4700, productId:9329, externalProductId:'prod_6uqpAmNkOIxVT', planId:'plan_8lwMQ1a2u2TiS', productPlanId:11968},
  {tier:'Diamond', term:'lifetime', offer:'founders', cents:29700, productId:9330, externalProductId:'prod_COkc9syW1pOPY', planId:'plan_gAnORhEBDopWO', productPlanId:11969},
]

// The four upgrade add-ons. Each one is the difference between the member's
// current Founders pass and the next one up, billed on its own. A member on
// Silver who adds the Gold upgrade pays $7 + $20 a year — the $27 Gold rate —
// and holds Gold benefits the moment the add-on clears.
export type UpgradePlan = { planId: string; from: PaidTier; to: PaidTier; cents: number; term: 'year' | 'lifetime' }
export const clubUpgrades: readonly UpgradePlan[] = [
  { planId: 'plan_Fp1X8EgMgozQ8', from: 'Silver', to: 'Gold', cents: 2000, term: 'year' },
  { planId: 'plan_auDyLAgQWI5d7', from: 'Gold', to: 'Platinum', cents: 2000, term: 'year' },
  { planId: 'plan_TLDV9rd35kegr', from: 'Platinum', to: 'Diamond', cents: 25000, term: 'lifetime' },
  { planId: 'plan_njZcXjxPcLLxR', from: 'Gold', to: 'Diamond', cents: 27000, term: 'lifetime' },
  // Direct skips: a member never has to buy the levels in between.
  { planId: 'plan_t1QdBeuvfNdKi', from: 'Silver', to: 'Platinum', cents: 4000, term: 'year' },
  { planId: 'plan_iWyGbtZ0wtqNc', from: 'Silver', to: 'Diamond', cents: 29000, term: 'lifetime' },
]

export function upgradePlanFor(from: PaidTier, to: PaidTier) {
  return clubUpgrades.find((u) => u.from === from && u.to === to) ?? null
}

export function isClubProduct(id:unknown,plan?:unknown){
  return clubPrices.some(row=>row.externalProductId===id || row.planId===plan) ||
    clubUpgrades.some(row=>row.planId===plan)
}