import { useEffect, useState, type ReactNode } from 'react'
import { useLocation, Navigate, Route, Routes } from 'react-router-dom'
import { useAuth, overskill } from '@/lib/auth'
import { fetchMembersConfig } from '@/lib/membersArea'
import { earlyAccessHost, fullClub } from '@/lib/clubRelease'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { EarlyShell, EarlyHome, EarlyShop } from '@/components/EarlyClub'
import { RewardsProvider } from '@/hooks/useRewards'
import PlantAnswersLibrary from '@/pages/PlantAnswersLibrary'
import PlantAnswerDetail from '@/pages/PlantAnswerDetail'
import Membership from '@/pages/Membership'
import Rewards from '@/pages/Rewards'
import PlantHelper from '@/pages/PlantHelper'
import { PlantCareLibrary } from '@/components/PlantCareLibrary'

// Match the same decoded paths as the router. Keep login, callbacks, shipping,
// public articles and account management in the existing shell.
export function ClubRelease({ children }: { children: ReactNode }) {
  const {pathname} = useLocation()
  let path = pathname
  try { path = decodeURIComponent(path) } catch { /* unknown route */ }
  // Only the public instructions are part of discovery. The course and
  // every member route still go through the existing access checks.
  if (path === '/challenge/plant-check-in' || path === '/challenge/plant-check-in/') return <>{children}</>
  if (!earlyAccessHost(location.hostname) ||
      !/^\/(dashboard|members|community|community-feed|messages|onboarding|plant-helper|digest|challenge|release-check)(\/|$)/i.test(path)) return <>{children}</>
  return <ProtectedRoute><ReleaseSession>{children}</ReleaseSession></ProtectedRoute>
}

function ReleaseSession({ children }: { children: ReactNode }) {
  const {user, loading} = useAuth()
  const {pathname,search} = useLocation()
  const params = new URLSearchParams(search)
  const view = pathname === '/dashboard' ? params.get('view') : null
  const [simulating,setSimulating] = useState(view === 'early')
  useEffect(() => {
    if (view === 'early' || view === 'full') setSimulating(view==='early')
  },[view])
  const [access,setAccess] = useState<{id:string, full:boolean} | null>(null)
  const id = user?.id ? String(user.id) : ''
  useEffect(() => {
    if (!id) return
    let live = true
    let version = 0
    async function load() {
      const stamp = ++version
      const [me, config] = await Promise.all([
        overskill.auth.checkSession().catch(()=>null),
        fetchMembersConfig().catch(()=>null),
      ])
      if (live && stamp === version) {
        const trusted = me && String(me.id) === id && fullClub(me.app_context,config?.is_admin === true)
        setAccess({ id, full: !!trusted })
      }
    }
    void load()
    window.addEventListener('focus',load)
    return () => {live=false; window.removeEventListener('focus',load)}
  },[id])
  if (loading || !id || access?.id !== id) return <p role="status" className="grid min-h-screen place-content-center justify-items-center gap-4 p-8"><img data-app-icon src="/houseplant-gradient.svg" alt="" width="76" height="76" />Opening HousePlant Club…</p>
  // The review URL may reduce a staff member's view. It can never increase access.
  const review = view === 'early' || (view !== 'full' && simulating)
  if (access.full && !review) return <>{children}</>
  return <RewardsProvider key={id} previewId={access.full ? undefined : id}>
    <EarlyShell>
      <Routes>
        <Route path="/dashboard" element={<EarlyHome memberId={id} review={access.full} />} />
        <Route path="/members/community/answers" element={<PlantAnswersLibrary embedded limited />} />
        <Route path="/members/community/answers/:id" element={<PlantAnswerDetail embedded limited />} />
        <Route path="/members/membership" element={<Membership embedded limited />} />
        <Route path="/plant-helper" element={<PlantHelper />} />
        <Route path="/plant-helper/:caseId" element={<PlantHelper />} />
        <Route path="/members/rewards" element={<Rewards />} />
        <Route path="/members/shop-discounts" element={<EarlyShop />} />
        <Route path="/members/courses" element={<main className="space-y-4"><h1 className="font-display text-3xl">Plant Care Library</h1><PlantCareLibrary/></main>} />
        <Route path="*" element={<Navigate replace to="/dashboard" />} />
      </Routes>
    </EarlyShell>
  </RewardsProvider>
}
