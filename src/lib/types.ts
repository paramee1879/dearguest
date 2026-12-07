// Row types matching supabase/migrations. Update these when a migration changes a table.
// (With the Supabase CLI you can generate them: `supabase gen types typescript`.)

export type EventStatus = "draft" | "active" | "archived";
export type EventOccasion = "wedding" | "homecoming" | "engagement" | "birthday" | "party" | "corporate";
export type PackageId = "celebration" | "classic" | "signature";

export type EventRow = {
  id: string;
  slug: string;
  status: EventStatus;
  occasion: EventOccasion;
  template: string;
  language: "en" | "si" | "ta";
  title: string;
  intro_line: string | null;
  invite_line: string | null;
  starts_at: string;
  ceremony_label: string | null;
  venue_name: string;
  venue_address: string | null;
  map_url: string | null;
  rsvp_by: string | null;
  cover_image_url: string | null;
  music_url: string | null;
  package: PackageId;
  price_lkr: number;
  customer_name: string | null;
  customer_phone: string | null;
  created_at: string;
  updated_at: string;
};
