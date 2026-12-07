"use client";

import { useState } from "react";
import { formatLKR, occasionLabels, templates, type Occasion } from "@/data/content";
import { Photo } from "@/components/ui/Photo";
import { ArrowIcon } from "@/components/ui/icons";
import { SectionHeading } from "./SectionHeading";

const tabs: { id: Occasion | "all"; label: string }[] = [
  { id: "all", label: "All designs" },
  { id: "wedding", label: "Weddings" },
  { id: "homecoming", label: "Homecomings" },
  { id: "birthday", label: "Birthdays" },
  { id: "party", label: "Parties" },
  { id: "corporate", label: "Corporate" },
];

export function Designs() {
  const [tab, setTab] = useState<Occasion | "all">("all");
  const shown = tab === "all" ? templates : templates.filter((t) => t.occasion === tab);

  return (
    <section id="designs" className="mx-auto flex max-w-[1240px] flex-col gap-7 px-6 pt-24">
      <SectionHeading title="Our designs">
        Every design is made with your names, photos, colours and language. Send us a printed card
        you love and we&apos;ll match it.
      </SectionHeading>

      <div role="tablist" aria-label="Filter by occasion" className="flex flex-wrap gap-x-[22px] gap-y-1 border-b border-line-strong">
        {tabs.map((t) => {
          const on = t.id === tab;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setTab(t.id)}
              className={`-mb-px min-h-11 border-b-2 text-[15px] transition-colors ${
                on ? "border-dark font-medium text-dark" : "border-transparent text-[#7a7167] hover:text-ink"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-[22px]">
        {shown.map((t) => (
          <article key={t.slug} className="flex flex-col rounded-[14px] border border-line bg-paper p-2.5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[9px]">
              <Photo src={t.image} alt={`${t.name} invitation design`} label="Template preview image" sizes="(max-width: 600px) 100vw, 300px" />
            </div>
            <div className="flex items-end justify-between gap-3 px-2 pb-2 pt-4">
              <div>
                <h3 className="font-display text-[25px] font-normal leading-tight">{t.name}</h3>
                <p className="text-sm font-light text-muted">
                  {occasionLabels[t.occasion]}, from LKR {formatLKR(t.price)}
                </p>
              </div>
              <a
                href="#contact"
                aria-label={`Order ${t.name}`}
                className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-[#cfc4b3] transition-colors hover:bg-dark hover:text-ivory"
              >
                <ArrowIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
