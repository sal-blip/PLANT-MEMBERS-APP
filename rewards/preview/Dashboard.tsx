import { useRewards } from '@/hooks/useRewards'
import { CardPlaceholder } from '@/components/CardPlaceholder'
import { useClubPlan } from '@/hooks/useClubPlan'
import { LaunchMembership } from '@/components/ClubOffer'
import { MoveUpWhenReady, DiamondRenewal } from '@/components/MoveUpWhenReady'
import { PlantPager } from '@/components/PlantPager'
import { PlantDropCard } from '@/components/launch/PlantDropCard'
import { GardenWeather } from '@/components/launch/GardenWeather'
import { ContinueCard } from '@/components/ContinueCard'
import { CommunityWindow } from '@/components/launch/CommunityWindow'
import { ShopWindow } from '@/components/launch/ShopWindow'
import { useClubPreferences, savePreference } from '@/lib/club-preferences'
import { useAuth } from '@/lib/auth'
import { useNavigate, Link } from 'react-router-dom'
import { Users, ArrowRight, X, Award } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useMembersConfig } from '@/hooks/useMembersConfig'
import { HolidayBar } from '@/components/founders/HolidayBar'
import { PushHealthBanner } from '@/components/PushHealthBanner'
import { WelcomeTour } from '@/components/founders/WelcomeTour'

export default function Dashboard() {
  const current = useClubPlan()
  const {wallet,status:rewardStatus}=useRewards()
  const { settings } = useMembersConfig()
  const navigate = useNavigate()
  const { user, loading } = useAuth()
  const { values, status } = useClubPreferences(user?.id)
  const waiting = loading || (!!user?.id && status === 'loading')
  const checkingPlan = current.founder.authLoading || !current.founder.resolved ||
    (current.entitlement.isLoading && !current.entitlement.resolved)
  const bannerKey = JSON.stringify([settings.banner_title,settings.banner_subtitle])
  const bannerDismissed = status !== 'ready' || values.banner_hidden === bannerKey
  const dismissBanner = () => {
    if (user?.id) void savePreference(user.id,{ banner_hidden:bannerKey })
  }

  const goBannerLink = () => {
    const link = (settings.banner_link || '').trim()
    if (!link) return
    if (link.startsWith('/')) navigate(link)
    else if (/^https:\/\//i.test(link)) window.open(link, '_blank', 'noopener,noreferrer')
  }

  const showBanner = settings.banner_enabled !== false && !bannerDismissed && !!(settings.banner_title || settings.banner_subtitle)

  return (
    <div className="club-launch grid min-w-0 grid-cols-1 gap-4">
      <h1 className="sr-only">Launch Pad</h1>
      {waiting ? <CardPlaceholder slot="weather-slot" label="Loading Plant Weather" /> : <GardenWeather memberId={user?.id} />}
      <PlantDropCard />
      {rewardStatus!=='planned' && <Link to="/members/rewards" className="garden-tile flex min-h-20 items-center gap-3 rounded-2xl border bg-card px-4 py-3 shadow-sm focus-visible:ring-2 focus-visible:ring-ring">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300"><Award aria-hidden className="size-6"/></span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-lg font-bold">{wallet ? wallet.balance.toLocaleString()+' Plant Points' : 'Plant Points'}</span>
          <span className="block text-sm text-muted-foreground">{wallet ? (wallet.daily_earned ? 'Checked in today' : 'View activity') +
            (wallet.streak ? ' · '+wallet.streak+'-day streak' : '') : rewardStatus==='loading' ? 'Checking your points…' : 'Open Rewards to try again'}</span>
        </span>
        <ArrowRight aria-hidden className="size-5 shrink-0"/>
      </Link>}
      {waiting ? <CardPlaceholder slot="pager-slot" label="Loading Plant Pager" /> : user?.id != null && <PlantPager key={user.id} memberId={String(user.id)}/>}
      <WelcomeTour />
      <PushHealthBanner inline />
      <HolidayBar />
      <CommunityWindow />
      <ContinueCard />
      {checkingPlan && !current.problem && !current.match && !current.pass && !current.pending && !current.review
        ? <CardPlaceholder slot="plan-slot" label="Checking your membership" />
        : <LaunchMembership current={current} />}
      <ShopWindow />

      {/* Community invitation configured in the member settings. */}
      {showBanner && (
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 rounded-xl border border-border bg-card px-3 py-2 shadow-sm">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Users className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="break-words font-medium">{settings.banner_title}</p>
            {settings.banner_subtitle && (
              <p className="break-words text-sm text-muted-foreground">{settings.banner_subtitle}</p>
            )}
          </div>
          {settings.banner_button_label && (
            <Button size="sm" onClick={goBannerLink} className="col-span-2 col-start-2 row-start-2 h-auto min-h-9 max-w-full justify-self-start whitespace-normal py-1 text-left">
              {settings.banner_button_label}
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
          <button
            onClick={dismissBanner}
            aria-label="Dismiss banner"
            className="col-start-3 row-start-1 self-start rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
      <MoveUpWhenReady current={current} />
      <DiamondRenewal current={current} />
    </div>
  )
}
