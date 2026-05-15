export function reviewResponseService(config:{tone:string; maxChars:number}, review:string) {
  const base = `Merci pour votre retour. ${review.slice(0,80)}.`;
  return `${base} Nous restons à votre disposition.`.slice(0, config.maxChars);
}
