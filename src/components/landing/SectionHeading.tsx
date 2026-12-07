import type { ReactNode } from "react";

export function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <h2 className="font-display text-[clamp(40px,4.4vw,60px)] font-normal leading-none tracking-[-0.01em]">
        {title}
      </h2>
      {children && <p className="m-0 max-w-[30em] font-light text-muted">{children}</p>}
    </div>
  );
}
