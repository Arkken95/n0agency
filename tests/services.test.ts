import { describe, it, expect } from 'vitest';
import { roadmapEngine } from '@/lib/services/roadmapEngine';
import { promptRenderer } from '@/lib/services/promptRenderer';
import { aiOutputMapper } from '@/lib/services/aiOutputMapper';
import { subscriptionGateService } from '@/lib/services/subscriptionGateService';
import { reviewResponseService } from '@/lib/services/reviewResponseService';

describe('services', () => {
  it('roadmapEngine prioritizes local business google module', () => {
    expect(roadmapEngine({ business_model: 'local_physical_business' }).some(m => m.key === 'google_business')).toBe(true);
  });
  it('promptRenderer renders vars', () => expect(promptRenderer('Hi {{name}}',{name:'Ana'})).toBe('Hi Ana'));
  it('aiOutputMapper parses valid schema', () => expect(aiOutputMapper({module_key:'m',business_summary:'b',strategic_notes:[],mission_outputs:[],warnings:[],next_recommended_action:'n'}).module_key).toBe('m'));
  it('subscription gate works', () => expect(subscriptionGateService('free','premium')).toBe(false));
  it('review response generates text', () => expect(reviewResponseService({tone:'professional',maxChars:200},'Très bien').length).toBeGreaterThan(0));
});
