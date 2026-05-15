export type RoadmapTier = 'priority'|'recommended'|'complementary'|'later';
export function roadmapEngine(profile:{business_model:string; website_url?:string}) {
  const modules = [{key:'onboarding', tier:'priority' as RoadmapTier}];
  if (['local_physical_business','service_area_business'].includes(profile.business_model)) modules.push({key:'google_business', tier:'priority'});
  else if (profile.business_model === 'hybrid_business') modules.push({key:'google_business', tier:'recommended'});
  modules.push({key:'reputation', tier:'priority'});
  modules.push({key:'site_conversion', tier: profile.website_url ? 'recommended' : 'priority'});
  modules.push({key:'seo', tier:'recommended'});
  modules.push({key:'google_ads', tier:'complementary'});
  return modules;
}
