// Central site settings.
// Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local with country code and no "+"
// or spaces, e.g. 919876543210
export const WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ""
).replace(/\D/g, "");

export function waLink(text?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export type Review = {
  name: string;
  place?: string;
  text: string;
};

// Add REAL customer reviews here. The testimonials section stays hidden
// while this list is empty.
export const reviews: Review[] = [];
