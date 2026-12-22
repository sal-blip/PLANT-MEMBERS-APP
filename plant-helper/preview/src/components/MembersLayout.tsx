import { RewardsProvider, useRewards } from '@/hooks/useRewards'
import { NotificationBell, NotificationProvider } from '@/components/NotificationBell'
import { useIsMobile } from '@/hooks/use-mobile'
import { MenuLeafIcon } from '@/components/MenuLeafIcon'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, Outlet, useLocation, useMatch, useNavigate } from 'react-router-dom'
import { useTheme } from '@/components/ClubTheme'
import {
  Users,
  Settings as SettingsIcon,
  CreditCard,
  Award,
  ChevronDown,
  ChevronUp,
  LifeBuoy,
  ShieldCheck,
  Share2,
  Moon,
  Sun,
  LogOut,
  ScrollText,
  User as UserIcon,
  Leaf,
} from 'lucide-react'
import { overskill, signOutMember } from '@/lib/auth'
import { CommunitySections, useMyProfile } from '@/components/CommunityChrome'
import { displayNameFor } from '@/lib/community'
import { useMembersConfig } from '@/hooks/useMembersConfig'
import { fetchMyTeam } from '@/lib/membersArea'
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { SupportDialog } from '@/components/SupportDialog'
import { MemberAvatar } from '@/components/MemberAvatar'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { iconFor, isPrimaryItem, memberMenu, navVisible } from '@/components/launch/navigation'
import { BrandLogo } from '@/components/BrandLogo'
import { FounderBadge } from '@/components/founders/FounderBadge'


// Share the published, signed-out landing page even from a preview or private route.
const invitationUrl = 'https://plantcare-members-community.overskill.app/?src=member_invite'

function InviteButton() {
  const [open, setOpen] = useState(false)
  const [feedback, setFeedback] = useState('')
  const trigger = useRef<HTMLButtonElement>(null)
  const field = useRef<HTMLInputElement>(null)

  async function invite() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'HousePlant Club',
          text: 'Have a houseplant question? Your free account includes a photo check with Plant Helper.',
          url: invitationUrl,
        })
        return
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return
      }
    }
    setFeedback('')
    setOpen(true)
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(invitationUrl)
      setFeedback('Invitation link copied.')
    } catch {
      field.current?.focus()
      field.current?.select()
      setFeedback('The link is selected. Use your device’s Copy command.')
    }
  }

  return <>
    <button type="button" ref={trigger} onClick={invite} aria-label="Invite someone to join" title="Invite someone to join"
      className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
      <Share2 size={20} aria-hidden="true" />
    </button>
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-sm" onCloseAutoFocus={event => { event.preventDefault(); trigger.current?.focus() }}>
        <DialogTitle>Invite someone to join</DialogTitle>
        <DialogDescription>Invite a plant friend to try a free photo check with Plant Helper.</DialogDescription>
        <input ref={field} readOnly aria-label="Invitation link" value={invitationUrl} onFocus={e => e.target.select()}
          className="w-full rounded-md border bg-background px-3 py-2 text-sm" />
        <button type="button" onClick={copy} className="rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground">Copy invite link</button>
        <p role="status" className="text-sm text-muted-foreground empty:hidden">{feedback}</p>
      </DialogContent>
    </Dialog>
  </>
}

/** Logo / brand-name header shared by the desktop sidebar and the mobile sheet. */
function SidebarBrand() {
  return <BrandLogo imgClassName="h-16 w-auto max-w-full object-contain" className="min-w-0 truncate text-center text-base font-semibold tracking-tight text-foreground sm:text-lg" />
}

