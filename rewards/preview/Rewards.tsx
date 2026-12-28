import { editorHost } from '@/lib/clubCheckout'
import { PointsStore } from '@/components/PointsStore'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { dailyPoints, streakBonus, purchasePoints, ticketPrice } from '@/lib/rewardRules'
import { PLANT_DROP_HOME_URL } from '@/hooks/usePlantDrop'
import { ArrowRight, Award, BookOpen, Sprout, Ticket } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRewards } from '@/hooks/useRewards'

function EarningPlan({ completed }: { completed?: number }) {
  const progress = completed ? (completed - 1) % 7 + 1 : 0
  return (
    <section className="rounded-2xl border bg-card p-5" aria-labelledby="points-plan">
      <h2 id="points-plan" className="font-display text-xl font-semibold">A week of check-ins</h2>
      <p className="mt-2 text-sm">Earn {dailyPoints} points a day and {streakBonus} extra every seven days in a row. That’s {7*dailyPoints+streakBonus} points in one week.</p>
      <ol className="my-4 grid grid-cols-7 gap-1" aria-label="Points per day">
        {Array.from({length:7},(_,i) => (
          <li key={i} className={'rounded-lg py-2 text-center '+(i<progress ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground')}>
            <span className="block text-xs">Day {i+1}</span>
            <strong className="text-sm">+{i===6 ? dailyPoints+streakBonus : dailyPoints}</strong>
            {i<progress && <span className="sr-only"> checked in</span>}
          </li>
        ))}
      </ol>
      {completed !== undefined && <p className="mb-2 text-sm font-semibold">{progress===7 ? 'Seven days complete! Your 30-point bonus is included.' : progress+' of 7 days toward the next bonus'}</p>}
      <p className="text-sm text-muted-foreground">A new day starts at midnight Eastern. Miss a day and your streak restarts, but you keep your points.</p>
      {location.hostname!=='preview-erblbx.overskill.app' && <div className="mt-4 border-t pt-4">
        <h3 className="font-semibold">Coming soon · {purchasePoints} points per purchase</h3>
        <p className="mt-1 text-sm text-muted-foreground">Verified paid orders in the app or on our Whop store will earn points for guides and perks. Purchase points can’t be used for drawing tickets.</p>
      </div>}
    </section>
  )
}

function PlannedRewards() {
  return (
    <section aria-labelledby="reward-options" className="space-y-3">
      <h2 id="reward-options" className="font-display text-2xl font-bold">Coming soon to Rewards</h2>
      <p className="text-sm text-muted-foreground">Ticket and monthly guide redemptions are still in development.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <article className="flex flex-col rounded-2xl border border-primary/20 bg-primary/5 p-5">
          <Ticket aria-hidden className="mb-3 size-6 text-primary" />
          <h3 className="font-display text-xl font-semibold">Plant Drop bonus ticket</h3>
          <p className="mt-2 text-sm font-bold text-primary">{ticketPrice} Plant Points per ticket</p>
          <p className="mb-3 mt-2 flex-1 text-sm">Use points earned through free activities for an extra ticket in an eligible drawing. You can still enter for free without points.</p>
          <a className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline" href={PLANT_DROP_HOME_URL}>
            Visit Free Plant Drop <ArrowRight aria-hidden className="size-4" />
          </a>
        </article>
        <article className="flex flex-col rounded-2xl border bg-card p-5">
          <BookOpen aria-hidden className="mb-3 size-6 text-primary" />
          <h3 className="font-display text-xl font-semibold">Monthly plant care guide</h3>
          <p className="mt-2 text-sm font-semibold text-muted-foreground">Point cost to be announced</p>
          <p className="mb-3 mt-2 flex-1 text-sm">Choose one eligible guide each month using your points. There’s no extra charge for the guide you redeem.</p>
          <Link className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline" to="/members/courses">
            Browse the library <ArrowRight aria-hidden className="size-4" />
          </Link>
        </article>
      </div>
      <div className="rounded-2xl border bg-card p-5">
        <h3 className="font-display text-lg font-semibold">Other rewards we’re considering</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm marker:text-primary">
          <li>Printable plant care checklists</li>
          <li>Discounts on select premium guides</li>
          <li>Credit toward a membership upgrade or renewal</li>
        </ul>
      </div>
    </section>
  )
}

export default function Rewards() {
  const editor = editorHost(location.hostname)
  const test = location.hostname==='preview-erblbx.overskill.app'
  const { status, wallet, refresh, markSeen } = useRewards()
  const seen = useRef('')
  const through = wallet?.through
  const unread = wallet?.unread_points ?? 0
  const pending = wallet?.action_waiting ?? false
  useEffect(() => {
    if (!through || (unread <= 0 && !pending) || seen.current === through) return
    seen.current = through
    void markSeen(through)
  }, [through, unread, pending, markSeen])

  return (
    <main className="mx-auto max-w-3xl space-y-4">
      <h1 className="flex items-center gap-2 font-display text-3xl font-bold"><Award className="h-7 w-7 text-amber-500" /> Rewards</h1>
      {editor && <section className="garden-tile space-y-3 rounded-2xl border bg-card p-5" aria-label="Spend Plant Points">
        <h2 className="font-display text-xl font-semibold">Spend Plant Points</h2>
        <p>Try one extra Plant Helper diagnosis for 50 test points. The editor doesn’t share the test wallet. Open the Club preview and sign in to check your balance or redeem points.</p>
        <a className="inline-flex min-h-11 items-center rounded-xl bg-primary px-4 font-semibold text-primary-foreground" href="https://preview-erblbx.overskill.app/members/rewards" target="_blank" rel="noopener noreferrer">Open Rewards preview <ArrowRight className="ml-2 size-4" aria-hidden /></a>
      </section>}
      {test && (status!=='ready' || wallet?.version!==2) && <section className="rounded-2xl border bg-card p-5">
        <h2 className="font-display text-xl font-semibold">Spend Plant Points</h2>
        <p>A Plant Helper token covers one extra diagnosis. The offer opens when your test balance is verified.</p>
      </section>}
      {!editor && status === 'planned' && <div className="garden-tile rounded-2xl border bg-card p-5">
        <h2 className="font-display text-xl font-semibold">Plant Points are planned</h2>
        <p className="mt-2 text-sm text-muted-foreground">Check in each day once Rewards opens to start earning points.</p>
      </div>}
      {status === 'loading' && <p role="status">Checking your points…</p>}
      {status === 'error' && <div role="status">Rewards couldn’t load. <Button size="sm" variant="outline" onClick={() => void refresh()}>Try again</Button></div>}
      {status === 'ready' && wallet && <>
        {location.hostname==='preview-erblbx.overskill.app' && <p className="text-sm text-muted-foreground">{wallet.streak === undefined ? 'Original test balance. Full check-in history is unavailable for the streak preview.' : 'Preview balance based on your test check-ins.'}</p>}
        <section className="garden-tile rounded-2xl border bg-card p-5" aria-label="Plant Points balance">
          <p className="flex items-center gap-2 text-primary"><Sprout className="h-5 w-5" /> Plant Points</p>
          <p className="mt-1 font-display text-4xl font-bold">{wallet.balance.toLocaleString()}</p>
          {wallet.version===2 && <p className="mt-2 text-sm text-muted-foreground">{wallet.ticket_eligible} from free activities · {wallet.purchase_points} from purchases</p>}
          {wallet.daily_earned && <p className="mt-2 text-sm text-muted-foreground">You checked in today.</p>}
          {wallet.action_waiting && <p className="mt-2 text-sm font-semibold text-primary">You have a reward update to review.</p>}
        </section>
      </>}
      {status==='ready' && wallet?.version===2 && <PointsStore view="rewards" />}
      <EarningPlan completed={wallet?.daily_earned ? wallet.streak : undefined} />
      <PlannedRewards />
      {status === 'ready' && wallet && (
        <section className="garden-tile rounded-2xl border bg-card p-5" aria-labelledby="earning-history">
          <h2 id="earning-history" className="font-display text-xl font-semibold">Points activity</h2>
          {wallet.history.length === 0 ? <p className="mt-2 text-sm text-muted-foreground">Your points activity will appear here.</p> :
            <ul className="mt-2 divide-y">{wallet.history.map(award => <li key={award.id} className="flex justify-between gap-3 py-2 text-sm"><span>{award.label}</span><span className="font-semibold">{award.points > 0 ? '+' : ''}{award.points}</span></li>)}</ul>}
        </section>
      )}
    </main>
  )
}
