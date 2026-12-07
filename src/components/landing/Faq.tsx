import { faqs } from "@/data/content";
import { PlusIcon } from "@/components/ui/icons";

export function Faq() {
  return (
    <section id="faq" className="mx-auto flex max-w-[1240px] flex-wrap gap-12 px-6 pt-24">
      <div className="flex-[1_1_280px]">
        <h2 className="font-display text-[clamp(40px,4.4vw,60px)] font-normal leading-none tracking-[-0.01em]">FAQs</h2>
        <p className="mt-3.5 max-w-[22em] font-light text-muted">
          Something else on your mind? Message us on WhatsApp and we&apos;ll reply the same day.
        </p>
      </div>
      <div className="flex flex-[2_1_520px] flex-col border-t border-line-strong">
        {faqs.map((f) => (
          <details key={f.q} className="group border-b border-line-strong py-[18px]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[23px] leading-snug [&::-webkit-details-marker]:hidden">
              {f.q}
              <PlusIcon className="h-6 w-6 flex-none text-gold-dark transition-transform group-open:rotate-45" />
            </summary>
            <p className="mt-2.5 max-w-[40em] font-light text-[#5f574e]">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