/** The vertical nav list shared by the desktop sidebar and the mobile sheet. */
function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation()
  const { isAdmin, loading, navItems, error, refresh } = useMembersConfig()
  const inCommunity = /^\/members\/community(\/|$)/.test(pathname)
  const [expanded, setExpanded] = useState(inCommunity)
  const submenuId = useId()
  useEffect(() => setExpanded(inCommunity), [inCommunity])

  return <nav aria-label="Member menu" className="flex flex-col gap-1.5 p-3">
    <NavLink to="/members/rewards" onClick={onNavigate} className={({ isActive }) => 'flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold ' + (isActive ? 'garden-tile bg-primary text-primary-foreground' : 'border-transparent hover:bg-accent')}><Award size={19} className="text-amber-500" aria-hidden="true" />Rewards</NavLink>
    {error && <button type="button" className="garden-tab border" onClick={() => void refresh()}>Retry loading menu</button>}
    {memberMenu(navItems, isAdmin).map(item => {
      const to = item.route_path!
      const Icon = iconFor(item.icon)
      if (to === '/members/community') {
        return <div key={item.id}>
          <div className={'flex items-stretch rounded-xl border ' + (inCommunity
            ? 'garden-tile bg-primary text-primary-foreground'
            : 'border-transparent')}>
            <NavLink to={to} onClick={onNavigate}
              className="flex min-w-0 flex-1 items-center gap-3 rounded-l-xl px-4 py-3 text-sm font-semibold hover:bg-current/5">
              <Icon size={19} aria-hidden="true" />{item.label}
            </NavLink>
            <button type="button" aria-controls={submenuId} aria-expanded={expanded}
              aria-label={expanded ? 'Collapse Community submenu' : 'Expand Community submenu'}
              className="grid min-h-11 w-11 shrink-0 place-items-center rounded-r-xl hover:bg-current/10 focus-visible:outline focus-visible:outline-2"
              onClick={() => setExpanded(open => !open)}>
              <ChevronDown size={17} aria-hidden="true" className={expanded ? 'rotate-180' : ''} />
            </button>
          </div>
          <div id={submenuId} hidden={!expanded}>
            {expanded && <CommunitySections canManage={!loading && isAdmin} onNavigate={onNavigate} />}
          </div>
        </div>
      }
      return <div key={item.id}>
        <NavLink to={to} end={to === '/dashboard'} onClick={onNavigate}
          className={({ isActive }) => 'flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ' +
            (isActive ? 'garden-tile bg-primary text-primary-foreground' : 'border-transparent hover:bg-accent')}>
          <Icon size={19} aria-hidden="true" />{item.label}
        </NavLink>
      </div>
    })}
    <NavLink to="/members/membership" onClick={onNavigate} className={({ isActive }) => "flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold " + (isActive ? "garden-tile bg-primary text-primary-foreground" : "border-transparent hover:bg-accent")}><CreditCard size={19} aria-hidden="true" />My Plan</NavLink>
    {!loading && isAdmin && <Link to="/members/admin" onClick={onNavigate} className="mt-2 flex items-center gap-3 border-t px-4 py-3 text-sm font-semibold">
      <ShieldCheck size={19} aria-hidden="true" />Admin Tools
    </Link>}
  </nav>
}

