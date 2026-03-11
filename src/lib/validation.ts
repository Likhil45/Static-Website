import { z } from 'zod'

export const leadFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  message: z.string().max(500).optional(),
  source: z.string().optional(),
})

export type LeadFormData = z.infer<typeof leadFormSchema>
