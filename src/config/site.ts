// One place for the business details used across the site.
// Change them here and every page updates.
export const site = {
  name: "Dear Guest",
  tagline: "Digital Invitations",
  description:
    "Animated digital invitations for weddings, homecomings, birthdays and parties in Sri Lanka. One link on WhatsApp, with RSVP, directions and a live countdown, in Sinhala, Tamil or English.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "94770000000", // international format, no +
  email: "hello@dearguest.lk",
  city: "Colombo",
  hours: "Mon to Sat, 9 am to 8 pm",
  currency: "LKR",
} as const;

export function whatsappLink(message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${site.whatsapp}${text}`;
}
