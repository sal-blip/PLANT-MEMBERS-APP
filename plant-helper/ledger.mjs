// Local adapter for the managed handler. All actors, prior use, report IDs and
// final payment snapshots come exclusively from trusted server lookups.
import {allowances,tokenPeriod,validSettings} from './preview/src/lib/plantTokens.ts'
export const schema = `
CREATE TABLE IF NOT EXISTS helper_use(
 member TEXT NOT NULL, request TEXT NOT NULL, period TEXT NOT NULL,
 source TEXT NOT NULL, status TEXT NOT NULL, report TEXT,
 PRIMARY KEY(member,request), UNIQUE(member,report));
CREATE TABLE IF NOT EXISTS helper_pack(
 receipt TEXT PRIMARY KEY, member TEXT NOT NULL, revision INTEGER NOT NULL,
 units INTEGER NOT NULL, plan TEXT NOT NULL);
`
function tx(db,work) {
 db.exec('BEGIN IMMEDIATE')
 try { const result=work(); db.exec('COMMIT'); return result }
 catch(e){ db.exec('ROLLBACK'); throw e }
}
const id = value=>typeof value==='string' && !!value.trim() && value.trim()===value
function verify(actor) {
 if(actor?.verified!==true || actor.app!=='erBlBx' || !id(actor.member) ||
    !Object.hasOwn(allowances,actor.tier) || typeof actor.previousScan!=='boolean') throw Error('Verify membership first')
}
export function balance(db,actor,settings,now) {
 verify(actor)
 if (!validSettings(settings)) throw Error('Invalid settings')
 const {member,tier}=actor, period=tokenPeriod(now)
 const used=db.prepare(`SELECT
   count(*) FILTER(WHERE source='intro') intro,
   count(*) FILTER(WHERE source='monthly' AND period=?) monthly,
   count(*) FILTER(WHERE source='pack') pack
   FROM helper_use WHERE member=? AND status IN ('pending','done')`).get(period,member)
 const total=db.prepare('SELECT coalesce(sum(units),0) AS units FROM helper_pack WHERE member=?').get(member).units
 const admin_unlimited=actor.verifiedAdmin===true && settings.admin_unlimited
 const limit=admin_unlimited || tier==='Diamond' ? null : tier==='Bronze'?0:settings.monthly[tier]
 return {version:1,member,tier,period,admin_unlimited,monthly:settings.monthly,suggestions:settings.suggestions,
  free_try_enabled:settings.introductory,
  introductory: settings.introductory && !actor.previousScan && !used.intro,
  remaining:limit===null?null:Math.max(0,limit-used.monthly),purchased:Math.max(0,total-used.pack)}
}
export function reserve(db,actor,settings,request,now) {
 verify(actor)
 if(!id(request)) throw Error('Invalid request')
 return tx(db,()=>{
   const old=db.prepare('SELECT status,report FROM helper_use WHERE member=? AND request=?').get(actor.member,request)
   if(old) return {status:old.status,report:old.report,replay:true}
   const w=balance(db,actor,settings,now)
   const source=w.admin_unlimited?'admin':w.introductory?'intro':w.remaining===null?'unlimited':w.remaining?'monthly':w.purchased?'pack':null
   if(!source) return {status:'exhausted'}
   db.prepare("INSERT INTO helper_use VALUES(?,?,?,?,'pending',NULL)").run(w.member,request,w.period,source)
   return {status:'reserved',source}
 })
}
// Called in the trusted worker after confirming the saved report belongs to
// this member. A timeout with unknown outcome stays pending for reconciliation.
export function finish(db,actor,request,outcome) {
 verify(actor)
 return tx(db,()=>{
   const {member}=actor
   if(outcome.member!==member || !['diagnosis','needs_photo','failed','followup'].includes(outcome.kind)) throw Error('Check saved outcome')
   let report=null
   if(outcome.kind==='diagnosis'){
     if(!id(outcome.report)) throw Error('Missing saved report')
     if(!db.prepare('SELECT 1 FROM helper_use WHERE member=? AND report=?').get(member,outcome.report))report=outcome.report
   }
   return db.prepare("UPDATE helper_use SET status=?,report=? WHERE member=? AND request=? AND status='pending'")
     .run(report?'done':'released',report,member,request).changes===1
 })
}
// Do not call from a checkout return. Packs come from a private allowlist.
// A reversed pack reduces only the purchased balance, even after partial use.
export function reconcilePack(db,account,plans,event) {
 verify(account)
 const p=plans.get(event.plan)
 if(!p || !id(p.merchant) || p.merchant!==event.merchant || event.app!==account.app ||
    event.verified!==true || event.member!==account.member || !id(event.receipt) ||
    !Number.isSafeInteger(event.revision) || event.revision<0 || event.currency!=='USD' ||
    !Number.isSafeInteger(p.cents) || p.cents<=0 || p.cents!==event.originalCents ||
    !Number.isSafeInteger(p.units) || p.units<=0 || !['settled','refunded','disputed'].includes(event.status))return false
 return db.prepare(`INSERT INTO helper_pack VALUES(?,?,?,?,?)
   ON CONFLICT(receipt) DO UPDATE SET revision=excluded.revision,units=excluded.units
   WHERE excluded.revision>helper_pack.revision AND excluded.member=helper_pack.member AND excluded.plan=helper_pack.plan`)
   .run(event.receipt,account.member,event.revision,event.status==='settled'?p.units:0,event.plan).changes===1
}
