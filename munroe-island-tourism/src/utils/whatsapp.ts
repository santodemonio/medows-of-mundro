import { brochureConfig } from '../config/brochureConfig';

/**
 * Cleans the configured WhatsApp number and builds a valid https://wa.me/ URL
 * with an encoded pre-filled inquiry message.
 */
export function buildWhatsAppUrl(customMessage?: string): string {
  const raw = brochureConfig.contact.whatsappNumber.replace(/[^0-9]/g, '');
  const message = encodeURIComponent(
    customMessage ?? brochureConfig.contact.defaultWhatsappMessage
  );

  // If the owner has replaced the "XXXXXXXXXX" placeholder with digits, link directly to that number.
  // Otherwise use the official WhatsApp share/send link with the pre-filled message so the button always works cleanly.
  if (raw.length >= 10) {
    return `https://wa.me/${raw}?text=${message}`;
  }
  return `https://api.whatsapp.com/send?text=${message}`;
}

export function buildPackageWhatsAppMessage(
  packageName: string,
  duration: string,
  guests?: number,
  preferredDate?: string
): string {
  const parts = [
    `Hello ${brochureConfig.business.name}!`,
    `I would like to inquire about the "${packageName}" (${duration}) tour package on Munroe Island.`,
  ];

  if (guests && guests > 0) {
    parts.push(`Number of guests: ${guests}`);
  }
  if (preferredDate) {
    parts.push(`Preferred date: ${preferredDate}`);
  }
  parts.push('Could you please share availability, current pricing, and meeting point details?');

  return parts.join('\n');
}

export function isPlaceholderContact(): boolean {
  return brochureConfig.contact.whatsappNumber.toUpperCase().includes('X');
}
