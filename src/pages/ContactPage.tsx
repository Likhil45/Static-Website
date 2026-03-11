import { LeadCaptureForm } from '@/components/form/LeadCaptureForm'
import { ThankYou } from '@/components/form/ThankYou'
import { useLeadStore } from '@/store/leadStore'

export function ContactPage() {
  const status = useLeadStore((s) => s.status)

  return (
    <div className="py-16 md:py-24 bg-gray-50 min-h-[60vh]">
      <div className="container mx-auto px-4 max-w-2xl">
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-2">Get your free quote</h1>
        <p className="text-gray-600 text-center mb-10">
          Fill out the form below and we’ll get back to you within 24 hours.
        </p>
        {status === 'submitted' ? <ThankYou /> : <LeadCaptureForm />}
      </div>
    </div>
  )
}
