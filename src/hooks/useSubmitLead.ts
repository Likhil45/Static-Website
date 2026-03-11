import { useCallback } from 'react'
import { useLeadStore } from '@/store/leadStore'
import { submitLead } from '@/services/leads'
import type { LeadFormData } from '@/lib/validation'

export function useSubmitLead() {
  const { setSubmitting, setSubmitted, setError } = useLeadStore()

  const submit = useCallback(
    async (data: LeadFormData) => {
      setSubmitting()
      const result = await submitLead(data)
      if (result.ok) {
        setSubmitted()
      } else {
        setError(result.message ?? 'Submission failed')
      }
    },
    [setSubmitting, setSubmitted, setError]
  )

  return { submit }
}
