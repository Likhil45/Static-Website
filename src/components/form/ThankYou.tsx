import { useLeadStore } from '@/store/leadStore'

export function ThankYou() {
  const reset = useLeadStore((s) => s.reset)

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 text-center">
      <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-gray-900">Thank you!</h2>
      <p className="mt-2 text-gray-600">
        We’ve received your request and will get back to you within 24 hours.
      </p>
      <button type="button" onClick={reset} className="mt-6 btn-secondary">
        Submit another request
      </button>
    </div>
  )
}
