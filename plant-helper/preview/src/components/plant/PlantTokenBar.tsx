import { PointsStore } from '@/components/PointsStore'
import { storeLive } from '@/lib/pointsStore'
import { Ticket, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { allowances, type Tier, type TokenBalance } from '@/lib/plantTokens'

function label(balance: TokenBalance | null, limited: boolean) {
  if (limited) return 'View diagnosis options'
  if (!balance) return storeLive ? 'Check availability' : 'Use points'
  if (balance.admin_unlimited) return 'Admin · Unlimited'
  if (balance.remaining === null) return 'Diamond · Unlimited'
  if (balance.introductory) return '1 free diagnosis available'
  const total = balance.remaining + balance.purchased
  return total + (total === 1 ? ' token left' : ' tokens left')
}

export function PlantTokenBar({balance,limited,onDelivered}:{balance:TokenBalance|null;limited:boolean;onDelivered:()=>void}) {
  return <Dialog>
    <DialogTrigger className="flex shrink-0 min-h-12 w-full items-center justify-between gap-2 rounded-xl bg-primary/5 px-3 text-left text-sm text-primary transition-colors hover:bg-primary/10">
      <span className="flex items-center gap-2 font-semibold"><Ticket className="size-4 shrink-0" aria-hidden/>Plant Helper tokens</span>
      <span className="flex items-center gap-1 text-right text-xs">{label(balance,limited)}<ChevronRight className="size-4 shrink-0" aria-hidden/></span>
    </DialogTrigger>
    <DialogContent className="max-h-[88dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl p-5">
      <DialogHeader className="text-left">
        <DialogTitle className="pr-6 font-display text-2xl">Plant Helper tokens</DialogTitle>
        <DialogDescription>{storeLive ? 'Check your Plant Points and available extra diagnoses.' : balance ? 'Your test allowance' : 'Test points and extra tokens apply only to this preview.'}</DialogDescription>
      </DialogHeader>
      {!storeLive && <>
      <div className="space-y-2 rounded-xl bg-primary/5 p-4 text-sm">
        <p className="font-semibold">One token covers a completed diagnosis.</p>
        <p>{balance?.free_try_enabled !== false && 'The first diagnosis is free.'} A failed request, a request for clearer photos or a follow-up on the same diagnosis uses no extra token.</p>
      </div>
      <details>
        <summary className="cursor-pointer py-2 font-semibold">{balance?'Monthly allowances':'Proposed monthly allowances'}</summary>
        <dl className="mt-1 divide-y text-sm">
          {(Object.keys(allowances) as Tier[]).map(tier => <div key={tier} className="flex justify-between gap-2 py-2">
            <dt>{tier}{balance?.tier===tier && <span className="text-primary"> · Your plan</span>}</dt>
            <dd className="font-semibold">{tier==='Bronze' ? (balance?.free_try_enabled === false ? 'No refill' : 'Free try only') : tier==='Diamond' ? 'Unlimited' : (balance?.monthly[tier] ?? allowances[tier])+' tokens'}</dd>
          </div>)}
        </dl>
        {balance && balance.remaining !== null && balance.tier !== 'Bronze' && <p className="mt-1 text-sm">{balance.remaining} monthly tokens left{balance.introductory ? ', plus your free try' : ''}.</p>}
        <p className="mt-2 text-xs text-muted-foreground">{balance?'Monthly tokens refresh on the first day of the month, Eastern time.':'Monthly refills are not active in this preview. Use points for extra diagnoses after your free try.'}</p>
      </details>
      </>}
      {balance?.remaining !== null && <PointsStore view="helper" onDelivered={onDelivered} />}
      {!storeLive && <Link className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground" to="/members/membership">Compare membership plans</Link>}
    </DialogContent>
  </Dialog>
}
