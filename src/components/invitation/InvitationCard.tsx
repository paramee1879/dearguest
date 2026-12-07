import type { ReactNode } from "react";
import type { EventRow } from "@/lib/types";
import { formatEventDate, formatEventTime, mapsLink } from "@/lib/format";
import { Photo } from "@/components/ui/Photo";
import { FlowerIcon } from "@/components/ui/icons";
import { Countdown } from "./Countdown";
import { MusicButton } from "./MusicButton";

/** The invitation guests see. `rsvp` is the reply section, passed in by the page. */
export function InvitationCard({ event, rsvp }: { event: EventRow; rsvp?: ReactNode }) {
  const when = [event.ceremony_label, formatEventTime(event.starts_at)].filter(Boolean).join(" ");
  const where = [event.venue_name, event.venue_address].filter(Boolean).join(", ");

  return (
    <article className="mx-auto flex w-full max-w-[480px] flex-1 flex-col bg-paper text-center shadow-[0_0_60px_rgba(60,45,30,0.08)]">
      {event.music_url && <MusicButton src={event.music_url} />}

      <div className="relative h-[300px] w-full sm:h-[340px]">
        <Photo src={event.cover_image_url} alt={event.title} label="Cover photo" sizes="480px" priority />
      </div>

      <div className="flex flex-col items-center px-7 pb-12 pt-8">
        {event.intro_line && <p className="text-sm font-light text-muted">{event.intro_line}</p>}
        <h1 className="mt-2 font-display text-[clamp(44px,12vw,58px)] font-normal leading-none">{event.title}</h1>
        {event.invite_line && <p className="mt-3 text-sm font-light text-muted">{event.invite_line}</p>}

        <div className="my-6 flex w-full max-w-[260px] items-center gap-3 text-gold-dark">
          <span className="h-px flex-1 bg-gold-dark/60" />
          <FlowerIcon className="h-6 w-6" strokeWidth={1.1} />
          <span className="h-px flex-1 bg-gold-dark/60" />
        </div>

        <p className="text-lg font-medium">{formatEventDate(event.starts_at)}</p>
        <p className="text-sm font-light text-muted">{when}</p>
        <p className="mt-1 text-sm font-light text-muted">{where}</p>

        <Countdown to={event.starts_at} className="mt-6" />

        <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
          <a
            href={mapsLink(event.venue_name, event.venue_address, event.map_url)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center rounded-md border border-[#cfc4b3] px-4 hover:border-dark"
          >
            Get directions
          </a>
          <a
            href={`/i/${event.slug}/calendar`}
            className="flex min-h-11 items-center rounded-md border border-[#cfc4b3] px-4 hover:border-dark"
          >
            Add to calendar
          </a>
        </div>

        {rsvp && <div className="mt-10 w-full border-t border-line pt-8">{rsvp}</div>}
      </div>
    </article>
  );
}
