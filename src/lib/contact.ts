// Placeholder contact details — swap for the real business's info.
export const WHATSAPP_NUMBER = "60123456789";
export const WHATSAPP_DISPLAY = "+60 12-345 6789";

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
