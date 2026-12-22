import { useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Award, BookOpen, ChevronRight, Camera, Compass, Crown, ExternalLink, Leaf, LogOut, MessageCircleQuestion, Moon, Settings, ShoppingBag, Sun, Wrench } from 'lucide-react'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { MenuLeafIcon } from '@/components/MenuLeafIcon'
import { useTheme } from '@/components/ClubTheme'
import { useAuth, signOutMember } from '@/lib/auth'
import { useRewards } from '@/hooks/useRewards'
import { parseValue, useClubPreferences, savePreference } from '@/lib/club-preferences'
import { PlantPager } from '@/components/PlantPager'
import { PlantDropCard } from '@/components/launch/PlantDropCard'
import { PLANT_DROP_HOME_URL } from '@/hooks/usePlantDrop'

import MemberPlantShop from '@/pages/MemberPlantShop'
import { LaunchMembership } from '@/components/ClubOffer'
import { useClubPlan } from '@/hooks/useClubPlan'
import { MoveUpWhenReady } from './MoveUpWhenReady'

const links = [
  ['/dashboard','Launch Pad', Compass],
  ['/members/community/answers','Plant Answers', MessageCircleQuestion],
  ['/plant-helper','Plant Helper', Camera],
  ['/members/rewards','Rewards', Award],
] as const

function Menu({close}: {close?:()=>void}) {
  const {user} = useAuth()
  const {theme,setTheme} = useTheme()
  const item = 'flex min-h-12 items-center gap-3 rounded-xl px-3 text-sm font-semibold hover:bg-muted'
  return <div className="flex h-full flex-col gap-6 overflow-y-auto p-4">
    <Link to="/dashboard" onClick={close} className="flex items-center gap-2 pr-6 font-display text-lg"><img data-app-icon src="/houseplant-gradient.svg" alt="" className="size-9 shrink-0" />HousePlant Club</Link>
    <nav aria-label="Club" className="space-y-1">{links.map(([path,title,Icon])=>
      <NavLink key={path} to={path} onClick={close} className={({isActive})=>item+(isActive?' bg-primary text-primary-foreground hover:bg-primary':'')}>
        <Icon aria-hidden className={'size-5 '+(title==='Rewards'?'text-amber-500':'')}/>{title}
      </NavLink>)}</nav>
    <div className="mt-auto border-t pt-3">
      <p className="truncate px-3 py-2 text-sm text-muted-foreground">{user?.name || user?.email}</p>
      <Link onClick={close} className={item} to="/members/membership"><Crown size={18}/>My Plan</Link>
      <Link onClick={close} className={item} to="/settings"><Settings size={18}/>Account settings</Link>
      <button className={item+' w-full'} onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}Use {theme==='dark'?'light':'dark'} mode</button>
      <button className={item+' w-full'} onClick={async ()=>{await signOutMember();location.replace('/logged-out')}}><LogOut size={18}/>Sign out</button>
    </div>
  </div>
}

