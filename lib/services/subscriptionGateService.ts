export function subscriptionGateService(plan:'free'|'premium', required:'free'|'premium') {
  return required === 'free' || plan === 'premium';
}
