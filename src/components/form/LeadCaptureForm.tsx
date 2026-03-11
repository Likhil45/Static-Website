import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { leadFormSchema, type LeadFormData } from '@/lib/validation'
import { useSubmitLead } from '@/hooks/useSubmitLead'
import { useLeadStore } from '@/store/leadStore'

export function LeadCaptureForm() {
  const { submit } = useSubmitLead()
  const status = useLeadStore((s) => s.status)
  const error = useLeadStore((s) => s.error)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      message: '',
      source: 'website',
    },
  })

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Get your free quote</h2>
      <p className="text-gray-600 mb-6">Share a few details and we’ll get back within 24 hours.</p>

      <form onSubmit={handleSubmit(submit)} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Name *
          </label>
          <input
            id="name"
            type="text"
            className={`input-field ${errors.name ? 'input-error' : ''}`}
            placeholder="Your name"
            autoComplete="name"
            {...register('name')}
          />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email *
          </label>
          <input
            id="email"
            type="email"
            className={`input-field ${errors.email ? 'input-error' : ''}`}
            placeholder="you@example.com"
            autoComplete="email"
            {...register('email')}
          />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
            Phone <span className="text-gray-400">(optional)</span>
          </label>
          <input
            id="phone"
            type="tel"
            className={`input-field ${errors.phone ? 'input-error' : ''}`}
            placeholder="(555) 000-0000"
            autoComplete="tel"
            {...register('phone')}
          />
          {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            Message <span className="text-gray-400">(optional)</span>
          </label>
          <textarea
            id="message"
            rows={3}
            className={`input-field resize-none ${errors.message ? 'input-error' : ''}`}
            placeholder="Tell us about your project..."
            {...register('message')}
          />
          {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>}
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-primary w-full py-4 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === 'submitting' ? 'Sending…' : 'Send my quote'}
        </button>
      </form>
    </div>
  )
}
