import Link from "next/link";
import { site } from "@/config/site";

export default function InvitationNotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-24 text-center">
      <h1 className="font-display text-5xl font-normal">Invitation not found</h1>
      <p className="max-w-sm font-light text-muted">
        This link may be mistyped, or the invitation is no longer live. Please check the link you
        were sent.
      </p>
      <Link href="/" className="mt-4 text-gold-dark underline">
        Visit {site.name}
      </Link>
    </main>
  );
}
