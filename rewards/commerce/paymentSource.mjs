// Private server adapter. The notification is a hint to re-read an order,
// never proof of payment. No browser request is accepted as a grant.
// Snapshots and intent lookup are injected by the merchant integration.
import {purchasePoints} from '../rewardRules.ts'

const id=x=>typeof x==='string' && /^[A-Za-z0-9._:-]{1,200}$/.test(x)
const positive=x=>Number.isSafeInteger(x)&&x>0
export async function verifiedCredit(source,paymentId) {
  if(!id(paymentId)||source.environment!=='sandbox'||source.app!=='erBlBx'||!id(source.merchant))return null
  const p=await source.retrieve(paymentId)
  if(!p || p.environment!==source.environment || p.merchant!==source.merchant ||
     p.id!==paymentId || !id(p.plan) || !id(p.product) || !positive(p.revision) ||
     !['settled','refunded','disputed','reversed'].includes(p.state) || p.currency!=='USD' ||
     !positive(p.originalCents) || !positive(p.paidCents) || !id(p.buyer))return null

  // Direct Whop orders require a verified provider-account link. Never fall
  // back to an email, redirect query or buyer-supplied Club ID.
  const item=source.catalog.get(p.plan)
  if(!item || item.product!==p.product || item.merchant!==p.merchant ||
     item.cents!==p.originalCents || !['points','order'].includes(item.kind))return null
  let member
  if(p.intent!=null){
    if(!id(p.intent))return null
    const bound=await source.intent(p.intent)
    if(!bound || bound.app!==source.app || bound.merchant!==p.merchant ||
       bound.plan!==p.plan || bound.paymentId!==paymentId || bound.buyer!==p.buyer)return null
    member=bound.member
  }else if(item.kind==='order'){
    member=await source.linkedMember(p.merchant,p.buyer)
  }
  if(!id(member))return null
  if(item.kind==='points' && (!positive(item.points) || p.paidCents<item.cents || p.quantity!==1))return null
  return {payment:paymentId,merchant:p.merchant,member,plan:p.plan,revision:p.revision,
    points:p.state==='settled' ? (item.kind==='points'?item.points:purchasePoints) : 0}
}

// For offline contract tests only. Use the managed private purchases table in
// Overskill, never deploy a second wallet or give a client write permissions.
export const schema=`CREATE TABLE IF NOT EXISTS settled_points (
  merchant TEXT NOT NULL, payment TEXT NOT NULL, member TEXT NOT NULL,
  plan TEXT NOT NULL, revision INTEGER NOT NULL, points INTEGER NOT NULL CHECK(points>=0),
  PRIMARY KEY (merchant,payment))`
export async function reconcilePayment(db,source,paymentId) {
  const row=await verifiedCredit(source,paymentId)
  if(!row)return false
  return db.prepare(`INSERT INTO settled_points VALUES(?,?,?,?,?,?)
    ON CONFLICT(merchant,payment) DO UPDATE SET revision=excluded.revision,points=excluded.points
    WHERE excluded.revision>settled_points.revision AND excluded.member=settled_points.member
    AND excluded.plan=settled_points.plan`).run(row.merchant,row.payment,row.member,row.plan,row.revision,row.points).changes===1
}
