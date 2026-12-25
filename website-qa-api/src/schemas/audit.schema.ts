import { z } from 'zod';

export const AuditCheckEnum = z.enum([
  'links',
  'responsive',
  'seo',
  'accessibility',
  'forms',
  'console',
  'performance'
]);

export const ViewportEnum = z.enum(['desktop', 'mobile']);

export const AuditRequestSchema = z
  .object({
    url: z.string().min(8).max(2048),
    permissionConfirmed: z.literal(true),
    scope: z.enum(['quick', 'standard']),
    checks: z.array(AuditCheckEnum).min(1).max(7),
    viewports: z.array(ViewportEnum).min(1).max(2),
    includeScreenshots: z.literal(false).optional().default(false),
    turnstileToken: z.string().min(10).max(4096).optional()
  })
  .strict();

export type AuditRequest = z.infer<typeof AuditRequestSchema>;
