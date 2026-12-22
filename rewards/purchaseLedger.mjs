// Offline contract. Only a server adapter may supply a verified, reconciled
// order snapshot. Never use a browser redirect, form fields or an email match.
import {purchasePoints} from './rewardRules.ts'

export const schema = `
CREATE TABLE IF NOT EXISTS preview_order_rewards (
  order_key TEXT PRIMARY KEY,
  club_member TEXT NOT NULL,
  revision INTEGER NOT NULL,
  perk_points INTEGER NOT NULL CHECK(perk_points >= 0)
);
CREATE INDEX IF NOT EXISTS preview_reward_member ON preview_order_rewards(club_member);
`

// orderKey must represent the same purchase across checkout channels.
// revision must be the authoritative order version, not webhook arrival order.
export function reconcile(db, order) {
  const valid = v => typeof v === 'string' && v.trim().length > 0 && v.trim() === v
  if (order?.verified !== true || !valid(order.orderKey) || !valid(order.member) ||
      !['whop','club'].includes(order.source) || !Number.isSafeInteger(order.revision) ||
      order.revision < 0 || !Number.isSafeInteger(order.paidCents) || order.paidCents < 0 ||
      !['paid','refunded','disputed','reversed'].includes(order.state)) return false
  const points = order.state === 'paid' && order.paidCents > 0 ? purchasePoints : 0
  return db.prepare(`INSERT INTO preview_order_rewards VALUES(?,?,?,?)
    ON CONFLICT(order_key) DO UPDATE SET
      revision=excluded.revision, perk_points=excluded.perk_points
    WHERE excluded.club_member=preview_order_rewards.club_member
      AND excluded.revision>preview_order_rewards.revision`)
    .run(order.orderKey, order.member, order.revision, points).changes === 1
}

export function earned(db, member) {
  const {perks} = db.prepare('SELECT coalesce(sum(perk_points),0) AS perks FROM preview_order_rewards WHERE club_member=?').get(member)
  return {perks, ticketEligible:0}
}
