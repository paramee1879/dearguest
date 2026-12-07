import { addons, formatLKR, packages } from "@/data/content";
import { CheckIcon } from "@/components/ui/icons";
import { SectionHeading } from "./SectionHeading";

export function Packages() {
  return (
    <section id="pricing" className="mx-auto flex max-w-[1240px] flex-col gap-7 px-6 pt-24">
      <SectionHeading title="Packages">
        Prices in Sri Lankan rupees. 50% advance to begin, the balance once you approve your
        preview.
      </SectionHeading>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
        {packages.map((p) => {
          const dark = p.featured;
          return (
            <div
              key={p.id}
              className={`flex flex-col gap-3.5 rounded-[14px] border p-[30px] ${
                dark ? "border-dark bg-dark text-ivory" : "border-line bg-paper text-ink"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <h3 className="font-display text-[30px] font-normal leading-tight">{p.name}</h3>
                {dark && (
                  <span className="rounded-full border border-gold px-3 py-0.5 text-xs text-[#e3cfa3]">
                    Best for weddings
                  </span>
                )}
              </div>
              <p className="text-sm font-light opacity-85">{p.for}</p>
              <div className={`flex items-baseline gap-2 border-b pb-3 pt-2 ${dark ? "border-white/15" : "border-line"}`}>
                <span className="text-sm">LKR</span>
                <span className="font-display text-[52px] leading-none">{formatLKR(p.price)}</span>
              </div>
              <ul className="flex flex-col gap-2.5 text-[15px] font-light">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-2.5">
                    <CheckIcon className="mt-1 h-4 w-4 flex-none text-gold" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`mt-auto rounded-md px-5 py-3 text-center font-display text-[19px] transition-opacity hover:opacity-90 ${
                  dark ? "bg-ivory text-dark" : "bg-dark text-ivory"
                }`}
              >
                Choose {p.name}
              </a>
            </div>
          );
        })}
      </div>

      <div className="rounded-[14px] border border-line bg-paper px-[30px] py-[26px]">
        <h3 className="mb-2 font-display text-[28px] font-normal">Add-ons</h3>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-x-11">
          {addons.map((a) => (
            <li key={a.name} className="flex justify-between gap-4 border-b border-line py-3 font-light">
              <span>{a.name}</span>
              <span className="whitespace-nowrap font-medium tabular-nums">LKR {formatLKR(a.price)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
