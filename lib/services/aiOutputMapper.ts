import { aiModuleOutputSchema } from '@/lib/schemas/domain';
export function aiOutputMapper(raw: unknown) {
  return aiModuleOutputSchema.parse(raw);
}
