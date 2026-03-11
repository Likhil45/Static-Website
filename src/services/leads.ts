import type { LeadFormData } from '@/lib/validation'

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')

/**
 * Submit lead. In static mode (no VITE_API_BASE_URL), resolves successfully
 * so the site works without a backend; form shows thank-you state only.
 */
export async function submitLead(data: LeadFormData): Promise<{ ok: boolean; message?: string }> {
  const payload = {
    ...data,
    source: data.source ?? 'website',
    submittedAt: new Date().toISOString(),
  }

  if (!API_BASE) {
    // Static site: no backend configured; show success (e.g. use Formspree or add API later)
    return Promise.resolve({ ok: true })
  }

  const res = await fetch(`${API_BASE}/api/leads`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    return { ok: false, message: err.message ?? 'Something went wrong. Please try again.' }
  }

  return { ok: true }
}
