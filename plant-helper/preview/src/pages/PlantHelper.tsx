import { editorHost } from '@/lib/clubCheckout'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useParams, useNavigate, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft, Camera, History, ImagePlus, Leaf, Loader2, Lock, Plus, RefreshCw,
  Send, Sparkles, Sprout, Trash2, X,
} from 'lucide-react'
import { earlyAccessHost } from '@/lib/clubRelease'
import { readBalance, type TokenBalance } from '@/lib/plantTokens'
import { storeHost } from '@/lib/pointsStore'
import { PlantTokenBar } from '@/components/plant/PlantTokenBar'
import { useAuth } from '@/lib/auth'
import { timeAgo } from '@/lib/community'
import {
  askPlant, fileToDataUrl, getPlantCaseMessages, listPlantCases,
  type PlantCaseSummary, type PlantMessage,
} from '@/lib/plantEngine'
import { hasGnatDiagnosis } from '@/lib/plantAnswerPilot'
import { trackFirstPlantReport } from '@/lib/challenge-metrics'
import { recoverPlantTurn, rememberPlantReport, type PlantAttempt } from '@/lib/plantCheckRecovery'
import { DiagnosisCard } from '@/components/plant/DiagnosisCard'
import { EmbeddedUpsellCard } from '@/components/founders/EmbeddedUpsellCard'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { toast } from '@/components/ui/sonner'
import { cn } from '@/lib/utils'

function usageSummary(reply: unknown) {
  const source = reply as Record<string, unknown>
  const usage = source.usage as Record<string, unknown> | undefined
  const fields = ['provider','model','input_tokens','output_tokens','credits_used','cost_usd']
  return 'Response usage · ' + fields.map((key,i) => {
    const value = usage?.[key] ?? source[key]
    const valid = i < 2 ? typeof value === 'string' && /^[a-z0-9._:/-]{1,90}$/i.test(value)
      : typeof value === 'number' && isFinite(value) && value >= 0
    return key.replace('_',' ') + ' ' + (valid ? String(value) : 'unreported')
  }).join(' · ')
}

const MAX_PHOTOS = 4
const tokenPreview = earlyAccessHost(location.hostname)

const STARTERS = [
  'Why are the tips of my calathea turning brown and crispy?',
  'Is this spider mite damage or just dry air? I can share a photo.',
  'How do I know when my snake plant actually needs water?',
  'What\'s wrong with my monstera — it\'s drooping even after watering?',
  'Is this plant safe around cats?',
  'Help me identify this plant.',
]

interface PendingPhoto {
  dataUrl: string
  name: string
}

export default function PlantHelper() {
  const { user, loading } = useAuth()
  const memberId = String(user?.id || '')
  return <PlantConversation key={memberId} memberId={memberId} authLoading={loading} />
}

