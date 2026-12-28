import { PointsStore } from '@/components/PointsStore'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Bookmark, Check, ExternalLink, Search, Sprout } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { useWhopAccess } from '@/hooks/useWhopAccess'
import { GuidePilotCheckout } from '@/components/GuidePilotCheckout'
import { overskill, useAuth } from '@/lib/auth'
import { usePublicGuides } from '@/hooks/usePublicGuides'
import { memberCatalog, type Guide } from '@/lib/publicGuides'
import legacyCatalog from '@/lib/plant-care-catalog.json'
import { freeBromeliad, listedGuide } from '@/lib/guideLinks'

type Product = Guide
type SavedProduct = { id: string; product_id: string }

export function PlantCareLibrary() {
  const { user } = useAuth()
  return user?.id ? <MemberLibrary key={String(user.id)} memberId={String(user.id)} email={user.email} /> : null
}

function MemberLibrary({ memberId, email }: { memberId: string; email?: string }) {
  const [params, setParams] = useSearchParams()
  const guideId = params.get('guide') || ''
  const isGuide = /^prod_[a-zA-Z0-9]+$/.test(guideId)
  const paymentStatus = params.get('status')
  const returningFromCheckout = isGuide && (paymentStatus === 'succeeded' || (!paymentStatus && params.get('checkout') === 'return'))
  const [query, setQuery] = useState('')
  const [mine, setMine] = useState(returningFromCheckout || params.get('view') === 'mine')
  const shelf = usePublicGuides()


  useEffect(() => {

    setMine(returningFromCheckout || params.get('view') === 'mine')
    setSaveMessage('')
    setCheckedProduct('')
  }, [guideId, params, returningFromCheckout])
  const [savedIds, setSavedIds] = useState<Set<string> | null>(null)
  const [loadFailed, setLoadFailed] = useState(false)
  const [loadAttempt, setLoadAttempt] = useState(0)
  const [saving, setSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')
  const saveInFlight = useRef(false)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const [checkedProduct, setCheckedProduct] = useState('')
  const pendingKey = `s3:guide-checkout-pending:${memberId}:${guideId}`
  const [payFor, setPayFor] = useState('')
  const [checkoutStep, setCheckoutStep] = useState<'guide' | 'pay' | 'verify'>(() => {
    if (!isGuide) return 'guide'
    if (returningFromCheckout) return 'verify'
    try { if (sessionStorage.getItem(pendingKey)) return 'verify' } catch { /* In-memory state still works. */ }
    return 'guide'
  })
  useEffect(() => {
    let pending = false
    try { pending = !!sessionStorage.getItem(pendingKey) } catch { /* Storage is optional. */ }
    setCheckoutStep(isGuide && (pending || returningFromCheckout) ? 'verify' : 'guide')
  }, [pendingKey, isGuide, returningFromCheckout])
  const { hasProduct, loading: checkingPurchases, synced, error: purchaseError, reload: loadPurchases } = useWhopAccess()
  // Preserve older saves and purchases in My Library. A saved link alone
  // never grants access or reopens checkout for a delisted guide.
  const catalog = memberCatalog(shelf.guides, legacyCatalog.filter(p => hasProduct(p.id) || savedIds?.has(p.id)))
  const selection = catalog.find(product => product.id === guideId)
  const alreadyOwned = hasProduct(guideId)

  useEffect(() => {
    if (checkoutStep !== 'verify' || alreadyOwned) return
    const timers = [0, 3000, 8000].map(delay => window.setTimeout(() => { void loadPurchases() }, delay))
    return () => timers.forEach(timer => window.clearTimeout(timer))
  }, [checkoutStep, alreadyOwned, loadPurchases])

  useEffect(() => {
    if (!alreadyOwned) return
    try { sessionStorage.removeItem(pendingKey) } catch { /* No storage access. */ }
    setCheckoutStep('guide')
  }, [alreadyOwned, pendingKey])

  const checkoutReturnUrl = window.location.origin + '/members/courses?' + new URLSearchParams({
    guide: guideId,
    checkout: 'return',
  }).toString()

  const returnFromCheckout = useCallback((paymentId: string) => {
    try { sessionStorage.setItem(pendingKey, '1') } catch { /* In-memory state still works. */ }
    setCheckoutStep('verify')
    // Whop may leave the buyer on its claim screen. Navigate the S3 tab as soon
    // as Elements reports payment. The server ledger still controls ownership.
    const destination = new URL(checkoutReturnUrl)
    destination.searchParams.set('status', 'succeeded')
    destination.searchParams.set('payment', paymentId)
    window.location.replace(destination.toString())
  }, [checkoutReturnUrl, pendingKey])

  useEffect(() => {
    let active = true
    overskill.entities.plant_library_save.list('-created_at', 100)
      .then((rows: SavedProduct[]) => {
        if (active) setSavedIds(new Set(rows.map(row => row.product_id)))
      })
      .catch(() => { if (active) setLoadFailed(true) })
    return () => { active = false }
  }, [loadAttempt])



  function retrySaves() {
    setLoadFailed(false)
    setLoadAttempt(attempt => attempt + 1)
  }

  async function toggleSaved(product: Product) {
    if (!savedIds || saveInFlight.current) return
    const remove = savedIds.has(product.id)
    saveInFlight.current = true
    setSaving(true)
    setSaveMessage('')
    try {
      const matches = await overskill.entities.plant_library_save.filter({ product_id: product.id }) as SavedProduct[]
      if (remove) {
        await Promise.all(matches.map(row => overskill.entities.plant_library_save.delete(row.id)))
      } else if (matches.length === 0) {
        await overskill.entities.plant_library_save.create({ product_id: product.id })
      }
      setSavedIds(previous => {
        const next = new Set(previous)
        if (remove) next.delete(product.id)
        else next.add(product.id)
        return next
      })
      setSaveMessage(remove ? 'Removed from your library.' : 'Saved to your library.')
    } catch {
      setSaveMessage('Your library couldn’t be updated. Try again.')
    } finally {
      saveInFlight.current = false
      setSaving(false)
    }
  }

  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const listed = new Set(shelf.guides.map(product => product.id))
  const visible = catalog.filter(product => {
    if (!mine && !listed.has(product.id)) return false
    const text = (product.title + ' ' + product.subtitle).toLowerCase()
    return (!mine || savedIds?.has(product.id) || hasProduct(product.id)) && terms.every(term => text.includes(term))
  })
  const selectionSaved = Boolean(selection && savedIds?.has(selection.id))
  const selectionListed = Boolean(selection && listed.has(selection.id))
  const selectionOwned = Boolean(selection && hasProduct(selection.id))
  const eligibleGuide = selection?.id === guideId && listedGuide(guideId)
  const accessConfirmed = selectionListed && synced && !purchaseError && !checkingPurchases
  const showPayment = eligibleGuide && accessConfirmed && !selectionOwned && payFor === guideId && checkoutStep === 'pay' && !!email
  const verifying = eligibleGuide && !selectionOwned && checkoutStep === 'verify'
  return (
    <div className="space-y-3">
      {shelf.failed && !guideId && <p role="status" className="text-sm">
        The guide catalog couldn’t load. <button className="underline" onClick={shelf.reload}>Retry</button>
      </p>}
      {guideId && !selection && (
        <p role="status" className="rounded-lg border p-3 text-sm">
          {shelf.loading || checkingPurchases || (!savedIds && !loadFailed) ? 'Finding your guide…' : shelf.failed ? 'We couldn’t load this guide.' : 'This guide is unavailable. You can still browse the library.'}
          {shelf.failed && <button className="ml-2 underline" onClick={shelf.reload}>Retry</button>}
        </p>
      )}
      <div role="group" aria-label="Plant Care Library views" className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant={mine ? 'outline' : 'default'} aria-pressed={!mine} onClick={() => setMine(false)}>Browse</Button>
        <Button type="button" size="sm" variant={mine ? 'default' : 'outline'} aria-pressed={mine} onClick={() => setMine(true)}>My Library</Button>
      </div>
      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <Input
          type="search"
          value={query}
          onChange={event => setQuery(event.target.value)}
          aria-label="Search Plant Care Library"
          placeholder="Search plants, topics, and guides"
          className="pl-9"
        />
      </div>

      {loadFailed && (
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <p role="status">Saved items couldn’t load.</p>
          <Button type="button" size="sm" variant="outline" onClick={retrySaves}>Try again</Button>
        </div>
      )}
      {mine && !loadFailed && (!savedIds || checkingPurchases) && <p role="status" className="text-sm text-muted-foreground">Checking your library…</p>}
      {mine && purchaseError && (
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <p role="status">Whop purchases couldn’t be checked.</p>
          <Button type="button" size="sm" variant="outline" onClick={() => void loadPurchases()}>Try again</Button>
        </div>
      )}
      {mine && !shelf.loading && !shelf.failed && savedIds && !checkingPurchases && !purchaseError && visible.length === 0 && terms.length === 0 && (
        <p className="text-sm text-muted-foreground">Saved items and verified purchases will appear here.</p>
      )}
      {terms.length > 0 && (
        <p role="status" className="text-sm text-muted-foreground">
          {visible.length === 0 ? 'No products match your search.' : visible.length + (visible.length === 1 ? ' product found' : ' products found')}
        </p>
      )}

      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map(product => (
          <li key={product.id} className="min-w-0">
            <button
              type="button"
              onClick={event => {
                trigger.current = event.currentTarget
                setSaveMessage('')
                setParams({ guide: product.id, ...(mine ? {view:'mine'} : {}) })
              }}
              className="garden-tile group flex h-full w-full flex-col overflow-hidden rounded-xl border bg-card text-left transition-colors hover:border-primary/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <ProductCover product={product} />
              <div className="flex w-full flex-1 flex-col gap-1 p-3.5">
                <p className="break-words font-display text-lg font-semibold leading-snug">{product.title}</p>
                {product.subtitle && <p className="line-clamp-2 text-sm text-muted-foreground">{product.subtitle}</p>}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2 text-sm">
                  <span className="font-semibold text-primary group-hover:underline">{hasProduct(product.id) ? 'Open' : 'Preview'}</span>
                  {hasProduct(product.id)
                    ? <span className="inline-flex items-center gap-1 text-primary"><Check className="h-4 w-4" aria-hidden="true" /> Owned</span>
                    : savedIds?.has(product.id) && <span className="inline-flex items-center gap-1 text-muted-foreground"><Bookmark className="h-4 w-4" aria-hidden="true" /> Saved</span>}
                </div>
              </div>
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={Boolean(selection)} onOpenChange={open => { if (!open && !saving) {

        if (checkoutStep === 'pay') setCheckoutStep('guide')
        if (params.has('guide')) {
          const next = new URLSearchParams(params)
          next.delete('guide')
          if (isGuide) {
            next.delete('checkout')
            next.delete('status')
            next.delete('payment')
          }
          if (mine) next.set('view', 'mine')
          else next.delete('view')
          setParams(next, { replace: true })
        }
      } }}>
        {selection && (
          <DialogContent
            className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto"
            onInteractOutside={event => { if (showPayment) event.preventDefault() }}
            onCloseAutoFocus={event => {
              event.preventDefault()
              trigger.current?.focus()
            }}
          >
            <DialogTitle className="pr-8 font-display text-xl">{selection.title}</DialogTitle>
            <DialogDescription>{showPayment ? 'Live checkout processed by Whop. You can apply a promo code before confirming.' : selection.subtitle || 'Explore this resource from our Whop catalog.'}</DialogDescription>
            {showPayment && email ? (
              <GuidePilotCheckout key={selection.id} productId={selection.id} email={email} returnUrl={checkoutReturnUrl} onComplete={returnFromCheckout} />
            ) : <>
              <div className="overflow-hidden rounded-lg"><ProductCover product={selection} /></div>
              {!selectionOwned && accessConfirmed && !verifying && <PointsStore view="guide" product={selection.id} onDelivered={()=>{void loadPurchases()}}/>}
              {!selectionOwned && accessConfirmed && !eligibleGuide && <p className="text-sm text-muted-foreground">
                Use your HousePlant Club email at checkout so we can match your purchase.
              </p>}
              {verifying && <p role="status" className="text-sm text-muted-foreground">
                We’re waiting for Whop to confirm access to your guide. You can check again below.
              </p>}
              {!selectionOwned && !verifying && purchaseError && <p role="status" className="text-sm text-muted-foreground">
                We couldn’t verify your existing purchases. Check again before paying.
              </p>}
              <div className="flex flex-wrap gap-2">
                {selectionOwned && !mine && <Button type="button" onClick={() => {
                  setMine(true)
                  setQuery('')
                  setParams({ view: 'mine', guide: selection.id }, { replace: true })
                }}>View in My Library</Button>}
                {!selectionOwned && <Button type="button" variant="outline" disabled={!savedIds || saving} onClick={() => void toggleSaved(selection)}>
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                  {saving ? 'Saving…' : selectionSaved ? 'Remove from My Library' : 'Save to My Library'}
                </Button>}
                {selectionOwned && !mine ? null : !selectionOwned && !selectionListed ? (
                  <p role="status" className="text-sm text-muted-foreground">{shelf.loading ? 'Checking availability…' : 'This saved guide is currently unavailable.'}</p>
                ) : eligibleGuide && !selectionOwned ? (
                  !verifying && <Button type="button" disabled={!email || !accessConfirmed}
                    onClick={() => {setPayFor(guideId); setCheckoutStep('pay')}}>{selection.id === freeBromeliad ? 'Get free guide' : 'Review guide offer'}</Button>
                ) : !selectionOwned || !selection.url ? (
                  <p className="text-sm text-muted-foreground">This guide is currently unavailable.</p>
                ) : (
                  <Button asChild>
                    <a href={selection.url} target="_blank" rel="noopener noreferrer">
                      Open on Whop <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </Button>
                )}
              </div>
              {!selectionOwned && !checkingPurchases && (verifying || purchaseError || !synced || checkedProduct === selection.id) && (
                <Button type="button" variant="link" className="h-auto min-h-10 justify-start px-0" disabled={checkingPurchases}
                  onClick={() => {
                    setCheckedProduct(selection.id)
                    void loadPurchases()
                  }}>
                  {checkingPurchases ? 'Checking Whop…' : 'Check my purchase'}
                </Button>
              )}
              {selectionOwned && <p role="status" className="text-sm text-primary">Purchase verified. This guide is in My Library.</p>}
              {!selectionOwned && !verifying && checkedProduct === selection.id && !checkingPurchases && (
                <p role="status" className="text-sm text-muted-foreground">
                  {purchaseError ? 'Whop purchases couldn’t be checked. Try again in a moment.' : 'No purchase found yet. If you just checked out, try again in a moment.'}
                </p>
              )}
              {saveMessage && <p role="status" className="text-sm text-muted-foreground">{saveMessage}</p>}
            </>}
          </DialogContent>
        )}
      </Dialog>
    </div>
  )
}

function ProductCover({ product }: { product: Product }) {
  return (
    <div className="relative flex aspect-[2/1] w-full items-center justify-center overflow-hidden bg-primary/10">
      <Sprout className="h-8 w-8 text-primary" aria-hidden="true" />
      {product.image && (
        <img
          src={product.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
          onError={event => { event.currentTarget.style.display = 'none' }}
        />
      )}
    </div>
  )
}
