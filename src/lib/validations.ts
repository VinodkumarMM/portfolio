import { z } from 'zod';

export const INQUIRY_TYPES = [
  'Software Development',
  'SaaS Product Development',
  'Mobile Application',
  'Custom Enterprise Software',
  'AI & Automation',
  'Training & Internship',
  'Digital Marketing',
  'Collaboration',
  'Other',
] as const;

export const BUDGET_RANGES = [
  'Prefer to discuss',
  'Starter / MVP Scope',
  'Growth Product Build',
  'Enterprise System',
  'Training / Academic Partnership',
] as const;

export const contactFormSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name (at least 2 characters).').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  phone: z
    .string()
    .trim()
    .max(30, 'Phone number is too long.')
    .optional()
    .or(z.literal('')),
  company: z.string().trim().max(140).optional().or(z.literal('')),
  inquiryType: z.enum(INQUIRY_TYPES),
  budget: z.string().trim().max(80).optional().or(z.literal('')),
  message: z
    .string()
    .trim()
    .min(12, 'Please share a brief overview of your project or inquiry (at least 12 characters).')
    .max(3000),
  // Honeypot anti-spam field (must stay empty)
  websiteTrap: z.string().max(0).optional().or(z.literal('')),
  // Simple timing anti-spam check
  formStartedAt: z.number().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
