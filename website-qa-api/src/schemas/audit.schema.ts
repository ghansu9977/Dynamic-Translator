import { z } from 'zod';

export const AuditCheckEnum = z.enum([
  'links',
  'functional',
  'responsive',
  'ui',
  'seo',
  'accessibility',
  'forms',
  'console',
  'network',
  'media',
  'content',
  'security',
  'performance'
]);

export const ViewportEnum = z.enum([
  'mobile-320',
  'mobile-390',
  'tablet-768',
  'tablet-1024',
  'desktop-1366',
  'desktop-1920',
  // Backward-compatible aliases
  'mobile',
  'desktop'
]);

export const AuditRequestSchema = z
  .object({
    url: z.string().min(8).max(2048),
    permissionConfirmed: z.literal(true),
    scope: z.enum(['quick', 'standard', 'deep']),
    checks: z.array(AuditCheckEnum).min(1).max(13),
    viewports: z.array(ViewportEnum).min(1).max(6),
    includeScreenshots: z.literal(false).optional().default(false),
    turnstileToken: z.string().min(10).max(4096).optional()
  })
  .strict();

export type AuditRequest = z.infer<typeof AuditRequestSchema>;
