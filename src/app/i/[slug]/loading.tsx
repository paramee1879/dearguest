// Shown while the invitation loads. It mirrors the card's shape so nothing jumps.
export default function Loading() {
  return (
    <main className="flex flex-1 flex-col bg-ivory" aria-busy="true">
      <div className="mx-auto flex w-full max-w-[480px] flex-1 flex-col items-center bg-paper">
        <div className="h-[300px] w-full animate-pulse bg-photo sm:h-[340px]" />
        <div className="mt-10 h-4 w-40 animate-pulse rounded bg-line" />
        <div className="mt-4 h-12 w-72 animate-pulse rounded bg-line" />
        <div className="mt-8 h-5 w-56 animate-pulse rounded bg-line" />
        <span className="sr-only">Loading invitation</span>
      </div>
    </main>
  );
}