/** Account box pinned to the bottom of the sidebar (and the mobile sheet). */
function SidebarAccount({ onNavigate, onOpenSettings }: { onNavigate?: () => void; onOpenSettings?: () => void }) {
  const { user, profile } = useMyProfile()
  const { settings, navItems, isAdmin } = useMembersConfig()
  const { resolvedTheme, setTheme } = useTheme()
  const navigate = useNavigate()
  const [supportOpen, setSupportOpen] = useState(false)

  const name = displayNameFor(user, profile)
  const isDark = resolvedTheme === 'dark'
  const seatsOn = (settings.seats_mode || 'off') !== 'off'
  // The Team link is only for team owners (teams are set up by the admin).
  const [ownsTeam, setOwnsTeam] = useState(false)
  useEffect(() => {
    if (!seatsOn) return
    let live = true
    fetchMyTeam()
      .then((s) => live && setOwnsTeam(Boolean(s.owned_team) || s.owned_team_status === 'suspended'))
      .catch(() => {})
    return () => {
      live = false
    }
  }, [seatsOn])

  const handleLogout = async () => {
    onNavigate?.()
    await signOutMember()
    navigate('/logged-out')
  }

  return (
    <>
      <div className="border-t border-border p-2">
        {/* The mobile sheet already blocks background input. Keep this nested
            menu non-modal so it cannot take a second document-wide pointer lock. */}
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger className="flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left outline-none transition-colors hover:bg-accent/60 focus-visible:ring-2 focus-visible:ring-ring">
            <MemberAvatar className="h-9 w-9 shrink-0 border border-border" name={name} src={profile?.avatar_url}
              fallbackClassName="bg-accent text-xs font-semibold text-foreground" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium leading-tight">{name}</span>
              <span className="block truncate text-xs text-muted-foreground">{user?.email}</span>
              {/* Founder tier badge — renders nothing for a free member, and
                  nothing while a just-paid tier is still settling. */}
              <FounderBadge className="mt-1" />
            </span>
            <ChevronUp className="h-4 w-4 shrink-0 text-muted-foreground" />
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" className="w-56">
            <div className="px-2 py-2">
              <p className="text-sm font-semibold">{name}</p>
              <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
              <FounderBadge className="mt-1.5" showFree />
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <Users className="mr-2 h-4 w-4" /> Community
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent className="w-48">
                <DropdownMenuItem onSelect={() => { onNavigate?.(); if (user?.id) navigate('/members/community/members/' + user.id) }}>
                  <UserIcon className="mr-2 h-4 w-4" /> Your profile
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => { onNavigate?.(); navigate('/members/community/guidelines') }}>
                  <ScrollText className="mr-2 h-4 w-4" /> Guidelines
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            {[...navItems].sort((a,b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)).filter(item => navVisible(item, isAdmin) && !isPrimaryItem(item)
              && item.route_path !== '/members/software').map(item => {
              const target = item.item_type === 'link' ? item.external_url : item.route_path
              if (!target) return null
              if (item.item_type === 'link') return <DropdownMenuItem key={item.id} asChild>
                <a href={target} target={item.open_in_new_tab ? '_blank' : undefined} rel="noopener noreferrer" onClick={onNavigate}>{item.label}</a>
              </DropdownMenuItem>
              return <DropdownMenuItem key={item.id} asChild><Link to={target} onClick={onNavigate}>{item.label}</Link></DropdownMenuItem>
            })}
            {isAdmin && <DropdownMenuItem onSelect={() => { onNavigate?.(); navigate('/members/admin/plant-answers') }}>
              <Leaf className="mr-2 h-4 w-4" /> Plant Answer Engine
            </DropdownMenuItem>}
            <DropdownMenuItem onSelect={onOpenSettings ?? (() => navigate('/settings'))}>
              <SettingsIcon className="mr-2 h-4 w-4" /> Settings
            </DropdownMenuItem>
            {seatsOn && (ownsTeam || isAdmin) && (
              <DropdownMenuItem onSelect={() => { onNavigate?.(); navigate('/members/team') }}>
                <Users className="mr-2 h-4 w-4" /> Team
              </DropdownMenuItem>
            )}
            {isAdmin && (
              <DropdownMenuItem onSelect={() => { onNavigate?.(); navigate('/members/admin') }}>
                <ShieldCheck className="mr-2 h-4 w-4" /> Admin Tools
              </DropdownMenuItem>
            )}
            <DropdownMenuItem onSelect={() => setSupportOpen(true)}>
              <LifeBuoy className="mr-2 h-4 w-4" /> Support
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setTheme(isDark ? 'light' : 'dark')}>
              {isDark ? <Sun className="mr-2 h-4 w-4" /> : <Moon className="mr-2 h-4 w-4" />}
              {isDark ? 'Light' : 'Dark'}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={handleLogout} className="text-destructive focus:text-destructive">
              <LogOut className="mr-2 h-4 w-4" /> Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <SupportDialog open={supportOpen} onOpenChange={setSupportOpen} />
    </>
  )
}

/**
 * Members-area chrome: fixed left sidebar on desktop (md+), sticky top bar +
 * left Sheet on mobile. Renders around an <Outlet/>; reads everything from the
 * shared members config (useMembersConfig fails open, so this always renders).
 */
export function MembersLayout({ children }: { children?: React.ReactNode }) {
  return <RewardsProvider><MemberShell>{children}</MemberShell></RewardsProvider>
}

function MemberShell({ children }: { children?: ReactNode }) {
  return <NotificationProvider><MembersShell>{children}</MembersShell></NotificationProvider>
}

