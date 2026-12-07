import { getActiveEvent } from "@/lib/events";

// Returns an .ics file so guests can add the event to Google, Apple or Outlook calendars.

const icsDate = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

export async function GET(request: Request, { params }: RouteContext<"/i/[slug]/calendar">) {
  const { slug } = await params;
  const event = await getActiveEvent(slug);
  if (!event) return new Response("Invitation not found", { status: 404 });

  const start = new Date(event.starts_at);
  const end = new Date(start.getTime() + 4 * 60 * 60 * 1000); // assume 4 hours
  const link = new URL(`/i/${event.slug}`, request.url).toString();
  const location = [event.venue_name, event.venue_address].filter(Boolean).join(", ");

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Digital Invitations//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${event.id}@invitations`,
    `DTSTAMP:${icsDate(new Date(event.updated_at))}`,
    `DTSTART:${icsDate(start)}`,
    `DTEND:${icsDate(end)}`,
    `SUMMARY:${esc(event.title)}`,
    `LOCATION:${esc(location)}`,
    `DESCRIPTION:${esc(`Invitation: ${link}`)}`,
    `URL:${link}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  return new Response(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${event.slug}.ics"`,
    },
  });
}
