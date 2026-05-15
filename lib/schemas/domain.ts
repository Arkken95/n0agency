import { z } from 'zod';

export const businessProfileSchema = z.object({
  business_name: z.string().min(2),
  website_url: z.string().url().optional(),
  business_model: z.enum(['local_physical_business','service_area_business','hybrid_business','ecommerce','saas','digital_only_service','national_service','international_service']),
  service_delivery_mode: z.string().min(2),
  market_scope: z.string().min(2),
  priority_goals: z.array(z.string()).min(1)
});

export const aiModuleOutputSchema = z.object({
  module_key: z.string(),
  business_summary: z.string(),
  strategic_notes: z.array(z.string()),
  mission_outputs: z.array(z.object({ mission_key: z.string(), content_blocks: z.array(z.object({label:z.string(), type:z.string(), value:z.string()})), instructions: z.array(z.string()), checklist: z.array(z.string()), validation_hint: z.string() })),
  warnings: z.array(z.string()),
  next_recommended_action: z.string()
});