function MembersShell({ children }: { children?: ReactNode }) {
  const { pathname } = useLocation()
  const helper = !!useMatch('/plant-helper/*')
  const launchPad = useMatch('/dashboard')
  const mobile = useIsMobile()
  const navigate = useNavigate()
  const { wallet } = useRewards()
  const rewardCount = wallet?.unread_points ?? 0
  const hasRewardUpdate = rewardCount > 0 || wallet?.action_waiting
  const [menuOpen, setMenuOpen] = useState(false)
  const settingsAfterClose = useRef(false)
  const content = children ?? <Outlet />

  const openSettingsFromDrawer = () => {
    settingsAfterClose.current = true
    setMenuOpen(false)
  }

  const onDrawerClosed = (event: Event) => {
    if (!settingsAfterClose.current) return
    settingsAfterClose.current = false
    // Radix calls this after the focus scope unmounts and the modal releases
    // its input lock. Keep the origin mounted until then.
    event.preventDefault()
    navigate('/settings')
  }

  return (
    <div data-helper-shell={helper || undefined} className={helper ? "member-shell grid h-dvh grid-rows-[auto_minmax(0,1fr)] overflow-hidden bg-background md:grid-rows-1" : "member-shell min-h-screen bg-background"}>
      {/* Mobile top bar (below md) */}
      <header className="app-header-shadow member-masthead sticky top-0 z-40 grid grid-cols-[5.5rem_minmax(0,1fr)_5.5rem] items-center bg-transparent px-3 md:hidden">
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <button
              className="relative grid h-12 w-12 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground"
              aria-label={hasRewardUpdate ? `Open menu · ${rewardCount > 0 ? rewardCount + " new Plant Points" : "Reward update"}` : "Open menu"}
            >
              <MenuLeafIcon />
              {hasRewardUpdate && <span key={String(wallet?.through) + rewardCount + String(wallet?.action_waiting)} aria-hidden="true"
                className="absolute right-0.5 top-0.5 grid min-h-4 min-w-4 place-items-center rounded-full bg-amber-300 px-0.5 text-[9px] font-bold text-amber-950 motion-safe:animate-[s3-reward-shimmer_1.3s_ease-out_1]">{rewardCount > 0 ? rewardCount > 99 ? '99+' : rewardCount : ''}</span>}
            </button>
          </SheetTrigger>
          <SheetContent side="left" onCloseAutoFocus={onDrawerClosed} className="botanical-menu flex w-72 flex-col bg-card p-0">
            <div className="app-header-shadow member-masthead relative flex shrink-0 items-center justify-center px-12">
              <SidebarBrand />
            </div>
            <div className="flex-1 overflow-y-auto">
              <SidebarNav onNavigate={() => setMenuOpen(false)} />
            </div>
            <SidebarAccount onNavigate={() => setMenuOpen(false)} onOpenSettings={openSettingsFromDrawer} />
          </SheetContent>
        </Sheet>
        <div className="flex min-w-0 justify-center px-1">
          <SidebarBrand />
        </div>
        <div className="flex shrink-0 items-center"><InviteButton />{mobile && <NotificationBell withSetup />}</div>
      </header>

      {/* Desktop sidebar (md and up) */}
      <aside className="botanical-menu fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border bg-card md:flex">
        <div className="app-header-shadow member-masthead relative grid shrink-0 grid-cols-[5.5rem_minmax(0,1fr)_5.5rem] items-center px-1">
          <div className="col-start-2 flex min-w-0 justify-center"><SidebarBrand /></div>
          <div className="col-start-3 flex justify-end"><InviteButton />{!mobile && <NotificationBell withSetup />}</div>
        </div>
        <div className="flex-1 overflow-y-auto">
          <SidebarNav />
        </div>
        <SidebarAccount />
      </aside>

      {/* Main content — scrolls independently, max content width ~1200px */}
      <main className={helper ? "min-h-0 min-w-0 md:pl-64" : "min-h-screen md:pl-64"}>
        {helper || /^\/members\/community(?:\/|$)/.test(pathname) ? content : (
          <div className={launchPad ? 'page-entry launch-container' : 'page-entry mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8'}>
            {content}
          </div>
        )}
      </main>
    </div>
  )
}

export default MembersLayout
