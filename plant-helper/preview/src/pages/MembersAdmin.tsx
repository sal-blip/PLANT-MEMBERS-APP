import { PlantHelperAdmin } from '@/components/plant/PlantHelperAdmin'
import { earlyAccessHost } from '@/lib/clubRelease'
import { pins, savePreference, useClubPreferences, type Preferences } from '@/lib/club-preferences'
import { publicDirectory } from '@/lib/plantAnswers'
import { isPrimaryItem, iconFor, memberMenu, menuIcons as ICONS } from '@/components/launch/navigation'
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from 'react'
import { Link, useBlocker, useSearchParams } from 'react-router-dom'
import {
  LayoutDashboard,
  Route as RouteIcon,
  Sparkles,
  Package,
  Users,
  FileText,
  ArrowLeft,
  GraduationCap,
  ArrowUp,
  ArrowDown,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  Loader2,
  ShieldCheck,
  Upload,
  X,
  ImageIcon,
  LayoutGrid,
  Palette,
  Menu as MenuIcon,
  UserPlus,
  ExternalLink,
  ScrollText,
  Sprout,
  ShoppingBag,
  Receipt,
  Map,
  Globe,
} from 'lucide-react'
import { toast } from 'sonner'
import { useAuth } from '@/lib/auth'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { useMembersConfig } from '@/hooks/useMembersConfig'
import { useBrand } from '@/hooks/useBrand'
import {
  updateSettings,
  createNavItem,
  updateNavItem,
  reorderNavItems,
  uploadLogo,
  type AppSetting,
  type NavItem,
  type NewNavItem,
} from '@/lib/membersArea'
import { CoachAdminTab } from '@/components/coach-admin/CoachAdminTab'
import { ProductsAdminTab } from '@/components/admin/ProductsAdminTab'
import RoadmapAdminTab from '@/components/admin/RoadmapAdminTab'
import { CoursesAdminTab } from '@/components/admin/CoursesAdminTab'
import { SuccessPathAdminTab } from '@/components/admin/SuccessPathAdminTab'
import { SoftwareAdminTab } from '@/components/admin/SoftwareAdminTab'
import CommunityMembers from '@/pages/CommunityMembers'
import CommunityModeration from '@/pages/CommunityModeration'
import CommunitySpaces from '@/pages/CommunitySpaces'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { DirtyScope, useAdminDirty } from '@/components/admin/adminDirty'
import TeamsAdminTab from '@/components/admin/TeamsAdminTab'
import CommunityGuidelinesAdminTab from '@/components/admin/CommunityGuidelinesAdminTab'
import ContinueCardAdmin from '@/components/admin/ContinueCardAdmin'
import GearAdminTab from '@/components/admin/GearAdminTab'
import { ClickFunnelsAdminTab } from '@/components/admin/ClickFunnelsAdminTab'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'

/* ---------------------------------- icons ---------------------------------- */

const ICON_NAMES = Object.keys(ICONS)


/* ------------------------------ small helpers ------------------------------ */


/** Ordered, non-archived nav rows exactly as the sidebar would receive them. */
function sortNav(items: NavItem[]): NavItem[] {
  return [...items]
    .filter((i) => i.archived !== true)
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
}

/* ------------------------------- Menu row state ---------------------------- */

interface NavDraft {
  label: string
  icon: string
  item_type: 'page' | 'link'
  route_path: string
  external_url: string
  page_body: string
  enabled: boolean
  admin_only: boolean
  open_in_new_tab: boolean
}

function toDraft(item: NavItem): NavDraft {
  return {
    label: item.label ?? '',
    icon: item.icon || 'FileText',
    item_type: item.item_type === 'link' ? 'link' : 'page',
    route_path: item.route_path ?? '',
    external_url: item.external_url ?? '',
    page_body: item.page_body ?? '',
    enabled: item.enabled !== false,
    admin_only: item.admin_only === true,
    open_in_new_tab: item.open_in_new_tab === true,
  }
}

function draftsEqual(a: NavDraft, b: NavDraft): boolean {
  return (
    a.label === b.label &&
    a.icon === b.icon &&
    a.item_type === b.item_type &&
    a.route_path === b.route_path &&
    a.external_url === b.external_url &&
    a.page_body === b.page_body &&
    a.enabled === b.enabled &&
    a.admin_only === b.admin_only &&
    a.open_in_new_tab === b.open_in_new_tab
  )
}

/* ================================ COMPONENT ================================ */

type SectionKey =
  | 'dashboard'
  | 'courses'
  | 'success-path'
  | 'software'
  | 'gear'
  | 'members'
  | 'moderation'
  | 'spaces'
  | 'brand'
  | 'coach'
  | 'menu'
  | 'teams'
  | 'guidelines'
  | 'plant-helper'
  | 'plant-answers'
  | 'products'
  | 'roadmap'
  | 'clickfunnels'

interface SectionDef {
  key: SectionKey
  label: string
  icon: ComponentType<{ className?: string }>
  /** Member-facing page this section controls (opens in a new tab). */
  viewHref?: string
}

