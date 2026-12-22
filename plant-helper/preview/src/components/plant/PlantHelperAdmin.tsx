import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { getAuthToken } from '@/lib/auth'
import { earlyAccessHost } from '@/lib/clubRelease'
import { defaults, monthlyTiers, validSettings, type HelperSettings } from '@/lib/plantTokens'

async function settings(draft?:HelperSettings) {
  const token=getAuthToken()
  if (!token || !earlyAccessHost(location.hostname)) throw Error()
  const response=await fetch('/api/admin/plant-helper',{
    method:draft?'PUT':'GET', cache:'no-store',
    headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
    body:draft?JSON.stringify(draft):undefined,
  })
  if (!response.ok) throw Error()
  const value:unknown=await response.json()
  if (!validSettings(value) || (draft && value.revision<=draft.revision)) throw Error()
  return value
}

export function PlantHelperAdmin() {
  const [draft,set]=useState(defaults)
  const [linked,connect]=useState(false)
  const [busy,wait]=useState(true)
  const [note,message]=useState('Checking preview access…')
  const [load,reload]=useState(0)
  useEffect(()=>{
    let active=true
    wait(true)
    settings().then(next=>{
      if(active){ set(next);connect(true);message('Connected to preview settings.') }
    }).catch(()=>{
      if(active){ connect(false);message('Preview draft only. Server settings are unavailable. Changes here cannot unlock a scan or affect members.') }
    }).finally(()=>{ if(active) wait(false) })
    return ()=>{active=false}
  },[load])
  async function save(){
    if (busy || !linked || !validSettings(draft)) return
    wait(true)
    try {
      const next=await settings(draft)
      set(next)
      message('Saved to preview. Reopen Plant Helper to see the changes.')
    } catch {
      connect(false)
      message('Save could not be verified. Reload settings before trying again.')
    } finally { wait(false) }
  }
  return <section className="max-w-2xl space-y-4 rounded-2xl border bg-card p-4 sm:p-6">
    <h2 className="font-display text-2xl font-bold">Plant Helper</h2>
    <p className="rounded-xl bg-muted p-3 text-sm" role="status">{note}</p>
    <fieldset className="space-y-3" disabled={busy}>
      <legend className="font-bold">My admin access</legend>
      <label className="flex min-h-11 items-center gap-3"><input type="checkbox" className="size-5" checked={draft.admin_unlimited} onChange={e=>set({...draft,admin_unlimited:e.target.checked})}/>Unlimited diagnoses for my admin account</label>
      <p className="text-sm text-muted-foreground">Requires verified admin access on every request. AI usage can still cost the Club money.</p>
      <h3 className="border-t pt-4 font-bold">Member experience</h3>
      <label className="flex min-h-11 items-center gap-3"><input type="checkbox" className="size-5" checked={draft.introductory} onChange={e=>set({...draft,introductory:e.target.checked})}/>Offer one introductory diagnosis per member</label>
      <label className="flex min-h-11 items-center gap-3"><input type="checkbox" className="size-5" checked={draft.suggestions} onChange={e=>set({...draft,suggestions:e.target.checked})}/>Show suggested questions</label>
      <h3 className="font-bold">Monthly diagnosis tokens</h3>
      {monthlyTiers.map(tier=><label key={tier} className="flex items-center justify-between">{tier}
        <input type="number" className="h-11 w-24 rounded-lg border bg-background px-3" min={0} max={100} step={1}
          value={Number.isFinite(draft.monthly[tier])?draft.monthly[tier]:''} onChange={e=>set({...draft,monthly:{...draft.monthly,[tier]:e.target.valueAsNumber}})}/>
      </label>)}
      <p className="text-sm text-muted-foreground">Bronze has no monthly refill. Diamond is unlimited. Changing plans does not reset past usage.</p>
      {!validSettings(draft) && <p role="alert">Use whole numbers from 0 to 100, in increasing tier order.</p>}
    </fieldset>
    <div className="flex flex-wrap gap-2">
      <Button disabled={!linked || busy || !validSettings(draft)} onClick={save}>Save preview settings</Button>
      <Button variant="outline" disabled={busy} onClick={()=>reload(n=>n+1)}>Reload settings</Button>
    </div>
    <Link className="inline-flex min-h-11 items-center font-semibold text-primary underline" to="/plant-helper?start=photo&usage=1">Open Plant Helper with usage details</Link>
  </section>
}
