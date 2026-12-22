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
  ticket_eligible?: number
  purchase_points?: number
  balance: number
  unread_points: number
  through: string
  action_waiting: boolean
  daily_available: boolean
  daily_earned: boolean
  history: Award[]
}

class Planned extends Error {}
const preview = location.hostname === 'preview-erblbx.overskill.app'
const live = ['app.houseplantclub.com','plantcare-members-community.overskill.app'].includes(location.hostname)
const enabled = live || preview || import.meta.env.VITE_REWARDS_ENABLED === 'true'

async function rewardsRequest(path: string, body?: unknown, accountId?: string): Promise<Wallet> {
  const token = getAuthToken()
  if (!token) throw new Error('Sign in again to open Rewards.')
  const response = await fetch('/api/rewards' + path, {
    cache:'no-store', signal:AbortSignal.timeout(8000),
    headers: { Authorization: 'Bearer ' + token, ...(body === undefined ? {} : { 'Content-Type': 'application/json' }) },
    ...(body === undefined ? {} : { method: 'POST', body: JSON.stringify(body) }),
  })
  if(accountId && body===undefined && (response.status===404 || (response.ok && !response.headers.get('content-type')?.includes('application/json'))))throw new Planned()
  if (!response.ok) throw new Error('Rewards couldn’t load.')
  const value = await response.json()
  if(!accountId || value?.member!==accountId)throw new Error('Account changed.')
  if(value?.version!==2 && !(preview && value?.version===1)) throw new Planned()
  if(value.version===2) {
    const nonnegative = (v:number) => Number.isSafeInteger(v) && v>=0
    if (![value.streak,value.ticket_eligible,value.purchase_points,value.unread_points,value.balance].every(nonnegative) ||
        value.balance !== value.ticket_eligible + value.purchase_points ||
        typeof value.daily_earned!=='boolean' || typeof value.daily_available!=='boolean' ||
        (value.daily_available && value.daily_earned)) throw new Error('Invalid rewards balance.')
  }
  if (!Number.isSafeInteger(value?.balance) || !Number.isSafeInteger(value.unread_points) || typeof value.through !== 'string' || !Array.isArray(value.history) ||
    value.history.some((row:Award)=>!row || typeof row.id!=='string' || typeof row.label!=='string' || !Number.isSafeInteger(row.points))) {
    throw new Error('Rewards couldn’t load.')
  }
  if (accountId && value.version === 1 && location.hostname === 'preview-erblbx.overskill.app') {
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
  return <AccountRewards key={user?.id || 'anonymous'} active={(enabled || !!previewId) && !!user?.id} accountId={user?.id ? String(user.id) : undefined}>{children}</AccountRewards>
}

function AccountRewards({ active, children, accountId }: { active: boolean; children: ReactNode; accountId?:string }) {
  const [planned,setPlanned]=useState(false)
  const [wallet, setWallet] = useState<Wallet | null>(null)
  const [error, setError] = useState(false)
  const requestVersion = useRef(0)

  const refresh = useCallback(async () => {
    if (!active) return
    const version = ++requestVersion.current
    try {
      const summary = await rewardsRequest('',undefined,accountId)
      if (version !== requestVersion.current) return
      const next = summary.daily_available
        ? await rewardsRequest('/check-in', {},accountId) : summary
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
  }, [active,accountId])

  const markSeen = useCallback(async (through: string) => {
    if (!active) return
    const version = ++requestVersion.current
    try {
      const next = await rewardsRequest('/seen', { through },accountId)
      if (version === requestVersion.current) { setWallet(next); setError(false) }
    } catch { /* Keep unread awards visible until confirmed. */ }
  }, [active,accountId])

  useEffect(() => {
    if (!active) return
    void refresh()
    const onFocus = () => { void refresh() }
    window.addEventListener('focus', onFocus)
    window.addEventListener('overskill:entitlement-changed', onFocus)
    return () => {
      requestVersion.current++
      window.removeEventListener('focus', onFocus)
      window.removeEventListener('overskill:entitlement-changed', onFocus)
    }
  }, [active, refresh])

  return <RewardsContext.Provider value={{ status: !active || planned ? 'planned' : error ? 'error' : wallet ? 'ready' : 'loading', wallet, refresh, markSeen }}>{children}</RewardsContext.Provider>
}

export function useRewards() {
  return useContext(RewardsContext)
}
