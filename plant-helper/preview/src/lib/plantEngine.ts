// Client helpers for the member-facing Plant Answer Engine.
// Talks to the custom endpoints backed by real vision AI + conversation memory.
import { getAuthToken } from '@/lib/auth'

export interface PlantCaseSummary {
  id: string
  title: string
  status: string
  last_confidence: string
  last_plant_type: string
  last_message_at: string
}

export interface DifferentialItem {
  cause: string
  for: string
  against: string
}

export interface PlantDiagnosis {
  observations: string[]
  plant_type: string
  differential: DifferentialItem[]
  most_likely: string
  confidence: 'high' | 'medium' | 'low' | string
  action: string[]
  confirm: string
  followup: string
  safety_note: string
  needs_photo: boolean
  photo_request: string
  summary: string
  verification_notes?: string
  verification_accurate?: boolean
}

export interface PlantCitation {
  source_id: string
  title: string
  kind: string
  url?: string
}

export interface PlantMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  kind: string
  diagnosis?: PlantDiagnosis | null
  citations: PlantCitation[]
  image_paths: string[]
  created_at: string
}

export interface AskResponse {
  case_id: string
  kind: 'diagnosis' | 'chat' | string
  answer: string
  diagnosis?: PlantDiagnosis | null
  citations: PlantCitation[]
  images_analyzed: number
  error?: string
}

function headers(json = true): Record<string, string> {
  const token = getAuthToken()
  const h: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {}
  if (json) h['Content-Type'] = 'application/json'
  return h
}

async function asError(res: Response, fallback: string): Promise<never> {
  const data = await res.json().catch(() => ({} as Record<string, unknown>))
  const msg = (typeof data?.error === 'string' && data.error) || `${fallback} (HTTP ${res.status}).`
  const err = new Error(msg) as Error & {
    status?: number
    code?: string
    upgrade?: { toolkit?: string; passes?: string }
  }
  err.status = res.status
  if (typeof data?.code === 'string') err.code = data.code
  if (data?.upgrade && typeof data.upgrade === 'object') {
    err.upgrade = data.upgrade as { toolkit?: string; passes?: string }
  }
  throw err
}

export async function listPlantCases(onTokens?: (data:unknown)=>void): Promise<PlantCaseSummary[]> {
  const res = await fetch('/api/plant/cases', { headers: headers(false), cache:'no-store' })
  if (!res.ok) await asError(res, "Couldn't load your plant cases")
  const data = (await res.json()) as { cases?: PlantCaseSummary[]; tokens?: unknown }
  onTokens?.(data.tokens)
  return data.cases || []
}

export async function getPlantCaseMessages(caseId: string): Promise<PlantMessage[]> {
  const res = await fetch(`/api/plant/cases/messages?case_id=${encodeURIComponent(caseId)}`, {
    headers: headers(false),
  })
  if (!res.ok) await asError(res, "Couldn't load this conversation")
  const data = (await res.json()) as { messages?: PlantMessage[] }
  return data.messages || []
}

export async function askPlant(question: string, images: string[], caseId?: string, requestId?: string): Promise<AskResponse> {
  const res = await fetch('/api/plant/ask', {
    method: 'POST',
    headers: headers(true),
    body: JSON.stringify({ question, images, case_id: caseId, request_id: requestId }),
  })
  if (!res.ok) await asError(res, "The plant helper couldn't answer just now")
  const reply = (await res.json()) as AskResponse
  return reply
}

/** Read a File to a data URL. */
export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = () => reject(new Error('Could not read an image.'))
    reader.readAsDataURL(file)
  })
}