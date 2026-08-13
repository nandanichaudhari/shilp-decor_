/**
 * Privacy-friendly conversion event tracker for Shilp Decor
 * Tracks high-value user conversion intents (WhatsApp clicks, Directions, Phone calls)
 */

export type ConversionEventType = 
  | 'whatsapp_enquiry'
  | 'product_enquiry'
  | 'call_showroom'
  | 'get_directions'
  | 'view_product_detail'
  | 'filter_category';

export const trackConversionEvent = (
  eventName: ConversionEventType,
  details?: Record<string, string | number>
) => {
  // Safe console log for audit in production / preview
  if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
    console.log(`[Shilp Analytics] Event: ${eventName}`, details || {});
  }

  // Trigger Google Analytics / GTM dataLayer if present on window
  if (typeof window !== 'undefined' && (window as unknown as { dataLayer?: unknown[] }).dataLayer) {
    (window as unknown as { dataLayer: unknown[] }).dataLayer.push({
      event: eventName,
      ...details,
      timestamp: new Date().toISOString(),
    });
  }
};