function PlantConversation({ memberId, authLoading }: { memberId: string; authLoading: boolean }) {
  const { caseId: routeCaseId } = useParams<{ caseId?: string }>()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const location = useLocation()
  const fromHelper = location.state?.plantThread === true
  const inThread = !!routeCaseId || fromHelper
  const diagnostics = tokenPreview && params.get('usage') === '1'
  const [measurement,setMeasurement] = useState<string>('')
  const photoStart = !routeCaseId && params.get('start') === 'photo'
  const helperPath = photoStart ? '/plant-helper?start=photo' : '/plant-helper'


  const [cases, setCases] = useState<PlantCaseSummary[]>([])
  const [showHistory, setShowHistory] = useState(false)
  const [messages, setMessages] = useState<PlantMessage[]>([])
  const [caseId, setCaseId] = useState<string | undefined>(routeCaseId)
  const [input, setInput] = useState('')
  const [photos, setPhotos] = useState<PendingPhoto[]>([])
  const [sending, setSending] = useState(false)
  const [loadingCase, setLoadingCase] = useState(!!routeCaseId)
  const [caseError, setCaseError] = useState('')
  const [caseRead, retryCaseRead] = useState(0)
  const failedAttempt = useRef<PlantAttempt | null>(null)
  const sendingNow = useRef(false)
  const viewVersion = useRef(0)
  const deliveredCase = useRef('')
  const [error, setError] = useState<string | null>(null)
  // True when the worker refused the scan because the free allowance is spent.
  const [limitReached, setLimitReached] = useState(false)
  const [requestedPhoto, setRequestedPhoto] = useState<string>('')

  const fileRef = useRef<HTMLInputElement>(null)
  const photoButton = useRef<HTMLButtonElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  // In mobile browsers the keyboard can shrink the visual viewport without changing dvh.
  useEffect(() => {
    const shell = scrollRef.current?.closest<HTMLElement>('[data-helper-shell]')
    const viewport = window.visualViewport
    if (!shell || !viewport) return
    const resize = () => {
      shell.style.height = viewport.scale === 1 ? viewport.height + 'px' : ''
    }
    resize()
    viewport.addEventListener('resize', resize)
    return () => {
      viewport.removeEventListener('resize', resize)
      shell.style.removeProperty('height')
    }
  }, [authLoading, memberId])

  const signedIn = !!memberId
  const [balance, setBalance] = useState<TokenBalance|null>(null)
  const reads = useRef(0)
  const requestKey = useRef('')
  useEffect(() => {
    if (signedIn && !authLoading && photoStart) photoButton.current?.focus({ preventScroll: true })
  }, [signedIn, authLoading, photoStart])

  /* ---------- Load the case list ---------- */
  const loadCases = useCallback(async () => {
    if (!signedIn) return
    const n = ++reads.current
    try {
      const rows = await listPlantCases(value => {
        if (tokenPreview && n === reads.current) setBalance(readBalance(value, memberId))
      })
      if (n === reads.current) setCases(rows)
    } catch {
      if (n === reads.current) setBalance(null)
    }
  }, [signedIn, memberId])

  useEffect(() => {
    if (authLoading || !signedIn) return
    void loadCases()
    if (!tokenPreview) return
    const refresh = () => { void loadCases() }
    window.addEventListener('focus', refresh)
    window.addEventListener('overskill:entitlement-changed', refresh)
    return () => {
      reads.current++
      window.removeEventListener('focus', refresh)
      window.removeEventListener('overskill:entitlement-changed', refresh)
    }
  }, [authLoading, signedIn, loadCases])

  // A suggested question gets its own history entry even on a quota or network error.
  // Returning from it must invalidate late replies and restore the starter list.
  const wasInThread = useRef(inThread)
  useEffect(() => {
    if (wasInThread.current && !inThread) {
      viewVersion.current++
      sendingNow.current = false
      setSending(false)
      setShowHistory(false)
      setInput('')
      setPhotos([])
      setMessages([])
      setRequestedPhoto('')
      setMeasurement('')
      clearSendError()
    }
    wasInThread.current = inThread
  }, [inThread])

  useEffect(() => {
    const version = ++viewVersion.current
    setSending(false)
    if (routeCaseId && routeCaseId === deliveredCase.current) {
      deliveredCase.current = ''
    } else {
      setCaseId(routeCaseId)
      setInput('')
      setPhotos([])
      setMessages([])
      setError(null)
      setCaseError('')
      setLimitReached(false)
      setRequestedPhoto('')
      failedAttempt.current = null
      setLoadingCase(!!routeCaseId && signedIn)
      if (routeCaseId && signedIn) {
        void getPlantCaseMessages(routeCaseId).then(rows => {
          if (viewVersion.current === version) setMessages(rows)
        }).catch((reason: unknown) => {
          if (viewVersion.current === version) setCaseError(reason instanceof Error ? reason.message : "Couldn't open this conversation.")
        }).finally(() => {
          if (viewVersion.current === version) setLoadingCase(false)
        })
      }
    }
    return () => { viewVersion.current = version + 1; sendingNow.current = false }
  }, [routeCaseId, caseRead, signedIn])

  /* ---------- Auto-scroll to the newest message ---------- */
  useEffect(() => {
    const box = scrollRef.current
    if (box) box.scrollTop = sending || error || messages.length > 2 ? box.scrollHeight : 0
  }, [messages, sending, error, routeCaseId])

  /* ---------- Photo picking ---------- */
  const pickPhotos = async (files: FileList | null) => {
    if (!files || files.length === 0) return
    const room = MAX_PHOTOS - photos.length
    if (room <= 0) {
      toast.error(`You can share up to ${MAX_PHOTOS} photos at a time.`)
      return
    }
    const version = viewVersion.current
    const chosen = Array.from(files).slice(0, room)
    try {
      const read = await Promise.all(chosen.map(async (f) => ({ dataUrl: await fileToDataUrl(f), name: f.name })))
      if (version !== viewVersion.current || sendingNow.current) return
      clearSendError()
      setPhotos((prev) => [...prev, ...read].slice(0, MAX_PHOTOS))
    } catch {
      toast.error("One of those photos couldn't be read. Try a different image.")
    }
  }

  function clearSendError() {
    failedAttempt.current = null
    setError(null)
    setLimitReached(false)
  }

  const removePhoto = (i: number) => {
    clearSendError()
    setPhotos(prev => prev.filter((_, idx) => idx !== i))
  }

  async function send(text?: string) {
    const question = (text ?? input).trim() || (photos.length ? 'What can you tell from this plant photo, and what should I do first?' : '')
    if (!question || sendingNow.current || loadingCase || caseError || limitReached) return
    if (!signedIn) {
      navigate(`/login?redirect=${encodeURIComponent(helperPath)}`)
      return
    }
    const version = viewVersion.current
    if (!inThread) navigate(location.pathname + location.search, { state: { plantThread: true } })
    setMeasurement('')
    sendingNow.current = true
    setSending(true)
    setError(null)
    if (text !== undefined) setInput(text)
    const prior = failedAttempt.current
    const attempt: PlantAttempt = prior?.question === question ? prior : {
      caseId, question, startedAt: Date.now(), photoCount: photos.length,
      previousCases: new Set(cases.map(c => String(c.id))), previousMessages: new Set(messages.map(m => m.id)),
    }

    function deliver(id: string, rows: PlantMessage[], answer: PlantMessage) {
      if (version !== viewVersion.current) return
      setMessages(rows)
      setInput('')
      setPhotos([])
      setRequestedPhoto(answer.diagnosis?.needs_photo ? answer.diagnosis.photo_request || '' : '')
      failedAttempt.current = null
      if (id && answer.kind === 'diagnosis' && answer.diagnosis && !answer.diagnosis.needs_photo &&
          rows.some(row => row.role === 'user' && row.image_paths?.length > 0)) {
        rememberPlantReport(memberId, id)
        trackFirstPlantReport(memberId)
      }
      if (id && id !== routeCaseId) {
        deliveredCase.current = id
        setCaseId(id)
        navigate('/plant-helper/' + encodeURIComponent(id) + (diagnostics ? '?usage=1' : ''), {
          replace: true, state: { plantThread: fromHelper || !routeCaseId },
        })
      }
      void loadCases()
    }

    if (prior !== attempt) requestKey.current = storeHost ? crypto.randomUUID() : ''
    let checkingHistory = prior === attempt
    try {
      if (checkingHistory) {
        const recovery = await recoverPlantTurn(attempt)
        if (version !== viewVersion.current) return
        checkingHistory = false
        if (recovery.state === 'saved') {
          deliver(recovery.caseId, recovery.messages, recovery.reply)
          return
        }
        if (recovery.state === 'uncertain') {
          setError('Your question may already be in your case history. Check again shortly to see whether a report is ready.')
          void loadCases()
          return
        }
      }
      const result = await askPlant(question, photos.map(photo => photo.dataUrl), caseId, requestKey.current || undefined)
      if (version !== viewVersion.current) {
        // The member left while the report was processing. Keep its case reachable from Launch Pad.
        if (result.case_id && result.kind === 'diagnosis' && result.diagnosis && !result.diagnosis.needs_photo &&
            (photos.length > 0 || result.images_analyzed > 0)) rememberPlantReport(memberId, String(result.case_id))
        return
      }
      if (diagnostics) setMeasurement(usageSummary(result))
      const now = new Date().toISOString()
      const userTurn: PlantMessage = {
        id: 'local-question-' + attempt.startedAt, role: 'user', content: question,
        kind: photos.length ? 'photo' : 'text', image_paths: photos.map((_, i) => 'photo-' + i),
        citations: [], created_at: now,
      }
      const reply: PlantMessage = {
        id: 'local-answer-' + attempt.startedAt, role: 'assistant', content: result.answer, kind: result.kind,
        diagnosis: result.diagnosis || null, citations: result.citations || [], image_paths: [], created_at: now,
      }
      deliver(String(result.case_id || caseId || ''), [...messages, userTurn, reply], reply)
    } catch (e) {
      if (version !== viewVersion.current) return
      const msg = checkingHistory ? 'Couldn’t check your saved conversation yet. Your photo and question are still here. Try again when connected.'
        : e instanceof Error ? e.message : 'Plant Helper couldn’t answer. Try again.'
      const failure = e as { status?: number; code?: string } | null
      const limited = !checkingHistory && (failure?.status === 402 || failure?.code === 'scan_limit_reached' || failure?.code === 'tokens_exhausted')
      const outcomeUnknown = checkingHistory || !failure?.status || failure.status === 408 || failure.status >= 500
      failedAttempt.current = !limited && outcomeUnknown ? attempt : null
      if (limited && tokenPreview) void loadCases()
      setLimitReached(limited)
      setError(msg)
      toast.error(msg)
    } finally {
      if (version === viewVersion.current) {
        sendingNow.current = false
        setSending(false)
      }
    }
  }

  const startNew = () => {
    setShowHistory(false)
    if (fromHelper) { navigate(-1); return }
    setCaseId(undefined)
    setMessages([])
    setPhotos([])
    setInput('')
    setRequestedPhoto('')
    setCaseError('')
    clearSendError()
    navigate('/plant-helper', { replace: true })
  }

  const openCase = (id: string) => {
    setShowHistory(false)
    navigate('/plant-helper/' + encodeURIComponent(id), { replace: inThread, state: { plantThread: !inThread || fromHelper } })
  }

  const isEmpty = messages.length === 0 && !loadingCase && !caseError && !error && !sending
  const isDiagnosticThread = useMemo(() => messages.some((m) => m.kind === 'diagnosis' || m.image_paths.length > 0), [messages])

  const latestReportId = [...messages].reverse().find(m => m.kind === 'diagnosis' && m.diagnosis)?.id

  /* ---------- Signed-out gate ---------- */
  if (authLoading) {
    return (
      <div className="mx-auto max-w-2xl px-4 pb-24 pt-10">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="mt-6 h-64 w-full rounded-2xl" />
      </div>
    )
  }
  if (!signedIn) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-4 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary">
          <Lock className="h-6 w-6" />
        </span>
        <h1 className="mt-5 font-display text-2xl font-bold">Ask the plant helper</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Sign in to get a real, photo-based diagnosis from the community's AI plant helper — and keep your plant conversations in one place.
        </p>
        <Button asChild className="mt-6">
          <Link to={`/login?redirect=${encodeURIComponent(helperPath)}`}>Sign in to continue</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto flex h-full min-h-0 max-w-3xl flex-col px-3 sm:px-5">
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between gap-1 border-b border-border py-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <button type="button"
            aria-label={showHistory ? 'Close history' : inThread ? 'Back to Plant Helper' : 'Back to Launch Pad'}
            onClick={() => showHistory ? setShowHistory(false) : inThread ? startNew() : navigate('/dashboard')}
            className="grid size-12 shrink-0 place-items-center rounded-full border border-primary/20 bg-card text-primary shadow-sm transition-colors hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="size-6" aria-hidden />
          </button>
          <span className="hidden h-8 w-8 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary sm:grid">
            <Sprout className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <h1 className="truncate font-display text-base font-bold leading-tight">Plant Helper</h1>
            <p className="truncate text-xs text-muted-foreground">AI plant care</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {cases.length > 0 && (
            <Button aria-label="History" variant="ghost" size="sm" onClick={() => setShowHistory((s) => !s)} className="h-11 min-w-11 gap-1.5 px-2">
              <History className="h-4 w-4" /> <span className="hidden sm:inline">History</span>
            </Button>
          )}
          <Button aria-label="New case" variant="outline" size="sm" onClick={startNew} disabled={sending} className="h-11 min-w-11 gap-1.5 px-2">
            <Plus className="h-4 w-4" /> <span className="hidden sm:inline">New</span>
          </Button>
        </div>
      </div>

      {editorHost(window.location.hostname) && <a className="flex min-h-12 shrink-0 items-center justify-between gap-2 rounded-xl bg-primary/5 px-3 text-sm font-semibold text-primary" href="https://preview-erblbx.overskill.app/plant-helper" target="_blank" rel="noopener noreferrer">Plant Helper tokens <span>Open test wallet ↗</span></a>}
      {storeHost && <PlantTokenBar balance={balance} limited={limitReached} onDelivered={()=>{
        if(limitReached){ setLimitReached(false); setError('') }
        void loadCases()
      }}/>}
      {/* History drawer */}
      {showHistory && (
        <div className="border-b border-border bg-muted/40 px-3 py-3">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Your plant conversations</p>
          <div className="max-h-44 space-y-1 overflow-y-auto">
            {cases.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => openCase(c.id)} disabled={sending}
                className={cn(
                  'flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors',
                  c.id === caseId ? 'bg-primary/10 text-foreground' : 'hover:bg-muted text-foreground/90',
                )}
              >
                <span className="min-w-0 truncate">{c.title}</span>
                <span className="shrink-0 text-xs text-muted-foreground">{timeAgo(c.last_message_at)}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Thread */}
      <div ref={scrollRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain py-4 [overflow-wrap:anywhere]">
        {loadingCase && (
          <div className="space-y-3">
            <Skeleton className="h-16 w-3/4 rounded-2xl" />
            <Skeleton className="ml-auto h-24 w-2/3 rounded-2xl" />
          </div>
        )}

        {caseError && (
          <div role="alert" className="rounded-xl border border-border p-3 text-sm">
            <p>{caseError}</p>
            <Button variant="outline" size="sm" className="mt-2" onClick={() => retryCaseRead(value => value + 1)}>Retry loading case</Button>
          </div>
        )}
        {isEmpty && (
          <div className="flex min-h-full flex-col items-center justify-center px-2 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary">
              <Sparkles className="h-6 w-6" />
            </span>
            <h2 className="mt-4 font-display text-xl font-bold">What can I help you grow?</h2>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Tell me what changed, or share a photo for a closer look. I’ll suggest likely causes and what to try next.
            </p>
            {balance?.suggestions !== false && <div className="mt-5 flex w-full max-w-md flex-col gap-2">
              {STARTERS.slice(0, 4).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => void send(s)}
                  className="rounded-xl border border-border bg-card px-4 py-2.5 text-left text-sm text-foreground/90 transition-colors hover:border-primary/40 hover:bg-primary/5"
                >
                  {s}
                </button>
              ))}
            </div>}
            <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Camera className="h-3.5 w-3.5" /> Tap the photo button to share up to {MAX_PHOTOS} photos
            </p>
          </div>
        )}

        {messages.map((m) => (
          <div key={m.id} className={cn('flex', m.role === 'user' ? 'justify-end' : 'justify-start')}>
            {m.role === 'user' ? (
              <div className="max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm text-primary-foreground shadow-sm">
                {m.image_paths.length > 0 && (
                  <p className="mb-1 flex items-center gap-1 text-xs opacity-90">
                    <Camera className="h-3 w-3" /> {m.image_paths.length} photo{m.image_paths.length === 1 ? '' : 's'}
                  </p>
                )}
                {m.content}
              </div>
            ) : (
              <div className="w-full max-w-[92%]">
                {m.kind === 'diagnosis' && m.diagnosis ? (
                  <>
                    <DiagnosisCard diagnosis={m.diagnosis} />
                    {!m.diagnosis.needs_photo && m.id === latestReportId && (
                      <Link to="/challenge/plant-check-in" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4">
                        <Sprout className="h-4 w-4" aria-hidden="true" /> Start a plant check-in
                      </Link>
                    )}
                    {hasGnatDiagnosis(m.diagnosis) && <EmbeddedUpsellCard className="mt-3" />}
                  </>
                ) : (
                  <div className="rounded-2xl rounded-bl-md border border-border bg-card px-4 py-3 text-sm leading-relaxed text-foreground/90 shadow-sm">
                    {m.content.split(/\n{2,}/).map((para, i) => (
                      <p key={i} className={i > 0 ? 'mt-2' : ''}>{para}</p>
                    ))}
                  </div>
                )}
                {m.citations.length > 0 && (
                  <p className="mt-1.5 flex flex-wrap items-center gap-1.5 px-1 text-[11px] text-muted-foreground">
                    <Leaf className="h-3 w-3" /> Grounded in:
                    {m.citations.map((c) =>
                      c.url ? (
                        <a key={c.source_id} href={c.url} target="_blank" rel="noreferrer" className="underline decoration-dotted hover:text-foreground">
                          {c.title || 'community knowledge'}
                        </a>
                      ) : (
                        <span key={c.source_id}>{c.title || 'community knowledge'}</span>
                      ),
                    )}
                  </p>
                )}
              </div>
            )}
          </div>
        ))}

        {sending && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-border bg-card px-4 py-3 text-sm text-muted-foreground shadow-sm">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              {photos.length > 0 || messages[messages.length - 1]?.image_paths.length
                ? 'Looking closely at your photo(s)…'
                : 'Thinking it through…'}
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-foreground">
            <p className="font-semibold">{limitReached ? (balance ? 'No diagnosis tokens left' : 'Free diagnosis used') : 'Something went wrong'}</p>
            <p className="mt-0.5 text-muted-foreground">{error}</p>
            {!limitReached && (
              <Button variant="outline" size="sm" className="mt-2 gap-1.5" disabled={sending} onClick={() => void send()}>
                <RefreshCw className="h-3.5 w-3.5" /> Try again
              </Button>
            )}
          </div>
        )}

        {limitReached && tokenPreview && <Link className="flex min-h-11 items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground" to="/members/membership">Compare membership plans</Link>}
        {limitReached && <Button asChild variant="outline"><Link to="/members/community/answers">Browse free plant answers</Link></Button>}

        {diagnostics && measurement && <p className="rounded-xl bg-card p-3 text-xs" role="status">{measurement}</p>}

      {/* Photo-request nudge */}
      {requestedPhoto && (
        <div className="mb-2 flex items-start gap-2 rounded-xl border border-primary/30 bg-primary/5 px-3 py-2 text-xs text-foreground">
          <Camera className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
          <p>
            <span className="font-semibold">To narrow it down, share: </span>
            {requestedPhoto}
          </p>
        </div>
      )}

      </div>
      {/* Composer */}
      <div className="shrink-0 border-t border-border pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom,0px))]">
        {photos.length > 0 && (
          <div className="mb-2 flex gap-2 overflow-x-auto pb-1">
            {photos.map((p, i) => (
              <div key={i} className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-border">
                <img src={p.dataUrl} alt={p.name || `photo ${i + 1}`} className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => removePhoto(i)} disabled={sending}
                  aria-label={`Remove photo ${i + 1}`}
                  className="absolute right-0.5 top-0.5 rounded-full bg-background/90 p-0.5 text-muted-foreground shadow hover:text-destructive"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            void send()
          }}
          className="flex items-end gap-2"
        >
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            multiple
            className="hidden"
            onChange={(e) => {
              void pickPhotos(e.target.files)
              e.target.value = ''
            }}
          />
          <Button
            type="button"
            variant="outline"
            size="icon"
            ref={photoButton}
            onClick={() => fileRef.current?.click()}
            disabled={sending || photos.length >= MAX_PHOTOS}
            aria-label="Add a photo"
            title="Share a photo for a real diagnosis"
            className={cn('h-11 shrink-0', photoStart && !photos.length ? 'w-auto gap-1.5 px-2.5 sm:px-4' : 'w-11')}
          >
            <ImagePlus className="h-5 w-5" />
            {photoStart && !photos.length && <span>Add photo</span>}
          </Button>
          <div className="relative min-w-0 flex-1">
            <textarea
              value={input}
              onChange={e => { clearSendError(); setInput(e.target.value) }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  void send()
                }
              }}
              placeholder={photoStart && !photos.length ? 'Ask…' : isDiagnosticThread ? 'Follow up…' : 'Ask a question…'}
              rows={1}
              disabled={sending}
              aria-label="Plant question" className="block max-h-32 min-h-[44px] w-full resize-none rounded-xl border border-input bg-background px-3.5 py-2.5 text-base text-foreground placeholder:whitespace-nowrap placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring md:text-sm"
            />
          </div>
          <Button
            type="submit"
            size="icon"
            disabled={sending || loadingCase || !!caseError || limitReached || (!input.trim() && !photos.length)}
            aria-label="Send"
            className="h-11 w-11 shrink-0"
          >
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </Button>
        </form>

      </div>
    </div>
  )
}