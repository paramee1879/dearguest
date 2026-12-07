import { site, whatsappLink } from "@/config/site";
import { photos } from "@/config/photos";
import { Photo } from "@/components/ui/Photo";

export function Contact() {
  const rows = [
    { label: "WhatsApp", value: `+${site.whatsapp}` },
    { label: "Email", value: site.email },
    { label: "Open", value: site.hours },
  ];
  return (
    <section id="contact" className="mx-auto max-w-[1240px] px-6 pt-24">
      <div className="flex flex-wrap overflow-hidden rounded-[14px] border border-line bg-paper">
        <div className="relative min-h-[360px] flex-[1_1_420px]">
          <Photo src={photos.contact} alt="A digital invitation on a phone" label="Your photo: invitation on a phone, 1200 × 900" sizes="(max-width: 900px) 100vw, 620px" />
        </div>
        <div className="flex flex-[1_1_380px] flex-col gap-4 px-10 py-11">
          <h2 className="font-display text-[clamp(38px,4vw,54px)] font-normal leading-[1.02]">
            Tell us your date. We&apos;ll do the rest.
          </h2>
          <p className="font-light text-muted">
            Send your names, event date and favourite design. Your preview link arrives within 48
            hours.
          </p>
          <dl className="mt-1 border-b border-line">
            {rows.map((r) => (
              <div key={r.label} className="flex flex-wrap justify-between gap-3 border-t border-line py-3">
                <dt className="font-light text-muted">{r.label}</dt>
                <dd className="font-medium">{r.value}</dd>
              </div>
            ))}
          </dl>
          <a
            href={whatsappLink("Hi! I'd like to order a digital invitation.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 self-start rounded-md bg-dark px-7 py-3.5 font-display text-[19px] text-ivory transition-opacity hover:opacity-90"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
