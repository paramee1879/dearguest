import { site } from "@/config/site";

// Temporary page. The full landing page arrives in design/landing-page.
export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <h1 className="font-display text-6xl font-normal leading-none sm:text-8xl">{site.name}</h1>
      <p className="font-display text-2xl text-muted">{site.tagline}</p>
      <p className="max-w-md font-light text-muted">Our new website is on its way.</p>
    </main>
  );
}
