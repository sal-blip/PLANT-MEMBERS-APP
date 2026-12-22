import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Ticket, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { allowances, type Tier, type TokenBalance } from '@/lib/plantTokens'

function label(balance: TokenBalance | null, limited: boolean) {
  if (limited) return 'View diagnosis options'
  if (!balance) return 'Preview token plans'
  if (balance.admin_unlimited) return 'Admin · Unlimited'
  if (balance.remaining === null) return 'Diamond · Unlimited'
  if (balance.introductory) return '1 free diagnosis available'
  const total = balance.remaining + balance.purchased
  return total + (total === 1 ? ' token left' : ' tokens left')
}

export function PlantTokenBar({balance,limited}:{balance:TokenBalance|null;limited:boolean}) {
  const [pack,select] = useState(0)
  const [sample,credit] = useState<number|null>(null)
  return <Dialog onOpenChange={()=>{select(0);credit(null)}}>
    <DialogTrigger className="flex shrink-0 min-h-12 w-full items-center justify-between gap-2 rounded-xl bg-primary/5 px-3 text-left text-sm text-primary transition-colors hover:bg-primary/10">
      <span className="flex items-center gap-2 font-semibold"><Ticket className="size-4 shrink-0" aria-hidden/>Plant Helper tokens</span>
      <span className="flex items-center gap-1 text-right text-xs">{label(balance,limited)}<ChevronRight className="size-4 shrink-0" aria-hidden/></span>
    </DialogTrigger>
    <DialogContent className="max-h-[88dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl p-5">
      <DialogHeader className="text-left">
        <DialogTitle className="pr-6 font-display text-2xl">Plant Helper tokens</DialogTitle>
        <DialogDescription>{balance ? 'Your test allowance' : 'Plan preview · Your current access is unchanged.'}</DialogDescription>
      </DialogHeader>
      <div className="space-y-2 rounded-xl bg-primary/5 p-4 text-sm">
        <p className="font-semibold">One token covers a completed diagnosis.</p>
        <p>{balance?.free_try_enabled !== false && 'Every member starts with one free diagnosis.'} A failed request, a request for clearer photos or a follow-up on the same diagnosis uses no extra token.</p>
      </div>
      <div>
        <h3 className="font-semibold">Monthly allowances</h3>
        <dl className="mt-1 divide-y text-sm">
          {(Object.keys(allowances) as Tier[]).map(tier => <div key={tier} className="flex justify-between gap-2 py-2">
            <dt>{tier}{balance?.tier===tier && <span className="text-primary"> · Your plan</span>}</dt>
            <dd className="font-semibold">{tier==='Bronze' ? (balance?.free_try_enabled === false ? 'No refill' : 'Free try only') : tier==='Diamond' ? 'Unlimited' : (balance?.monthly[tier] ?? allowances[tier])+' tokens'}</dd>
          </div>)}
        </dl>
        {balance && balance.remaining !== null && balance.tier !== 'Bronze' && <p className="mt-1 text-sm">{balance.remaining} monthly tokens left{balance.introductory ? ', plus your free try' : ''}.</p>}
        <p className="mt-2 text-xs text-muted-foreground">Monthly tokens refresh on the first day of the month, Eastern time. The free try is once per member.</p>
      </div>
      {balance && <p className="text-sm">{balance.purchased} purchased tokens available</p>}
      {balance?.remaining !== null && <section className="rounded-xl border p-3 text-sm" aria-label="Token pack preview">
        <h3 className="font-semibold">Extra diagnosis tokens</h3>
        <p className="my-2 text-muted-foreground">Checkout demo only. No charge or change to your account. Prices are pending.</p>
        {sample !== null ? <div className="space-y-2">
          <p role="status">Demo balance · {sample} tokens</p>
          <Button disabled={!sample} onClick={()=>credit(Math.max(0,sample-1))}>Simulate one diagnosis</Button>
          <button className="block min-h-11 underline" onClick={()=>{credit(null);select(0)}}>Reset demo</button>
        </div> : pack ? <div className="space-y-2">
          <p>One-time pack · {pack} tokens · No subscription</p>
          <Button onClick={()=>credit(pack)}>Simulate purchase</Button>
          <button className="block min-h-11 underline" onClick={()=>select(0)}>Cancel</button>
        </div> : <div className="flex gap-2">{[5,10].map(n=><Button className="min-h-11 flex-1" key={n} variant="outline" onClick={()=>select(n)}>{n} tokens</Button>)}</div>}
      </section>}
      <p className="text-xs text-muted-foreground">Plant Points exchange is planned.</p>
      <Link className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground" to="/members/membership">Compare membership plans</Link>
    </DialogContent>
  </Dialog>
}
