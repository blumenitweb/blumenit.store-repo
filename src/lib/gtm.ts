
// lib/gtm.ts
export const generateEventId = (): string => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
};

export const pushToDataLayer = (payload: Record<string, any>) => {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  
  // 1. Clear previous ecommerce state (prevents stale items from bleeding over)
  window.dataLayer.push({ ecommerce: null });
  
  // 2. Push fresh event data
  window.dataLayer.push(payload);
};