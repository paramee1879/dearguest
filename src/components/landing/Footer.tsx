import { cacheLife } from "next/cache";
import { site } from "@/config/site";

// The year is cached so the page can still be prerendered as static HTML.
async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();
  return (
    <footer className="mx-auto flex w-full max-w-[1240px] flex-wrap items-baseline justify-between gap-4 px-6 pb-10 pt-16">
      <span className="font-display text-3xl">{site.name}</span>
      <span className="text-sm font-light text-muted">
        © {year} {site.name}, {site.city}. Digital invitations made in Sri Lanka.
      </span>
    </footer>
  );
}
