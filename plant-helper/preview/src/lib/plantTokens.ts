// Separate from Plant Points, Overskill billing credits and model tokens.
export const allowances = { Bronze: 0, Silver: 10, Gold: 50, Platinum: 100, Diamond: null } as const
export type Tier = keyof typeof allowances
export const monthlyTiers = ['Silver','Gold','Platinum'] as const
export type Monthly = Record<typeof monthlyTiers[number], number>
export type HelperSettings = {
  version: 1
  revision: number
  admin_unlimited: boolean
  suggestions: boolean
  introductory: boolean
  monthly: Monthly
}
export const defaults: HelperSettings = {
  version:1, revision:0, admin_unlimited:false, suggestions:true, introductory:true,
  monthly:{ Silver:10, Gold:50, Platinum:100 },
}
export type TokenBalance = {
  version: 1
  member: string
  tier: Tier
  introductory: boolean
  remaining: number | null
  period: string
  purchased: number
  admin_unlimited: boolean
  suggestions: boolean
  monthly: Monthly
  free_try_enabled: boolean
}

const eastern = new Intl.DateTimeFormat('en-US', {
  timeZone:'America/New_York', year:'numeric', month:'2-digit',
})
export function tokenPeriod(time: number) {
  const parts=eastern.formatToParts(time)
  return ['year','month'].map(k=>parts.find(p=>p.type===k)?.value).join('-')
}
function validMonthly(m:Monthly) {
  return !!m && monthlyTiers.every(t=>Number.isSafeInteger(m[t]) && m[t]>=0 && m[t]<=100) &&
    m.Silver<=m.Gold && m.Gold<=m.Platinum
}
export function validSettings(raw:unknown):raw is HelperSettings {
  const s=raw as HelperSettings
  return !!s && s.version===1 && Number.isSafeInteger(s.revision) && s.revision>=0 &&
    typeof s.admin_unlimited==='boolean' && typeof s.suggestions==='boolean' &&
    typeof s.introductory==='boolean' && validMonthly(s.monthly)
}
export function readBalance(raw: unknown, member: string, now=Date.now()): TokenBalance | null {
  if (!raw || typeof raw !== 'object' || !member) return null
  const b = raw as TokenBalance
  if (b.version !== 1 || b.member !== member || typeof b.introductory !== 'boolean' ||
      typeof b.tier !== 'string' || !Object.prototype.hasOwnProperty.call(allowances,b.tier) || b.period !== tokenPeriod(now) ||
      !Number.isSafeInteger(b.purchased) || b.purchased < 0 || typeof b.admin_unlimited!=='boolean' ||
      typeof b.suggestions!=='boolean' || typeof b.free_try_enabled!=='boolean' || !validMonthly(b.monthly)) return null
  const cap = b.admin_unlimited || b.tier==='Diamond' ? null : b.tier==='Bronze' ? 0 : b.monthly[b.tier]
  if (cap === null ? b.remaining !== null : b.remaining === null || !Number.isSafeInteger(b.remaining) ||
    b.remaining < 0 || b.remaining > cap) return null
  return b
}
