import { getAuthToken } from './auth'
import { storeLive } from './pointsStore'

// Membership checkout is authoritative. An optional reward lookup must never
// fail a purchase, create an entitlement or credit a member from a browser.
async function post(path:'order-intent'|'order-sync', body:Record<string,string>, member:string, auth:string) {
  if(!storeLive || !member || !auth || getAuthToken()!==auth) return
  try {
    // A Request holds the proof in its body, outside the diagnostic logger's config object.
    const request=new Request('/api/rewards/'+path, {
      method:'POST', cache:'no-store', redirect:'error', credentials:'same-origin',
      headers:{'Content-Type':'application/json',Accept:'application/json',Authorization:'Bearer '+auth},
      body:JSON.stringify(body), signal:AbortSignal.timeout(path==='order-intent'?1800:6500),
    })
    const response=await fetch(request)
    if(!response.ok || !response.headers.get('content-type')?.includes('application/json')) return
    const result=await response.json()
    if(getAuthToken()===auth && result?.member===member) return result.status
  } catch { /* Payment and reward settlement are independent. */ }
}

export async function registerOrder(member:string, auth:string, plan:string, proof:string){
  if(!proof || !plan) return
  await post('order-intent',{plan_id:plan,checkout_intent_token:proof},member,auth)
}

export async function syncOrder(member:string, auth:string, receipt:string){
  if(!/^pay_[A-Za-z0-9]+$/.test(receipt))return
  let status=await post('order-sync',{payment_id:receipt},member,auth)
  // Whop and native access can settle at different times. Never retry a purchase.
  for (const delay of [2500, 8000]) {
    if (status!=='pending') break
    await new Promise(resolve=>setTimeout(resolve,delay))
    if (getAuthToken()!==auth) return
    status=await post('order-sync',{payment_id:receipt},member,auth)
  }
  if((status==='credited' || status==='registered') && getAuthToken()===auth){
    window.dispatchEvent(new Event('overskill:entitlement-changed'))
  }
}
