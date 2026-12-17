export const WHATSAPP_NUMBER_E164 = '917014305557';
export const WHATSAPP_NUMBER_DISPLAY = '+91 70143 05557';

export interface ProductEnquiryParams {
  productName: string;
  sku?: string;
  quantity?: number;
  color?: string;
  size?: string;
  customMessage?: string;
}

/**
 * Generates a pre-filled WhatsApp enquiry URL for requesting product pricing.
 */
export function buildWhatsAppPriceEnquiryUrl({
  productName,
  sku,
  quantity,
  color,
  size,
  customMessage,
}: ProductEnquiryParams): string {
  const details: string[] = [`Product: ${productName}`];
  if (sku) details.push(`SKU: ${sku}`);
  if (color) details.push(`Colorway: ${color}`);
  if (size) details.push(`Size: ${size}`);
  if (quantity && quantity > 0) details.push(`Est. Quantity: ${quantity} pcs`);
  if (customMessage) details.push(customMessage);

  const text = `Hello Ramam Textiles! I would like to enquire about the price for:\n${details.join(' | ')}`;
  return `https://wa.me/${WHATSAPP_NUMBER_E164}?text=${encodeURIComponent(text)}`;
}

/**
 * Generates a pre-filled WhatsApp enquiry URL for a multi-item RFQ basket.
 */
export function buildWhatsAppBasketEnquiryUrl(
  items: Array<{ product: { name: string; sku: string }; quantity: number; selectedColor: string; selectedSize: string }>
): string {
  const lines = items.map(
    (it, idx) =>
      `${idx + 1}. ${it.product.name} (${it.product.sku}) — ${it.quantity} pcs [${it.selectedColor}, ${it.selectedSize}]`
  );
  const text = `Hello Ramam Textiles! Please share wholesale pricing & quotation for these items:\n${lines.join('\n')}`;
  return `https://wa.me/${WHATSAPP_NUMBER_E164}?text=${encodeURIComponent(text)}`;
}
