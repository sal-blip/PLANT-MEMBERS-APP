import { createContext, type ReactNode, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { weeklyPoints } from '@/lib/rewardRules'
import { getAuthToken, useAuth } from '@/lib/auth'

interface Award {
  id: string
  label: string
  points: number
  created_at: string
}

interface Wallet {
  streak?: number
  version?: number
  member?: string
  balance: number
  unread_points: number
  through: string
  action_waiting: boolean
  daily_available: boolean
  daily_earned: boolean
  history: Award[]
}

class Planned extends Error {}
const enabled = import.meta.env.VITE_REWARDS_ENABLED === 'true'

async function rewardsRequest(path: string, body?: unknown, previewId?: string): Promise<Wallet> {
  const token = getAuthToken()
  if (!token) throw new Error('Sign in again to open Rewards.')
  const response = await fetch('/api/rewards' + path, {
    cache:'no-store', signal:AbortSignal.timeout(8000),
    headers: { Authorization: 'Bearer ' + token, ...(body === undefined ? {} : { 'Content-Type': 'application/json' }) },
    ...(body === undefined ? {} : { method: 'POST', body: JSON.stringify(body) }),
  })
  if(previewId && body===undefined && (response.status===404 || (response.ok && !response.headers.get('content-type')?.includes('application/json'))))throw new Planned()
  if (!response.ok) throw new Error('Rewards couldn’t load.')
  const value = await response.json()
  if(previewId && value?.version!==1 && body===undefined) throw new Planned()
  if(previewId && (value?.member!==previewId || value.version!==1))throw new Error('Account changed.')
  if (!Number.isSafeInteger(value?.balance) || !Number.isSafeInteger(value.unread_points) || typeof value.through !== 'string' || !Array.isArray(value.history)) {
    throw new Error('Rewards couldn’t load.')
  }
  if (previewId && value.version === 1 && location.hostname === 'preview-erblbx.overskill.app') {
    const projection = weeklyPoints<Award>(value.history, value.balance, value.unread_points)
    if (projection) return { ...value, ...projection }
  }
  return value as Wallet
}

type Rewards = {
  status: 'planned' | 'loading' | 'ready' | 'error'
  wallet: Wallet | null
  refresh: () => Promise<void>
  markSeen: (through: string) => Promise<void>
}

const RewardsContext = createContext<Rewards>({
  status: 'planned', wallet: null, refresh: async () => {}, markSeen: async () => {},
})

export function RewardsProvider({ children, previewId }: { children: ReactNode; previewId?:string }) {
  const { user } = useAuth()
  return <AccountRewards key={user?.id || 'anonymous'} active={(enabled || !!previewId) && !!user?.id} previewId={previewId}>{children}</AccountRewards>
}

function AccountRewards({ active, children, previewId }: { active: boolean; children: ReactNode; previewId?:string }) {
  const [planned,setPlanned]=useState(false)
  const [wallet, setWallet] = useState<Wallet | null>(null)
  const [error, setError] = useState(false)
  const requestVersion = useRef(0)

  const refresh = useCallback(async () => {
    if (!active) return
    const version = ++requestVersion.current
    try {
      const summary = await rewardsRequest('',undefined,previewId)
      if (version !== requestVersion.current) return
      const next = summary.daily_available
        ? await rewardsRequest('/check-in', {},previewId) : summary
      if (version !== requestVersion.current) return
      setPlanned(false)
      setWallet(next)
      setError(false)
    } catch (err) {
      if (version !== requestVersion.current) return
      setWallet(null)
      setPlanned(err instanceof Planned)
      setError(!(err instanceof Planned))
    }
  }, [active,previewId])

  const markSeen = useCallback(async (through: string) => {
    if (!active) return
    const version = ++requestVersion.current
    try {
      const next = await rewardsRequest('/seen', { through },previewId)
      if (version === requestVersion.current) { setWallet(next); setError(false) }
    } catch { /* Keep unread awards visible until confirmed. */ }
  }, [active,previewId])

  useEffect(() => {
    if (!active) return
    void refresh()
    const onFocus = () => { void refresh() }
    window.addEventListener('focus', onFocus)
    return () => window.removeEventListener('focus', onFocus)
  }, [active, refresh])

  return <RewardsContext.Provider value={{ status: !active || planned ? 'planned' : error ? 'error' : wallet ? 'ready' : 'loading', wallet, refresh, markSeen }}>{children}</RewardsContext.Provider>
}

export function useRewards() {
  return useContext(RewardsContext)
}
