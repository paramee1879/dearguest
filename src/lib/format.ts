// Dates are always shown in Sri Lanka time, whatever time zone the guest's phone or the server is in.
const TZ = "Asia/Colombo";

/** "Sunday, 14 February 2027" */
export function formatEventDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TZ,
  }).format(new Date(iso));
}

/** "9.42 am" (Sri Lankan style) */
export function formatEventTime(iso: string) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: TZ,
  }).formatToParts(new Date(iso));
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("hour")}.${get("minute")} ${get("dayPeriod").toLowerCase()}`;
}

/** "31 January" for a plain date like "2027-01-31" */
export function formatShortDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );
}

/** Google Maps link: the saved share link, or a search for the venue. */
export function mapsLink(venue: string, address: string | null, mapUrl: string | null) {
  if (mapUrl) return mapUrl;
  const q = encodeURIComponent([venue, address].filter(Boolean).join(", "));
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}