const NAV_GROUPS: { label: string; items: SectionDef[] }[] = [
  {
    label: 'Content',
    items: [
      { key: 'dashboard', label: 'Launch Pad', icon: LayoutDashboard, viewHref: '/dashboard' },
      { key: 'courses', label: 'Courses', icon: GraduationCap, viewHref: '/members/courses' },
      { key: 'success-path', label: 'House Plant Club activities', icon: RouteIcon, viewHref: '/members/success-path' },
      { key: 'software', label: 'Practice tools', icon: Package, viewHref: '/members/software' },
      { key: 'gear', label: 'Gear Guide', icon: ShoppingBag, viewHref: '/gear' },
      { key: 'coach', label: 'AI Coach', icon: Sparkles, viewHref: '/members/coaching' },
      ...(earlyAccessHost(location.hostname) ? [{ key: 'plant-helper' as const, label: 'Plant Helper', icon: Sparkles, viewHref: '/plant-helper' }] : []),
      { key: 'plant-answers', label: 'Plant Answers', icon: Sprout, viewHref: '/members/community/answers' },
      { key: 'products', label: 'Products & Orders', icon: Receipt, viewHref: '/black-friday' },
      { key: 'roadmap', label: 'Roadmap', icon: Map, viewHref: '/roadmap' },
      { key: 'clickfunnels', label: 'ClickFunnels', icon: Globe },
    ],
  },
  {
    label: 'Community',
    items: [
      { key: 'members', label: 'Members', icon: Users, viewHref: '/members/community' },
      { key: 'moderation', label: 'Moderation', icon: ShieldCheck, viewHref: '/members/community' },
      { key: 'spaces', label: 'Spaces', icon: LayoutGrid, viewHref: '/members/community' },
      { key: 'guidelines', label: 'Guidelines', icon: ScrollText, viewHref: '/members/community/guidelines' },
    ],
  },
  {
    label: 'Settings',
    items: [
      { key: 'brand', label: 'Brand', icon: Palette },
      { key: 'menu', label: 'Navigation', icon: MenuIcon },
      { key: 'teams', label: 'Teams & seats', icon: UserPlus, viewHref: '/members/team' },
    ],
  },
]

const ALL_SECTIONS = NAV_GROUPS.flatMap((g) => g.items.map((i) => ({ ...i, group: g.label })))

/** Old ?tab= values that should still land somewhere sensible. */
const TAB_ALIASES: Record<string, SectionKey> = { community: 'members' }

function resolveSection(value: string | null): SectionKey {
  const key = value ? TAB_ALIASES[value] || value : ''
  return (ALL_SECTIONS.find((s) => s.key === key)?.key || 'dashboard') as SectionKey
}

function AdminToolIcon({ icon: Icon, large = false }: { icon: SectionDef['icon']; large?: boolean }) {
  return <span className={cn('relative inline-grid shrink-0 place-items-center', large ? 'h-6 w-6' : 'h-5 w-5')} aria-hidden="true">
    <Icon className={large ? 'h-5 w-5' : 'h-4 w-4'} />
    <ShieldCheck className="absolute -bottom-0.5 -left-0.5 h-3 w-3 rounded-[3px] bg-card p-px text-primary ring-1 ring-card" />
  </span>
}

function readShortcuts(row: Preferences): Array<SectionKey | null> {
  const used = new Set<SectionKey>()
  return pins.map(field => {
    const value = row[field]
    const tool = ALL_SECTIONS.find(section => section.key === value)
    if (!tool || used.has(tool.key)) return null
    used.add(tool.key)
    return tool.key
  })
}