export function EarlyShell({children}: {children:ReactNode}) {
  const [open,setOpen] = useState(false)
  const {wallet}=useRewards()
  const points=wallet?.unread_points || 0
  const home = useLocation().pathname.toLowerCase().replace(/\/$/,'')==='/dashboard'
  const helper = /^\/plant-helper(?:\/|$)/.test(useLocation().pathname)
  return <div data-helper-shell={helper || undefined} className={helper ? "grid h-dvh grid-rows-[auto_minmax(0,1fr)] overflow-hidden bg-background md:grid-rows-1" : "min-h-screen bg-background"}>
    <aside className="fixed inset-y-0 left-0 hidden w-64 border-r bg-card md:block"><Menu/></aside>
    <header className="sticky top-0 z-30 grid grid-cols-[48px_1fr_48px] items-center border-b bg-card px-2 py-1.5 md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger aria-label={points ? "Open Club menu · "+points+" new Plant Points" : "Open Club menu"} className="relative grid size-12 place-items-center text-primary"><MenuLeafIcon/>
          {points>0 && <span key={wallet?.through} aria-hidden className="absolute right-0.5 top-0.5 grid min-h-4 min-w-4 place-items-center rounded-full bg-amber-300 px-1 text-[10px] font-bold text-amber-950 motion-safe:animate-[s3-reward-shimmer_1.3s_ease-out_1]">{points>99?'99+':points}</span>}
        </SheetTrigger>
        <SheetContent side="left" className="w-72 bg-card p-0" aria-describedby={undefined}>
          <SheetTitle className="sr-only">Club menu</SheetTitle><Menu close={()=>setOpen(false)}/>
        </SheetContent>
      </Sheet>
      <Link to="/dashboard" className="flex items-center justify-center gap-2 text-center font-display text-base tracking-tight"><img data-app-icon src="/houseplant-gradient.svg" alt="" className="size-9 shrink-0" />HousePlant Club</Link>
      <Link aria-label="Rewards" className="grid size-12 place-items-center text-amber-600 dark:text-amber-400" to="/members/rewards"><Award size={23}/></Link>
    </header>
    <div className={helper ? "min-h-0 min-w-0 md:ml-64" : "md:ml-64"}>
      <div className={helper ? 'mx-auto h-full max-w-5xl' : 'mx-auto max-w-5xl space-y-4 px-4 py-5 sm:px-6 md:py-8'}>
        {!home && !helper && <Link className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-primary" to="/dashboard"><ArrowLeft size={16}/> Launch Pad</Link>}
        {children}
      </div>
    </div>
  </div>
}

const welcome = [
  ['Welcome to the club', 'Start with a plant you care about. Look up a plant problem, browse care guides or return to your drawing at any time.'],
  ['Start with a plant question', 'Search Plant Answers by plant or symptom. Each answer gives you something to try and tells you what to watch for.'],
  ['Come back for the next drop', 'Check the countdown here. Your entries stay in Free Plant Drop. Rewards will show your daily points once check-ins open.'],
  ['Find your next step', 'Open Membership to see your plan. You can use Plant Answers and return to your drawing on every tier.'],
] as const

// Keep Q1 completion in the member's activity journal. The live Club still
// reads tour_done === "1" for its own welcome and Roadmap, even during testing.
const tourActivity = 'Q1 Club welcome'
function readJournal(value?:string) {
  const data = parseValue<Record<string, {visits:number}>>(value, {})
  return data && typeof data === 'object' && !Array.isArray(data) ? data : {}
}

function EarlyWelcome({memberId,review}: {memberId:string;review:boolean}) {
  const {wallet}=useRewards()
  const {status,values,retry}=useClubPreferences(memberId)
  const [step,setStep]=useState(0)
  const [replay,setReplay]=useState(false)
  const [busy,setBusy]=useState(false)
  const [done,setDone]=useState(false)
  const [failed,setFailed]=useState(false)
  const finished = done || (!review && readJournal(values.visit_counts)[tourActivity]?.visits > 0)
  const last=step===welcome.length-1
  async function finish(){
    if (busy) return
    setBusy(true)
    const saved = review || (finished && !failed) || await savePreference(memberId, row=>({
      visit_counts: JSON.stringify({ ...readJournal(row.visit_counts), [tourActivity]: { visits:1, offers:0, last:Date.now() } }),
    }))
    setBusy(false)
    setFailed(!saved)
    setDone(true)
    setReplay(false)
  }
  if (status==='loading' && !review) return null
  if (status==='error' && !review) return <button onClick={()=>void retry()} className="text-sm underline">Retry loading your welcome tour</button>
  if (finished && !replay) return <button className="text-sm font-semibold text-primary underline underline-offset-4" onClick={()=>{setStep(0);setReplay(true);setDone(false)}}>{failed?'Tour progress wasn’t saved. Try again':'Replay welcome tour'}</button>
  return <section className="relative isolate overflow-hidden rounded-3xl bg-[#103c2a] p-5 text-[#f8faed] shadow-sm sm:p-8" style={{backgroundImage:'radial-gradient(circle at 90% 20%,#427d50,transparent 48%)'}} aria-label="Club welcome tour">
    <div className="flex items-center justify-between text-sm font-semibold text-[#d8f49d]">
      <span>Meet the club · {step+1} of {welcome.length}</span>
      {!last && <button disabled={busy} onClick={()=>void finish()} className="min-h-10 px-2 underline underline-offset-4">Skip tour</button>}
    </div>
    <div className="my-3 flex items-center gap-2 sm:gap-5">
      <div className="min-w-0 flex-1" aria-live="polite">
        <h2 className="font-display text-3xl leading-tight sm:text-4xl">{welcome[step][0]}</h2>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#e4f1dc] sm:text-base">{step===2 && wallet?.daily_earned ? 'You earned today’s test points. Find your balance under Rewards in the menu. Your tickets stay in Free Plant Drop.' : welcome[step][1]}</p>
      </div>
      <svg viewBox="0 0 146 178" aria-hidden="true" className="w-[30%] max-w-40 shrink-0">
        <circle cx="76" cy="88" r="67" fill="#f4ffbc" opacity=".10"/>
        <circle cx="76" cy="88" r="60" fill="none" stroke="#cfe79d" opacity=".38" strokeDasharray="1 5"/>
        <path d="M71 129Q60 74 86 38M67 96Q64 72 37 53M66 113Q77 85 111 76" fill="none" stroke="#e4f3a0" strokeWidth="3"/>
        <path d="M75 67Q52 25 105 9Q119 53 75 67Z" fill="#cff090"/>
        <path d="M61 85Q11 83 16 37Q59 40 61 85Z" fill="#8ac775"/>
        <path d="M84 97Q93 55 135 64Q124 109 84 97Z" fill="#c6e584"/>
        <path d="M75 67L94 31M61 85L32 53M84 97L119 74" stroke="#49774b" strokeWidth="2" strokeLinecap="round"/>
        <path d="M41 121H103L94 156Q92 163 73 163Q51 163 50 156Z" fill="#e9a467"/>
        <rect x="37" y="114" rx="6" width="70" height="14" fill="#ffd7a2"/>
        <path d="M61 135L63 155M72 135V155M83 135L81 155" stroke="#ae5e38" strokeWidth="3" strokeLinecap="round"/>
        <path d="M38 8l3 11 10 3-10 3-3 11-3-11-10-3 10-3zm78 96 2 7 7 2-7 2-2 7-2-7-7-2 7-2z" fill="#ffed9e"/>
      </svg>
    </div>
    <div className="mt-5 flex items-center gap-2">
      {step>0 && <button aria-label="Previous step" disabled={busy} className="grid size-11 place-items-center rounded-full border border-white/40" onClick={()=>setStep(step-1)}><ArrowLeft size={17}/></button>}
      <button disabled={busy} onClick={()=>last?void finish():setStep(step+1)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#dcf799] px-5 font-bold text-[#113b28]">{last?'Explore Launch Pad':'Next'} <ArrowRight size={16}/></button>
    </div>
  </section>
}

const card='garden-tile flex min-w-0 items-center gap-3 rounded-2xl border bg-card p-4 transition-colors hover:border-primary sm:p-5'
function Tile({to,icon:Icon,title,copy,gold=false}: {to:string;icon:typeof Leaf;title:string;copy:string;gold?:boolean}) {
  return <Link to={to} className={card}>
    <span className={'grid size-11 shrink-0 place-items-center rounded-full '+(gold?'bg-amber-100 text-amber-800':'bg-primary/10 text-primary')}><Icon size={22}/></span>
    <div className="min-w-0 flex-1"><h2 className="font-display text-xl">{title}</h2><p className="mt-1 text-sm leading-snug text-muted-foreground">{copy}</p></div>
    <ChevronRight size={18} className="shrink-0 text-primary"/>
  </Link>
}

export function EarlyHome({memberId,review}:{memberId:string;review:boolean}) {
  const {wallet,status}=useRewards()
  const current = useClubPlan()
  const { label } = current
  return <main className="grid min-w-0 grid-cols-1 gap-4">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h1 className="font-display text-3xl tracking-tight sm:text-4xl">Launch Pad</h1>
      <Link to="/members/membership" className="rounded-full bg-primary/10 px-3 py-2 text-xs font-semibold text-primary">{label}</Link>
    </div>
    {review && <Link to="/dashboard?view=full" className="text-sm underline">Exit member preview</Link>}
    <ReturnToDrop/>
    <EarlyWelcome key={memberId} memberId={memberId} review={review}/>
    <PlantDropCard/>
    {!review && <PlantPager key={memberId} memberId={memberId}/>}
    <div className="grid min-w-0 gap-3 lg:grid-cols-2">
      <Tile to="/members/community/answers" icon={MessageCircleQuestion} title="Plant Answers" copy="Find your plant or search a symptom."/>
      <Tile to="/plant-helper?start=photo" icon={Camera} title="Plant Helper" copy="Ask about your plant or share up to four photos. See how tokens work."/>
      <Tile to="/members/rewards" icon={Award} title="Rewards" gold copy={wallet ? wallet.balance+(wallet.balance===1?' test point · ':' test points · ')+(wallet.daily_earned?'Checked in today':'View activity') : status==='planned'?'Daily check-ins are coming soon.':status==='loading'?'Checking your balance…':'Check your rewards status.'}/>
      <Tile to="/members/courses" icon={BookOpen} title="Plant Care Library" copy="Browse guides and find your saved picks."/>
      <Tile to="/members/shop-discounts" icon={ShoppingBag} title="Shop Discounts" copy="Explore plants, useful gear and digital guides."/>
    </div>
    <LaunchMembership current={current} />
    <MoveUpWhenReady current={current} />
    <a className="inline-flex min-h-11 items-center gap-2 justify-self-center text-sm font-semibold text-primary" href={PLANT_DROP_HOME_URL+'tickets'}>My Tickets on Free Plant Drop <ExternalLink size={15}/></a>
  </main>
}

export function EarlyShop() {
  return <div className="grid gap-4">
    <section aria-label="Shopping options" className="grid gap-3 lg:grid-cols-2">
      <Tile to="/gear" icon={Wrench} title="Gear guide" copy="Browse supplies and affiliate recommendations."/>
      <Tile to="/members/courses" icon={BookOpen} title="Digital guides" copy="Browse the Plant Care Library and open My Library."/>
    </section>
    <MemberPlantShop/>
    <p className="text-sm text-muted-foreground">For help with an order, use the retailer’s confirmation email. Purchases are separate from drawing entries.</p>
  </div>
}

function ReturnToDrop() {
  const params=new URLSearchParams(useLocation().search)
  const draw=params.get('draw')
  if(location.hostname!=='preview-erblbx.overskill.app'||params.get('src')!=='plant_drop'||!draw||!/^[a-z0-9:_-]{1,128}$/i.test(draw))return null
  const destination=PLANT_DROP_HOME_URL+(draw==='preview-sample'?'?entryTest=1':'')
  return <section className="rounded-2xl border border-primary/30 bg-card p-5">
    <h2 className="font-display text-xl">Your Club visit</h2>
    <p className="my-2 text-sm">Explore the Club and return to your test drawing whenever you’re ready. This visit doesn’t earn a ticket yet.</p>
    <a className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground" href={destination+'#enter-section'}>Return to Plant Drop</a>
  </section>
}