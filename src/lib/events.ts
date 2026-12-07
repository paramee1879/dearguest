import "server-only";
import { db } from "./supabase/server";
import type { EventRow } from "./types";

/** An active invitation by its link slug, or null if not found. */
export async function getActiveEvent(slug: string): Promise<EventRow | null> {
  const { data, error } = await db()
    .from("events")
    .select("*")
    .eq("slug", slug)
    .eq("status", "active")
    .maybeSingle();
  if (error) throw new Error(`Could not load event "${slug}": ${error.message}`);
  return data as EventRow | null;
}