function AdminShortcuts({ memberId, active, onSelect }: {
  memberId: string
  active: SectionKey
  onSelect: (key: SectionKey) => void
}) {
  const { values, status, retry } = useClubPreferences(memberId)
  const slots = readShortcuts(values)
  const [saving, setSaving] = useState(false)
  const [editing, setEditing] = useState(false)
  const [pickerSlot, setPickerSlot] = useState<number | null>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const original = useRef<SectionKey | null>(null)
  const current = pickerSlot === null ? null : original.current

  async function saveShortcut(key: SectionKey | null) {
    if (saving || pickerSlot === null || (key && slots.includes(key))) return
    setSaving(true)
    const saved = await savePreference(memberId, latest => {
      const currentSlots = readShortcuts(latest)
      if (currentSlots[pickerSlot] !== current || (key && currentSlots.includes(key))) throw Error('Changed in another window')
      return { [pins[pickerSlot]]: key ?? 'empty' }
    })
    setSaving(false)
    if (saved) {
      setPickerSlot(null)
      if (!key && slots.filter(Boolean).length === 1) setEditing(false)
    } else {
      setPickerSlot(null)
    }
  }

  if (status !== 'ready') return <section className="garden-tile rounded-2xl border p-4" role="status">
    {status === 'loading' ? 'Loading shortcuts…' : <>Shortcuts unavailable. <Button onClick={retry}>Try again</Button></>}
  </section>

  return (
    <section aria-labelledby="admin-shortcuts-heading" className="garden-tile space-y-2 rounded-2xl border bg-card px-2 pb-3 pt-2 sm:px-4">
      <div className="flex min-h-9 items-center justify-between gap-2 px-2 sm:px-0">
        <h2 id="admin-shortcuts-heading" className="font-display text-base font-semibold">Shortcuts</h2>
        {slots.some(Boolean) && (
          <Button type="button" size="sm" variant="ghost" aria-label={editing ? 'Done editing shortcuts' : 'Edit shortcuts'}
            onClick={() => setEditing(value => !value)}>
            {editing ? 'Done' : 'Edit'}
          </Button>
        )}
      </div>
      <ol className="grid max-w-xl grid-cols-5 gap-1 sm:gap-3">
        {slots.map((key, index) => {
          const tool = ALL_SECTIONS.find(section => section.key === key)
          return (
            <li key={index} className="min-w-0">
              <button type="button"
                aria-label={tool ? (editing ? 'Edit ' + tool.label + ' shortcut' : tool.label) : 'Add shortcut ' + (index + 1)}
                aria-current={tool && key === active && !editing ? 'page' : undefined}
                onClick={event => {
                  if (tool && !editing) {
                    onSelect(tool.key)
                    return
                  }
                  trigger.current = event.currentTarget
                  original.current = key
                  setPickerSlot(index)
                }}
                className="group grid w-full min-w-0 justify-items-center gap-1 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                <span className={cn(
                  'grid h-11 w-11 place-items-center rounded-full border transition-colors sm:h-12 sm:w-12',
                  !tool ? 'border-dashed border-primary/50 text-primary group-hover:bg-accent'
                    : key === active ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-accent/60 text-foreground group-hover:bg-accent',
                )}>
                  {tool ? <AdminToolIcon icon={tool.icon} large /> : <Plus className="h-5 w-5" aria-hidden="true" />}
                </span>
                {tool && <span className="line-clamp-2 text-center text-[11px] font-medium leading-tight [overflow-wrap:anywhere] sm:text-xs">{tool.label}</span>}
              </button>
            </li>
          )
        })}
      </ol>

      <Dialog open={pickerSlot !== null} onOpenChange={open => { if (!open && !saving) setPickerSlot(null) }}>
        <DialogContent className="garden-tile flex max-h-[85dvh] w-[calc(100%-1rem)] flex-col gap-3 rounded-2xl p-4 sm:max-w-sm"
          onCloseAutoFocus={event => { event.preventDefault(); trigger.current?.focus({ preventScroll: true }) }}>
          <DialogTitle className="pr-8 font-display">{current ? 'Replace shortcut' : 'Add shortcut'}</DialogTitle>
          {saving && <p role="status">Saving…</p>}
          <DialogDescription className="sr-only">Choose an admin tool to pin to this shortcut slot.</DialogDescription>
          <div className="min-h-0 flex-1 divide-y divide-border overflow-y-auto overscroll-contain">
            {NAV_GROUPS.map(group => (
              <div key={group.label} className="py-2">
                <h3 className="px-2 pb-1 text-xs font-semibold text-muted-foreground">{group.label}</h3>
                {group.items.map(tool => {
                  const alreadyAdded = slots.includes(tool.key)
                  return (
                    <button key={tool.key} type="button" disabled={saving || alreadyAdded} onClick={() => saveShortcut(tool.key)}
                      className="flex min-h-11 w-full items-center gap-3 rounded-lg px-2 text-left text-sm hover:bg-accent disabled:opacity-60">
                      <AdminToolIcon icon={tool.icon} />
                      <span className="min-w-0 flex-1">{tool.label}</span>
                      {alreadyAdded && <span className="text-xs text-muted-foreground">Added</span>}
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
          {current && (
            <Button type="button" variant="outline" className="w-full" disabled={saving} onClick={() => saveShortcut(null)}>
              <Trash2 className="h-4 w-4" aria-hidden="true" /> Remove shortcut
            </Button>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}

export default function MembersAdmin() {
  const { user } = useAuth()
  const { settings, navItems, isAdmin, loading, refresh } = useMembersConfig()
  const [searchParams, setSearchParams] = useSearchParams()
  const [toolsOpen, setToolsOpen] = useState(false)
  const browseTools = useRef<HTMLButtonElement>(null)
  const active = resolveSection(searchParams.get('tab'))
  const current = ALL_SECTIONS.find((s) => s.key === active) || ALL_SECTIONS[0]

  // Sections mount the first time they're opened and then stay mounted (hidden),
  // so switching sections never throws away edits in progress.
  const [visited, setVisited] = useState<Set<SectionKey>>(() => new Set([active]))
  useEffect(() => {
    setVisited((v) => (v.has(active) ? v : new Set(v).add(active)))
  }, [active])

  // Unsaved changes, per section.
  const [dirtyMap, setDirtyMap] = useState<Record<string, boolean>>({})
  const setSectionDirty = useCallback((key: string, dirty: boolean) => {
    setDirtyMap((m) => (Boolean(m[key]) === dirty ? m : { ...m, [key]: dirty }))
  }, [])
  const dirtyLabels = ALL_SECTIONS.filter((s) => dirtyMap[s.key]).map((s) => s.label)
  const anyDirty = dirtyLabels.length > 0

  const go = (key: SectionKey) => {
    if (toolsOpen) {
      setToolsOpen(false)
      browseTools.current?.focus({ preventScroll: true })
    }
    if (key === active) return
    if (dirtyMap[active]) {
      toast(current.label + ' has unsaved changes', {
        description: 'Your edits are kept. Come back and save them before you leave Admin.',
      })
    }
    setSearchParams((p) => {
      const next = new URLSearchParams(p)
      next.set('tab', key)
      return next
    })
    window.scrollTo({ top: 0 })
  }

  // Warn before closing or reloading the page with unsaved edits.
  useEffect(() => {
    if (!anyDirty) return
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [anyDirty])

  const blocker = useBlocker(({ currentLocation, nextLocation }) =>
    anyDirty && currentLocation.pathname.replace(/\/$/, '') !== nextLocation.pathname.replace(/\/$/, ''),
  )

  // Access gate — UX only; the server endpoints are the real gate.
  if (loading && !isAdmin) {
    return <p className="py-10 text-center text-muted-foreground" role="status">Checking admin access…</p>
  }
  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <ShieldCheck className="mx-auto h-10 w-10 text-muted-foreground" />
        <h1 className="mt-4 font-display text-2xl font-semibold tracking-tight">
          You don't have access to the admin panel.
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          <Link to="/dashboard" className="text-primary hover:underline">
            Back to your dashboard
          </Link>
        </p>
      </div>
    )
  }

  const renderSection = (key: SectionKey) => {
    switch (key) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <DashboardTab settings={settings} loading={loading} refresh={refresh} />
            <ContinueCardAdmin />
          </div>
        )
      case 'courses':
        return <CoursesAdminTab />
      case 'success-path':
        return <SuccessPathAdminTab />
      case 'software':
        return <SoftwareAdminTab />
      case 'gear':
        return <GearAdminTab />
      case 'members':
        return <CommunityMembers memberHref={(id) => '/members/admin/members/' + encodeURIComponent(id)} />
      case 'moderation':
        return <CommunityModeration />
      case 'spaces':
        return <CommunitySpaces />
      case 'guidelines':
        return <CommunityGuidelinesAdminTab />
      case 'brand':
        return <BrandTab />
      case 'coach':
        return <CoachAdminTab />
      case 'menu':
        return <MenuTab navItems={navItems} loading={loading} refresh={refresh} />
      case 'teams':
        return <TeamsAdminTab settings={settings} loading={loading} refresh={refresh} />
      case 'plant-helper':
        return earlyAccessHost(location.hostname) ? <PlantHelperAdmin key={user?.id}/> : null
      case 'plant-answers':
        return <PlantAnswersAdminPanel />
      case 'products':
        return <ProductsAdminTab />
      case 'roadmap':
        return <RoadmapAdminTab />
      case 'clickfunnels':
        return <ClickFunnelsAdminTab />
    }
  }

  return (
    <div className="min-w-0 space-y-5">
      <header className="space-y-2">
        <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Admin Tools</h1>
        <Link to="/dashboard" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Launch Pad
        </Link>
      </header>

      {user?.id && <AdminShortcuts key={String(user.id)} memberId={String(user.id)} active={active} onSelect={go} />}

      <div className="grid min-w-0 gap-5 lg:grid-cols-[215px_minmax(0,1fr)] lg:gap-7">
        <div className="botanical-menu self-start overflow-hidden rounded-2xl border">
          <button ref={browseTools} type="button" aria-controls="admin-tool-menu" aria-expanded={toolsOpen}
            onClick={() => setToolsOpen(open => !open)}
            className="flex min-h-12 w-full items-center gap-3 px-4 py-2.5 text-left font-semibold lg:hidden">
            <MenuIcon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <span className="flex-1">Browse tools</span>
            <ChevronDown className={cn('h-4 w-4 shrink-0', toolsOpen && 'rotate-180')} aria-hidden="true" />
          </button>
          <nav id="admin-tool-menu" aria-label="Admin tools" className={cn('divide-y divide-border px-2 lg:block', !toolsOpen && 'hidden')}>
            {NAV_GROUPS.map(group => (
              <div key={group.label} className="px-1 py-2">
                <h2 className="px-3 pb-1 pt-2 text-xs font-semibold tracking-wide text-muted-foreground">{group.label}</h2>
                <ul>
                  {group.items.map(tool => {
                      const isCurrent = tool.key === active
                    return (
                      <li key={tool.key}>
                        <button type="button" onClick={() => go(tool.key)} aria-current={isCurrent ? 'page' : undefined}
                          className={cn(
                            'flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary',
                            isCurrent ? 'bg-primary text-primary-foreground' : 'hover:bg-accent/70',
                          )}>
                          <AdminToolIcon icon={tool.icon} />
                          <span className="min-w-0 flex-1">{tool.label}</span>
                          {dirtyMap[tool.key] && <span className="h-2 w-2 shrink-0 rounded-full bg-amber-400" aria-label="Unsaved changes" title="Unsaved changes" />}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <section className="min-w-0 space-y-4" aria-labelledby="active-admin-tool">
          <div className="flex flex-wrap items-end justify-between gap-x-3 gap-y-1 border-b border-border pb-3">
            <div className="min-w-0">
              <p className="text-xs font-medium text-muted-foreground">{current.group}</p>
              <h2 id="active-admin-tool" className="font-display text-xl font-semibold leading-tight sm:text-2xl">{current.label}</h2>
              {dirtyMap[active] && <p className="mt-1 text-xs font-medium text-amber-700 dark:text-amber-300">Unsaved changes</p>}
            </div>
            {current.viewHref && (
              <a href={current.viewHref} target="_blank" rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                View page <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
          {ALL_SECTIONS.filter((s) => visited.has(s.key)).map((s) => (
            <div key={s.key} hidden={s.key !== active}>
              <DirtyScope sectionKey={s.key} onChange={setSectionDirty}>
                {renderSection(s.key)}
              </DirtyScope>
            </div>
          ))}
        </section>
      </div>

      {/* Leaving Admin with unsaved edits */}
      <AlertDialog open={blocker.state === 'blocked'} onOpenChange={open => { if (!open && blocker.state === 'blocked') blocker.reset() }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Leave without saving?</AlertDialogTitle>
            <AlertDialogDescription>
              {'You have unsaved changes in ' + dirtyLabels.join(', ') + '. If you leave Admin now, they will be lost.'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Stay</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (blocker.state === 'blocked') blocker.proceed()
              }}
            >
              Leave anyway
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

/* ================================ MENU TAB ================================ */

function MenuTab({
  navItems,
  loading,
  refresh,
}: {
  navItems: NavItem[]
  loading: boolean
  refresh: () => Promise<void>
}) {
  const ordered = useMemo(() => sortNav(navItems), [navItems])
  const [addOpen, setAddOpen] = useState(false)
  const [reordering, setReordering] = useState(false)

  const move = async (items: NavItem[], index: number, dir: -1 | 1) => {
    const next = [...ordered]
    const j = index + dir
    if (j < 0 || j >= items.length) return
    const from = next.indexOf(items[index])
    const to = next.indexOf(items[j])
    ;[next[from], next[to]] = [next[to], next[from]]
    setReordering(true)
    try {
      await reorderNavItems(next.map((i) => String(i.id)))
      await refresh()
    } catch (e) {
      toast.error((e as Error)?.message || "Couldn't reorder the menu")
    } finally {
      setReordering(false)
    }
  }

  return (
    <div className="space-y-4">
      <Card className="garden-tile">
        <CardContent className="space-y-3 py-4">
          <h2 className="font-display text-xl">Member menu</h2>
          <ol className="flex flex-wrap gap-2">{memberMenu(navItems, false).map(item =>
            <li key={item.id}><Link className="garden-tab border" to={item.route_path!}>{item.label}</Link></li>)}</ol>
          <p className="text-sm text-muted-foreground">Member view. Set the label, icon, order and visibility below.</p>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {loading && ordered.length === 0 ? (
          <Card>
            <CardContent className="flex items-center gap-2 py-8 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" /> Loading menu…
            </CardContent>
          </Card>
        ) : (
          [
            { heading: 'Primary menu', items: ordered.filter(isPrimaryItem) },
            { heading: 'Account menu', items: ordered.filter(item => !isPrimaryItem(item) && item.route_path !== '/members/software') },
          ].map(({ heading, items }) => <section key={heading} className="space-y-3">
            <h3 className="font-semibold">{heading}</h3>
            {items.map((item, idx) => <MenuRow key={item.id} item={item} index={idx} total={items.length}
              disabled={reordering} onMove={(i, dir) => move(items, i, dir)} refresh={refresh} />)}
          </section>)
        )}
      </div>

      {addOpen ? (
        <AddMenuItemForm
          onClose={() => setAddOpen(false)}
          refresh={refresh}
        />
      ) : (
        <Button variant="outline" onClick={() => setAddOpen(true)} className="w-full sm:w-auto">
          <Plus className="h-4 w-4" /> Add account link
        </Button>
      )}
    </div>
  )
}

/* ------------------------------- Menu row ------------------------------- */

function MenuRow({
  item,
  index,
  total,
  disabled,
  onMove,
  refresh,
}: {
  item: NavItem
  index: number
  total: number
  disabled: boolean
  onMove: (index: number, dir: -1 | 1) => void
  refresh: () => Promise<void>
}) {
  const [draft, setDraft] = useState<NavDraft>(() => toDraft(item))
  const [saving, setSaving] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [confirmRemove, setConfirmRemove] = useState(false)
  const [fieldError, setFieldError] = useState<string | null>(null)

  // Re-sync when the server row changes underneath us (e.g. after refresh()).
  useEffect(() => {
    setDraft(toDraft(item))
  }, [item.id, item.label, item.icon, item.item_type, item.route_path, item.external_url, item.page_body, item.enabled, item.admin_only, item.open_in_new_tab])

  const dirty = !draftsEqual(draft, toDraft(item))
  useAdminDirty(dirty)
  const primary = isPrimaryItem(item)
  const Icon = iconFor(draft.icon)

  const set = <K extends keyof NavDraft>(k: K, v: NavDraft[K]) => {
    setDraft((d) => ({ ...d, [k]: v }))
    setFieldError(null)
  }

  const save = async () => {
    if (!draft.label.trim()) {
      setFieldError('A label is required.')
      return
    }
    setSaving(true)
    try {
      await updateNavItem(String(item.id), {
        label: draft.label.trim(),
        icon: draft.icon,
        item_type: draft.item_type,
        route_path: draft.item_type === 'page' ? draft.route_path.trim() : '',
        external_url: draft.item_type === 'link' ? draft.external_url.trim() : '',
        page_body: draft.page_body,
        enabled: draft.enabled,
        admin_only: draft.admin_only,
        open_in_new_tab: draft.open_in_new_tab,
      })
      await refresh()
      toast.success('Menu item saved.')
    } catch (e) {
      toast.error((e as Error)?.message || "Couldn't save the menu item")
    } finally {
      setSaving(false)
    }
  }

  const remove = async () => {
    setSaving(true)
    try {
      await updateNavItem(String(item.id), { archived: true })
      await refresh()
      toast.success('Menu item removed.')
    } catch (e) {
      toast.error((e as Error)?.message || "Couldn't remove the menu item")
      setSaving(false)
      setConfirmRemove(false)
    }
  }

  return (
    <Card>
      <CardContent className="space-y-3 p-4">
        {/* Row 1: reorder + icon + label + icon select + type select + actions */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-col">
            <button
              type="button"
              aria-label="Move up"
              disabled={disabled || index === 0}
              onClick={() => onMove(index, -1)}
              className="rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Move down"
              disabled={disabled || index === total - 1}
              onClick={() => onMove(index, 1)}
              className="rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30"
            >
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>

          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <Icon className="h-4 w-4" />
          </span>

          <Input
            value={draft.label}
            onChange={(e) => set('label', e.target.value)}
            className="h-9 flex-1 min-w-[140px]"
            aria-label="Label"
          />

          <Select value={draft.icon} onValueChange={(v) => set('icon', v)}>
            <SelectTrigger className="h-9 w-[150px]" aria-label="Icon">
              <SelectValue placeholder="Icon" />
            </SelectTrigger>
            <SelectContent>
              {ICON_NAMES.map((n) => {
                const I = ICONS[n]
                return (
                  <SelectItem key={n} value={n}>
                    <span className="flex items-center gap-2">
                      <I className="h-4 w-4" /> {n}
                    </span>
                  </SelectItem>
                )
              })}
            </SelectContent>
          </Select>

          <Select disabled={primary}
            value={draft.item_type}
            onValueChange={(v) => set('item_type', v === 'link' ? 'link' : 'page')}
          >
            <SelectTrigger className="h-9 w-[140px]" aria-label="Type">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="page">Page</SelectItem>
              <SelectItem value="link">External link</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Row 2: path / url + toggles */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {draft.item_type === 'page' ? (
            <div className="flex min-w-[220px] flex-1 items-center gap-2">
              <Label className="shrink-0 text-xs text-muted-foreground">Path</Label>
              <Input
                value={draft.route_path} readOnly={primary}
                onChange={(e) => set('route_path', e.target.value)}
                placeholder="/members/example"
                className="h-9"
              />
            </div>
          ) : (
            <div className="flex min-w-[220px] flex-1 items-center gap-2">
              <Label className="shrink-0 text-xs text-muted-foreground">URL</Label>
              <Input
                value={draft.external_url}
                onChange={(e) => set('external_url', e.target.value)}
                placeholder="https://example.com"
                className="h-9"
              />
            </div>
          )}

          <div className="flex items-center gap-1.5">
            <Switch
              checked={draft.enabled}
              onCheckedChange={(v) => set('enabled', v)}
              aria-label="Visible"
            />
            <span className="text-xs text-muted-foreground">Visible</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Switch
              checked={draft.admin_only}
              onCheckedChange={(v) => set('admin_only', v)}
              aria-label="Admins only"
            />
            <span className="text-xs text-muted-foreground">Admins only</span>
          </div>

          {draft.item_type === 'link' && (
            <div className="flex items-center gap-1.5">
              <Switch
                checked={draft.open_in_new_tab}
                onCheckedChange={(v) => set('open_in_new_tab', v)}
                aria-label="Open in new tab"
              />
              <span className="text-xs text-muted-foreground">New tab</span>
            </div>
          )}
        </div>

        {/* Row 3: expandable page_body + save/remove */}
        <div className="flex items-center justify-between gap-2">
          {!primary && <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
          >
            {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            Page text
          </button>}
          <div className="flex items-center gap-2">
            <Button size="sm" onClick={save} disabled={!dirty || saving}>
              {saving && <Loader2 className="h-4 w-4 animate-spin" />} Save
            </Button>
            {!primary && (confirmRemove ? (
              <div className="flex items-center gap-1">
                <Button size="sm" variant="destructive" onClick={remove} disabled={saving}>
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />} Yes, remove
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setConfirmRemove(false)} disabled={saving}>
                  Cancel
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setConfirmRemove(true)}
                disabled={saving}
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" /> Remove
              </Button>
            ))}
          </div>
        </div>

        {expanded && (
          <Textarea
            value={draft.page_body}
            onChange={(e) => set('page_body', e.target.value)}
            placeholder="Body copy shown on this page (leave blank for the default)."
            rows={5}
            className="text-sm"
          />
        )}

        {fieldError && <p className="text-xs text-destructive">{fieldError}</p>}
      </CardContent>
    </Card>
  )
}

/* ---------------------------- Add menu item form ---------------------------- */

function AddMenuItemForm({
  onClose,
  refresh,
}: {
  onClose: () => void
  refresh: () => Promise<void>
}) {
  const [label, setLabel] = useState('')
  const [icon, setIcon] = useState('FileText')
  const [itemType, setItemType] = useState<'page' | 'link'>('page')
  const [routePath, setRoutePath] = useState('')
  const [externalUrl, setExternalUrl] = useState('')
  const [saving, setSaving] = useState(false)
  const [fieldError, setFieldError] = useState<string | null>(null)
  useAdminDirty(label.trim() !== '' || routePath.trim() !== '' || externalUrl.trim() !== '')

  const create = async () => {
    if (!label.trim()) {
      setFieldError('A label is required.')
      return
    }
    if (itemType === 'link' && !externalUrl.trim()) {
      setFieldError('A URL is required for an external link.')
      return
    }
    setSaving(true)
    try {
      const payload: NewNavItem = {
        label: label.trim(),
        icon,
        item_type: itemType,
        route_path: itemType === 'page' ? routePath.trim() : '',
        external_url: itemType === 'link' ? externalUrl.trim() : '',
        enabled: true,
        admin_only: false,
        open_in_new_tab: false,
      }
      await createNavItem(payload)
      await refresh()
      toast.success('Menu item added.')
      onClose()
    } catch (e) {
      toast.error((e as Error)?.message || "Couldn't add the menu item")
    } finally {
      setSaving(false)
    }
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">New menu item</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Input
            value={label}
            onChange={(e) => {
              setLabel(e.target.value)
              setFieldError(null)
            }}
            placeholder="Label (required)"
            className="h-9 flex-1 min-w-[160px]"
          />
          <Select value={icon} onValueChange={setIcon}>
            <SelectTrigger className="h-9 w-[150px]" aria-label="Icon">
              <SelectValue placeholder="Icon" />
            </SelectTrigger>
            <SelectContent>
              {ICON_NAMES.map((n) => {
                const I = ICONS[n]
                return (
                  <SelectItem key={n} value={n}>
                    <span className="flex items-center gap-2">
                      <I className="h-4 w-4" /> {n}
                    </span>
                  </SelectItem>
                )
              })}
            </SelectContent>
          </Select>
          <Select value={itemType} onValueChange={(v) => setItemType(v === 'link' ? 'link' : 'page')}>
            <SelectTrigger className="h-9 w-[140px]" aria-label="Type">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="page">Page</SelectItem>
              <SelectItem value="link">External link</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {itemType === 'page' ? (
          <div className="flex items-center gap-2">
            <Label className="shrink-0 text-xs text-muted-foreground">Path</Label>
            <Input
              value={routePath}
              onChange={(e) => setRoutePath(e.target.value)}
              placeholder="/members/example — leave blank to auto-generate"
              className="h-9"
            />
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Label className="shrink-0 text-xs text-muted-foreground">URL</Label>
            <Input
              value={externalUrl}
              onChange={(e) => setExternalUrl(e.target.value)}
              placeholder="https://example.com"
              className="h-9"
            />
          </div>
        )}

        {fieldError && <p className="text-xs text-destructive">{fieldError}</p>}

        <div className="flex items-center gap-2 pt-1">
          <Button size="sm" onClick={create} disabled={saving}>
            {saving && <Loader2 className="h-4 w-4 animate-spin" />} Add item
          </Button>
          <Button size="sm" variant="ghost" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

/* ============================= DASHBOARD TAB ============================= */

interface SettingsDraft {
  banner_enabled: boolean
  banner_title: string
  banner_subtitle: string
  banner_button_label: string
  banner_link: string
}

function toSettingsDraft(s: AppSetting): SettingsDraft {
  return {
    banner_enabled: s.banner_enabled !== false,
    banner_title: s.banner_title ?? '',
    banner_subtitle: s.banner_subtitle ?? '',
    banner_button_label: s.banner_button_label ?? '',
    banner_link: s.banner_link ?? '',
  }
}

function DashboardTab({
  settings,
  loading,
  refresh,
}: {
  settings: AppSetting
  loading: boolean
  refresh: () => Promise<void>
}) {
  const [draft, setDraft] = useState<SettingsDraft>(() => toSettingsDraft(settings))
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    setDraft(toSettingsDraft(settings))
  }, [settings])

  const dirty = useMemo(() => {
    const cur = toSettingsDraft(settings)
    return (Object.keys(draft) as (keyof SettingsDraft)[]).some((k) => draft[k] !== cur[k])
  }, [draft, settings])
  useAdminDirty(dirty)

  const set = <K extends keyof SettingsDraft>(k: K, v: SettingsDraft[K]) => {
    setDraft((d) => ({ ...d, [k]: v }))
    setErrors((e) => ({ ...e, [k]: '' }))
  }

  const save = async () => {
    setSaving(true)
    setErrors({})
    try {
      await updateSettings({ ...draft })
      await refresh()
      toast.success('Launch Pad settings saved.')
    } catch (e) {
      const err = e as Error & { status?: number }
      if (err.status === 400) {
        // Field-level error from the server — show it on the banner_link field
        // (the only free-form URL here) as a best-effort mapping.
        setErrors({ banner_link: err.message })
      }
      toast.error(err.message || "Couldn't save settings")
    } finally {
      setSaving(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Launch Pad</CardTitle>
        <CardDescription>This announcement appears below Shop Discounts. The Founders announcement above Community is managed separately.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Top banner */}
        <section className="space-y-4">
          <h3 className="text-sm font-semibold">Lower banner</h3>
          <div className="flex items-center gap-2">
            <Switch
              checked={draft.banner_enabled}
              onCheckedChange={(v) => set('banner_enabled', v)}
              aria-label="Show banner"
            />
            <span className="text-sm">Show banner</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Title">
              <Input value={draft.banner_title} onChange={(e) => set('banner_title', e.target.value)} />
            </Field>
            <Field label="Subtitle">
              <Input value={draft.banner_subtitle} onChange={(e) => set('banner_subtitle', e.target.value)} />
            </Field>
            <Field label="Button label">
              <Input
                value={draft.banner_button_label}
                onChange={(e) => set('banner_button_label', e.target.value)}
              />
            </Field>
            <Field
              label="Button link"
              help="A page in the app like /members/community, or a full https:// link"
              error={errors.banner_link}
            >
              <Input value={draft.banner_link} onChange={(e) => set('banner_link', e.target.value)} />
            </Field>
          </div>
        </section>


        <div className="flex justify-end pt-2">
          <Button onClick={save} disabled={!dirty || saving || loading}>
            {saving && <Loader2 className="h-4 w-4 animate-spin" />} Save
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

/* ------------------------------ Field wrapper ------------------------------ */

function Field({
  label,
  help,
  error,
  children,
}: {
  label: string
  help?: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium">{label}</Label>
      {children}
      {help && !error && <p className="text-xs text-muted-foreground">{help}</p>}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}

/* ================================ BRAND TAB ================================ */

function BrandTab() {
  const { settings, refresh: refreshConfig } = useMembersConfig()
  const brand = useBrand()
  const [brandName, setBrandName] = useState(settings.brand_name ?? '')
  const [accent, setAccent] = useState(settings.accent_color ?? '')
  const [supportEmail, setSupportEmail] = useState(settings.support_email ?? '')
  const [saving, setSaving] = useState(false)
  const [logoBusy, setLogoBusy] = useState<'' | 'light' | 'dark'>('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const lightInput = useRef<HTMLInputElement>(null)
  const darkInput = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setBrandName(settings.brand_name ?? '')
    setAccent(settings.accent_color ?? '')
    setSupportEmail(settings.support_email ?? '')
  }, [settings])

  const textDirty =
    brandName.trim() !== (settings.brand_name ?? '').trim() ||
    accent.trim() !== (settings.accent_color ?? '').trim() ||
    supportEmail.trim() !== (settings.support_email ?? '').trim()
  useAdminDirty(textDirty)

  const accentValid = accent === '' || /^#[0-9a-fA-F]{6}$/.test(accent)
  const emailValid = supportEmail === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(supportEmail)
  const nameValid = brandName.trim().length >= 1 && brandName.trim().length <= 60

  const afterChange = async () => {
    brand.refresh()
    await refreshConfig()
  }

  const save = async () => {
    const errs: Record<string, string> = {}
    if (!nameValid) errs.brand_name = 'App name is required (1–60 characters).'
    if (!accentValid) errs.accent_color = 'Accent must be a hex color like #2563eb, or empty.'
    if (!emailValid) errs.support_email = 'Enter a valid email address, or leave it empty.'
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    setSaving(true)
    try {
      await updateSettings({
        brand_name: brandName.trim(),
        accent_color: accent.trim(),
        support_email: supportEmail.trim(),
      })
      await afterChange()
      toast.success('Brand saved.')
    } catch (e) {
      toast.error((e as Error)?.message || "Couldn't save the brand")
    } finally {
      setSaving(false)
    }
  }

  const upload = async (file: File, variant: 'light' | 'dark') => {
    setLogoBusy(variant)
    try {
      await uploadLogo(file, variant)
      await afterChange()
      toast.success(variant === 'light' ? 'Logo uploaded.' : 'Dark-mode logo uploaded.')
    } catch (e) {
      toast.error((e as Error)?.message || "Couldn't upload the logo")
    } finally {
      setLogoBusy('')
      if (lightInput.current) lightInput.current.value = ''
      if (darkInput.current) darkInput.current.value = ''
    }
  }

  const removeLogo = async (variant: 'light' | 'dark') => {
    setLogoBusy(variant)
    try {
      await updateSettings(variant === 'light' ? { logo_url: '' } : { logo_dark_url: '' })
      await afterChange()
      toast.success('Logo removed.')
    } catch (e) {
      toast.error((e as Error)?.message || "Couldn't remove the logo")
    } finally {
      setLogoBusy('')
    }
  }

  const lightLogo = brand.logoUrl || settings.logo_url || ''
  const darkLogo = brand.logoDarkUrl || settings.logo_dark_url || ''

  return (
    <Card>
      <CardHeader>
        <CardTitle>Brand</CardTitle>
        <CardDescription>App name, logo, accent color, and support contact used across the whole app.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* App name */}
        <Field label="App name" error={errors.brand_name}>
          <Input
            value={brandName}
            onChange={(e) => { setBrandName(e.target.value); setErrors((er) => ({ ...er, brand_name: '' })) }}
            maxLength={60}
            placeholder="House Plant Club"
          />
        </Field>

        {/* Logo (light) */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Logo (light)</Label>
          <div className="flex items-center gap-3">
            {lightLogo ? (
              <img src={lightLogo} alt="Logo" className="h-10 w-auto max-w-[180px] rounded border border-border object-contain" />
            ) : (
              <span className="flex h-10 w-24 items-center justify-center rounded border border-dashed border-border text-muted-foreground">
                <ImageIcon className="h-4 w-4" />
              </span>
            )}
            <input ref={lightInput} type="file" accept="image/png,image/jpeg,image/webp" className="hidden"
              onChange={(e) => { const f = e.target.files?.[0]; if (f) void upload(f, 'light') }} />
            <Button size="sm" variant="outline" disabled={logoBusy !== ''} onClick={() => lightInput.current?.click()}>
              {logoBusy === 'light' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />} Upload
            </Button>
            {lightLogo && (
              <Button size="sm" variant="ghost" disabled={logoBusy !== ''} onClick={() => void removeLogo('light')}
                className="text-destructive hover:bg-destructive/10 hover:text-destructive">
                <X className="h-4 w-4" /> Remove
              </Button>
            )}
          </div>
          <p className="text-xs text-muted-foreground">png, jpeg, or webp · max 2 MB. Recommended: horizontal, about 4:1, 800 x 200 px, transparent background.</p>
        </div>

        {/* Logo (dark) */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Logo (dark mode, optional)</Label>
          <div className="flex items-center gap-3">
            {darkLogo ? (
              <span className="inline-block rounded bg-slate-900 p-1">
                <img src={darkLogo} alt="Dark logo" className="h-10 w-auto max-w-[180px] rounded object-contain" />
              </span>
            ) : (
              <span className="flex h-10 w-24 items-center justify-center rounded border border-dashed border-border text-muted-foreground">
                <ImageIcon className="h-4 w-4" />
              </span>
            )}
            <input ref={darkInput} type="file" accept="image/png,image/jpeg,image/webp" className="hidden"
              onChange={(e) => { const f = e.target.files?.[0]; if (f) void upload(f, 'dark') }} />
            <Button size="sm" variant="outline" disabled={logoBusy !== ''} onClick={() => darkInput.current?.click()}>
              {logoBusy === 'dark' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />} Upload
            </Button>
            {darkLogo && (
              <Button size="sm" variant="ghost" disabled={logoBusy !== ''} onClick={() => void removeLogo('dark')}
                className="text-destructive hover:bg-destructive/10 hover:text-destructive">
                <X className="h-4 w-4" /> Remove
              </Button>
            )}
          </div>
          <p className="text-xs text-muted-foreground">Shown in place of the light logo when the app is in dark mode. Recommended: horizontal, about 4:1, 800 x 200 px, transparent background.</p>
        </div>

        {/* Accent color */}
        <div className="space-y-2">
          <Field label="Accent color" error={errors.accent_color}>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={accentValid && accent ? accent : '#2563eb'}
                onChange={(e) => { setAccent(e.target.value); setErrors((er) => ({ ...er, accent_color: '' })) }}
                className="h-10 w-12 cursor-pointer rounded border border-border bg-background p-1"
                aria-label="Accent color picker"
              />
              <Input
                value={accent}
                onChange={(e) => { setAccent(e.target.value); setErrors((er) => ({ ...er, accent_color: '' })) }}
                placeholder="#2563eb"
                className="w-32"
              />
              <Button size="sm" variant="outline" onClick={() => setAccent('')}>Use neutral</Button>
              <span
                className="inline-flex h-9 items-center rounded-md px-3 text-sm font-medium text-white"
                style={{ backgroundColor: accentValid && accent ? accent : 'hsl(var(--primary))' }}
              >
                Primary button
              </span>
            </div>
          </Field>
        </div>

        {/* Support email */}
        <Field label="Support email" error={errors.support_email} help="Shown in the Support dialog. Leave empty to hide it.">
          <Input
            type="email"
            value={supportEmail}
            onChange={(e) => { setSupportEmail(e.target.value); setErrors((er) => ({ ...er, support_email: '' })) }}
            placeholder="support@example.com"
          />
        </Field>

        <div className="flex justify-end pt-2">
          <Button onClick={save} disabled={!textDirty || saving || !nameValid || !accentValid || !emailValid}>
            {saving && <Loader2 className="h-4 w-4 animate-spin" />} Save brand
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

/* ========================= PLANT ANSWERS PANEL ========================= */

function PlantAnswersAdminPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Plant Answer Engine</CardTitle>
        <CardDescription>
          Generate and publish answers to Facebook community questions — a short Facebook reply plus a published answer for the searchable library.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <p className="text-sm text-muted-foreground">
          The full answer workspace has the dual-answer editor, draft queue, and publish flow. Open it to create and publish answers.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button asChild>
            <Link to="/members/admin/plant-answers">Open the answer workspace</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to={publicDirectory}>View the public library</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}