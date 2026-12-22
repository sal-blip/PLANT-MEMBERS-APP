// The v1 test ledger returns one record per daily check-in, newest first.
// Only reconstruct a preview from complete records. Never authorize spending from this view.
export const dailyPoints = 10
export const streakBonus = 30
export const ticketPrice = 100
export const purchasePoints = 100

type Day = {points:number; created_at:string; label:string}
const eastern = new Intl.DateTimeFormat('en-CA', {
  timeZone:'America/New_York', year:'numeric', month:'2-digit', day:'2-digit',
})
export function dayNumber(iso:string) {
  if (typeof iso !== 'string' || !/(Z|[+-]\d\d:\d\d)$/i.test(iso) || !Number.isFinite(Date.parse(iso))) return NaN
  const parts = eastern.formatToParts(Date.parse(iso))
  const date = ['year','month','day'].map(k=>parts.find(p=>p.type===k)?.value).join('-')
  return Date.parse(date+'T00:00:00Z') / 86400000
}

export function weeklyPoints<T extends Day>(days:T[], count:number, unread:number) {
  if (days.length !== count || unread < 0 || unread > count) return null
  let previous = -Infinity, consecutive = 0, balance = 0, unread_points = 0
  const history = []
  for (let i=days.length-1; i>=0; i--) {
    const row = days[i]
    const day = dayNumber(row?.created_at)
    if (!Number.isInteger(day) || day <= previous || row.points !== 1) return null
    consecutive = day === previous+1 ? consecutive+1 : 1
    previous = day
    const bonus = consecutive % 7 === 0
    const points = dailyPoints + (bonus ? streakBonus : 0)
    balance += points
    if (i < unread) unread_points += points
    history.push({...row, points, label:bonus ? 'Daily check-in + 30 streak bonus' : row.label})
  }
  return {history:history.reverse(), balance, unread_points, streak:consecutive}
}
