import { getAuthToken } from './auth'

export type RewardOffer = {sku:string; title:string; points:number; kind:'token'|'guide'|'product'; product_id?:string}
export type PointPack = {sku:string; title:string; points:number; cents:number}
export type Store = {version:1; environment?:'production'|'preview'; member:string; balance:number; ticket_eligible:number; purchase_points:number;
  tokens:number; offers:RewardOffer[]; packs:PointPack[]; orders_enabled:boolean}

const count=(v:number)=>Number.isSafeInteger(v) && v>=0
const code=(v:string)=>typeof v==='string' && /^[a-zA-Z0-9_.:-]{1,120}$/.test(v)
const good=(item:PointPack|RewardOffer)=>item && code(item.sku) && typeof item.title==='string' &&
  item.title.trim() && count(item.points) && item.points>0

export const storePreview = location.hostname==='preview-erblbx.overskill.app'
export const storeLive = ['app.houseplantclub.com','plantcare-members-community.overskill.app'].includes(location.hostname)
export const storeHost = storePreview || storeLive
export class RedemptionClosed extends Error {}
export class RefreshQuote extends Error {}
async function send(path:string,auth:string,signal:AbortSignal,data?:object) {
  if(!storeHost || !auth || getAuthToken()!==auth) throw Error('Session changed')
  const res=await fetch('/api/rewards/'+path,{cache:'no-store',redirect:'error',signal,
    headers:{Authorization:'Bearer '+auth,Accept:'application/json',...(data?{'Content-Type':'application/json'}:{})},
    ...(data?{method:'POST',body:JSON.stringify(data)}:{})})
  if (storeLive && path==='store' && (res.status===404 || (res.ok && res.headers.get('content-type')?.includes('text/html')))) throw new RedemptionClosed()
  if (data && [402,409].includes(res.status)) throw new RefreshQuote()
  if(!res.ok || !res.headers.get('content-type')?.includes('application/json')) throw Error('Unavailable')
  const value=await res.json()
  if(getAuthToken()!==auth || signal.aborted) throw Error('Session changed')
  return value
}

export async function getStore(member:string,auth:string,signal:AbortSignal):Promise<Store> {
  const s:Store=await send('store',auth,signal)
  if(!member || s?.version!==1 || s.member!==member || ![s.balance,s.ticket_eligible,s.purchase_points,s.tokens].every(count)
    || s.balance!==s.ticket_eligible+s.purchase_points || typeof s.orders_enabled!=='boolean'
    || !Array.isArray(s.offers) || !Array.isArray(s.packs) ||
    !s.offers.every(o=>good(o) && (o.kind==='token' || (['guide','product'].includes(o.kind) && code(o.product_id!))))
    || !s.packs.every(p=>good(p) && !('kind' in p) && count(p.cents) && p.cents>0)
    || new Set([...s.offers,...s.packs].map(o=>o.sku)).size!==s.offers.length+s.packs.length) throw Error('Invalid store')
  // A production debit requires a production wallet. Never use a test quote on a live host.
  if(storeLive){
    if(s.environment!=='production') throw new RedemptionClosed()
    // The managed store publishes the catalog only after fulfillment is connected.
    // Keep unknown token types out of the one-diagnosis flow.
    return {...s,offers:s.offers.filter(o=>o.kind!=='token' || o.sku==='helper-1')}
  }
  if(s.environment && s.environment!=='preview') throw Error('Invalid store environment')
  return s
}

// The server must independently verify the session, price, balance and delivery.
// A checkout return URL, including status=succeeded, never awards anything.
export async function requestReward(store:Store,item:RewardOffer|PointPack,auth:string,id:string) {
  const redeem='kind' in item
  if(storeLive && store.environment!=='production') throw new RedemptionClosed()
  if (redeem ? !store.offers.includes(item) || store.balance<item.points : !store.packs.includes(item)) throw Error('Offer unavailable')
  const result=await send(redeem?'redeem':'checkout',auth,AbortSignal.timeout(15000),{
    sku:item.sku,request_id:id,...(redeem?{expected_balance:store.balance,expected_points:item.points}:{expected_cents:item.cents})
  })
  if(result?.member!==store.member || result.sku!==item.sku || result.request_id!==id)throw Error('Mismatched confirmation')
  if(redeem){
    if(result.status==='pending')return {status:'pending'} as const
    if(result.status!=='fulfilled')throw Error('Unconfirmed')
    return {status:'fulfilled'} as const
  }
  const url=new URL(result.url)
  if(url.origin!==(storeLive?'https://whop.com':'https://sandbox.whop.com') || url.username || url.password || !url.pathname.startsWith('/checkout/'))throw Error('Invalid checkout')
  return {status:'checkout',url:url.href} as const
}
