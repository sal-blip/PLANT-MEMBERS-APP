// Server-side example for an isolated Club database. Authenticated session and
// clock come from the server, never from a POST body. This is a read model of
// points earned before redemption. It does not authorize debits.
import {dayNumber, weeklyPoints} from './rewardRules.ts'

export const schema = `
CREATE TABLE IF NOT EXISTS preview_checkins (
  member TEXT NOT NULL,
  eastern_day INTEGER NOT NULL,
  checked_at TEXT NOT NULL,
  PRIMARY KEY(member, eastern_day)
);`

export function checkIn(db, actor, now = new Date()) {
  if (actor?.verified !== true || actor.app !== 'erBlBx' || !actor.member?.trim()) {
    throw Error('Verified Club member required')
  }
  const iso = now.toISOString()
  const day = dayNumber(iso)
  const entry = db.prepare(`INSERT INTO preview_checkins VALUES(?,?,?)
    ON CONFLICT(member,eastern_day) DO NOTHING`).run(actor.member,day,iso)
  const records = db.prepare(`SELECT checked_at AS created_at, 1 AS points,
    'Daily check-in' AS label FROM preview_checkins WHERE member=?
    ORDER BY eastern_day DESC`).all(actor.member)
  const summary = weeklyPoints(records,records.length,0)
  if (!summary) throw Error('Inconsistent check-in records')
  return {newCheckIn:entry.changes===1, freePoints:summary.balance,
    streak:summary.streak, history:summary.history.slice(0,50)}
}
