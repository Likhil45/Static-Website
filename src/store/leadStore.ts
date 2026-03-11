import { create } from 'zustand'

export type LeadStatus = 'idle' | 'submitting' | 'submitted' | 'error'

interface LeadState {
  status: LeadStatus
  error: string | null
  setSubmitting: () => void
  setSubmitted: () => void
  setError: (message: string) => void
  reset: () => void
}

export const useLeadStore = create<LeadState>((set) => ({
  status: 'idle',
  error: null,
  setSubmitting: () => set({ status: 'submitting', error: null }),
  setSubmitted: () => set({ status: 'submitted', error: null }),
  setError: (message) => set({ status: 'error', error: message }),
  reset: () => set({ status: 'idle', error: null }),
}))
