import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getActiveEvent } from "@/lib/events";
import { formatEventDate } from "@/lib/format";
import { InvitationCard } from "@/components/invitation/InvitationCard";

// The preview WhatsApp shows when the link is shared.
export async function generateMetadata({ params }: PageProps<"/i/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const event = await getActiveEvent(slug);
  if (!event) return { title: "Invitation not found" };
  const title = `${event.title} · You're invited`;
  const description = `${formatEventDate(event.starts_at)} at ${event.venue_name}. Tap to see the invitation and reply.`;
  return {
    title,
    description,
    robots: { index: false }, // private invitations stay out of Google
    openGraph: {
      title,
      description,
      images: event.cover_image_url ? [event.cover_image_url] : undefined,
    },
  };
}

export default async function InvitationPage({ params }: PageProps<"/i/[slug]">) {
  const { slug } = await params;
  const event = await getActiveEvent(slug);
  if (!event) notFound();

  return (
    <main className="flex flex-1 flex-col bg-ivory">
      <InvitationCard event={event} />
    </main>
  );
}
