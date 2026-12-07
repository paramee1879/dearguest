import { steps } from "@/data/content";

export function Process() {
  return (
    <section id="process" className="mx-auto max-w-[1240px] px-6 pt-7">
      <div className="flex flex-wrap items-center gap-8 rounded-[14px] border border-line bg-paper p-8">
        <div className="flex-[1_1_220px]">
          <h2 className="font-display text-[40px] font-normal leading-none">Process</h2>
          <p className="mt-2.5 max-w-[18em] text-sm font-light text-muted">
            A simple, friendly journey from your first message to a link your guests will love.
          </p>
        </div>
        <ol className="grid flex-[3_1_560px] grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-x-3 gap-y-6">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full border border-gold-dark font-display text-xl">
                  {i + 1}
                </span>
                <span className="h-px flex-1 bg-[#cfc4b3]" />
              </div>
              <div className="text-[15px] font-medium">{s.title}</div>
              <div className="text-[13px] font-light text-muted">{s.text}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
