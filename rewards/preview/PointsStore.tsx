import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Ticket, Sprout } from 'lucide-react'
import { useRewards } from '@/hooks/useRewards'
import { useAuth, getAuthToken } from '@/lib/auth'
import { getStore, requestReward, storeHost, storeLive, RedemptionClosed, RefreshQuote, type Store, type RewardOffer, type PointPack } from '@/lib/pointsStore'
import { Button } from './ui/button'

type Props = { view:'rewards'|'helper'|'guide'; product?:string; onDelivered?:()=>void }
type Quote = { item:RewardOffer|PointPack; snapshot:Store; id:string; auth:string }
const usd=(n:number)=>(n/100).toLocaleString('en-US',{style:'currency',currency:'USD'})

export function PointsStore(props:Props) {
  const {user}=useAuth()
  return storeHost && user?.id ?
    <AccountStore {...props} member={String(user.id)} key={JSON.stringify([user.id,props.product])}/> : null
}

function AccountStore({view,member,product,onDelivered}:Props & {member:string}) {
  const {wallet,refresh}=useRewards()
  const [store,setStore]=useState<Store|null>(null)
  const [error,setError]=useState<'closed'|'unavailable'|null>(null)
  const [quote,setQuote]=useState<Quote|null>(null)
  const [working,setWorking]=useState(false)
  const [notice,setNotice]=useState('')
  const [retry,setRetry]=useState(false)
  const reading=useRef(0)
  const sending=useRef(false)
  const alive=useRef(false)
  const auth=getAuthToken() || ''
  const read=useCallback(async()=>{
    const n=++reading.current
    try {
      const value=await getStore(member,auth,AbortSignal.timeout(9000))
      if(n===reading.current){setStore(value);setError(null)}
    } catch (e) {
      if(n===reading.current){setStore(null);setError(e instanceof RedemptionClosed?'closed':'unavailable')}
    }
  },[member,auth])
  useEffect(()=>{
    alive.current=true
    void read()
    const change=()=>{void read()}
    window.addEventListener('focus',change)
    window.addEventListener('overskill:entitlement-changed',change)
    window.addEventListener('club:points-updated',change)
    return ()=>{
      alive.current=false
      ++reading.current
      window.removeEventListener('focus',change)
      window.removeEventListener('overskill:entitlement-changed',change)
      window.removeEventListener('club:points-updated',change)
    }
  },[read,wallet?.balance])
  function review(item:RewardOffer|PointPack){
    if(!store || sending.current || auth!==getAuthToken())return
    setNotice('');setRetry(false)
    setQuote({item,snapshot:store,auth,id:crypto.randomUUID()})
  }
  async function confirm(){
    if(!quote || sending.current)return
    sending.current=true;setWorking(true);setNotice('')
    try{
      const result=await requestReward(quote.snapshot,quote.item,quote.auth,quote.id)
      if(!alive.current || getAuthToken()!==quote.auth)return
      if(result.status==='checkout'){window.location.assign(result.url);return}
      if(result.status==='pending'){
        setNotice('Delivery is pending. Check this request again before placing another order.');setRetry(true)
      } else {
        setQuote(null);setRetry(false)
        setNotice('kind' in quote.item && quote.item.kind==='token' ? 'Diagnosis token added.' : 'Redemption confirmed.')
        onDelivered?.()
      }
      window.dispatchEvent(new Event('club:points-updated'))
      void refresh()
    } catch (e) {
      if(!alive.current || getAuthToken()!==quote.auth)return
      if(e instanceof RefreshQuote){
        setNotice('Your balance or offer changed. Check the current details before trying again.')
        setRetry(false);setQuote(null);void read();void refresh();return
      }
      setNotice('We couldn’t confirm this request. Check your balance or retry the same request.')
      setRetry(true);void read();void refresh()
    } finally {sending.current=false;if(alive.current)setWorking(false)}
  }

  if(!store && !quote) {
    if(view==='guide')return null
    if(error==='closed')return <section className="rounded-2xl border bg-card p-4 text-sm" role="status">
      <h2 className="font-display text-xl font-semibold">Plant Helper tokens</h2>
      <p className="mt-1">Token redemption isn’t open yet. Keep collecting Plant Points with daily check-ins.</p>
      {view==='helper' && <Link className="inline-flex min-h-11 items-center font-semibold text-primary underline" to="/members/rewards">View Rewards</Link>}
    </section>
    return error ? <div className="text-sm rounded-xl border p-4" role="status">Points store unavailable. <Button variant="link" onClick={()=>void read()}>Check again</Button></div> :
      <p className="text-sm" role="status">Checking available rewards…</p>
  }
  const visible=(store||quote!.snapshot)
  const offers=visible.offers.filter(o=>view==='guide'?o.kind==='guide' && o.product_id===product:view==='helper'?o.kind==='token':true)
  if(view==='guide' && !offers.length && !quote && !notice)return null
  const offer=quote?.item
  const costChanged=quote && (!store || (('kind' in quote.item) ?
    store.balance!==quote.snapshot.balance || !store.offers.some(o=>'kind' in quote.item && o.sku===quote.item.sku && o.points===quote.item.points && o.kind===quote.item.kind && o.product_id===quote.item.product_id) :
    !store.packs.some(p=>p.sku===quote.item.sku && p.points===quote.item.points && 'cents' in quote.item && p.cents===quote.item.cents)))
  return <section className="space-y-3 rounded-2xl border border-primary/20 bg-card p-4 text-sm" aria-label="Points store">
    <div className="flex flex-wrap items-center justify-between gap-1">
      <h2 className="font-display text-xl font-semibold">{view==='guide'?'Pay with points':view==='helper'?'Use Plant Points':'Spend Plant Points'}</h2>
      <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary"><Sprout size={16} aria-hidden/>{visible.balance.toLocaleString()} points</span>
    </div>
    {view!=='guide' && <p className="flex items-center gap-2"><Ticket aria-hidden size={17}/>{visible.tokens} extra diagnosis {visible.tokens===1?'token':'tokens'}</p>}
    {view!=='guide' && visible.offers.some(o=>o.kind==='token') && <p className="text-muted-foreground">Your first diagnosis is free. One token covers another completed diagnosis, including follow-up questions.</p>}
    {notice && <p role="status" className="font-medium">{notice}</p>}
    {quote && offer ? <div className="space-y-2 rounded-xl bg-primary/5 p-3">
      <h3 className="font-semibold">{offer.title}</h3>
      {'kind' in offer ? <p>Spend {offer.points} points? You’ll have {quote.snapshot.balance-offer.points} left. Purchase points are used first.</p> :
        <p>One-time Whop checkout · {usd(offer.cents)} USD for {offer.points} points. Purchased points cannot buy giveaway entries.</p>}
      {costChanged && !retry && <p role="status">Your balance or offer changed. Review it again.</p>}
      <div className="flex flex-wrap gap-2">
        <Button className="min-h-11" disabled={working || (!!costChanged && !retry)} onClick={()=>void confirm()}>
          {working?'Checking…':retry?'Retry same request':'kind' in offer?'Confirm redemption':'Continue to Whop'}
        </Button>
        <Button className="min-h-11" variant="outline" disabled={working} onClick={()=>{setQuote(null);setRetry(false);setNotice('');void read()}}>{retry?'Close':'Cancel'}</Button>
      </div>
    </div> : <>
      {offers.map(o=><div key={o.sku} className="flex flex-wrap items-center justify-between gap-2 border-t pt-3">
        <div><h3 className="font-semibold">{o.title}</h3><p className="text-muted-foreground">{o.points} points</p></div>
        {visible.balance>=o.points?<Button className="min-h-11" variant="outline" aria-label={'Review '+o.title} onClick={()=>review(o)}>Review</Button> :
        <p className="font-medium">{o.points-visible.balance} more points needed</p>}
      </div>)}
      {!offers.length && <p>There are no rewards available here yet.</p>}
      {view==='helper' && <Link className="inline-flex min-h-11 items-center font-semibold text-primary underline" to="/members/rewards">View points activity</Link>}
      {view!=='guide' && visible.packs.map(p=><Button className="min-h-11 w-full" variant="outline" key={p.sku} onClick={()=>review(p)}>Buy {p.points} points · {usd(p.cents)}</Button>)}
      {view==='rewards' && <>
        {!visible.orders_enabled && <p className="text-muted-foreground">Coming soon · 100 points for a new paid Founders membership. Purchase rewards are currently off.</p>}
        {!storeLive && !visible.packs.length && <p className="text-muted-foreground">Point packs aren’t available for purchase yet.</p>}
        {visible.orders_enabled && <p>Earn 100 points when we verify a new paid Founders membership bought here. Renewals, guides and point packs are excluded.</p>}
        <Link className="inline-flex min-h-11 items-center pl-5 font-semibold text-primary underline" to="/plant-helper">Open Plant Helper</Link>
      </>}
    </>}
  </section>
}
