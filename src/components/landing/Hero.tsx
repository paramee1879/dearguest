import { site } from "@/config/site";
import { photos } from "@/config/photos";
import { Photo } from "@/components/ui/Photo";
import { FlowerIcon } from "@/components/ui/icons";
import { RequestForm } from "./RequestForm";

export function Hero() {
  const [first, ...rest] = site.name.split(" ");
  return (
    <section id="top" className="relative overflow-hidden">
      <Photo
        src={photos.hero}
        alt="A couple on their wedding day"
        label="Your photo: couple or venue, 2400 × 1400"
        priority
      />
      <div className="relative mx-auto flex max-w-[1240px] flex-wrap items-start justify-between gap-12 px-6 pb-[190px] pt-[72px]">
        <div className="flex flex-[1_1_420px] flex-col items-start">
          <h1 className="font-display text-[clamp(68px,10vw,136px)] font-normal leading-[0.9] tracking-[-0.02em] text-[#2b2724]">
            {first}
            {rest.length > 0 && (
              <>
                <br />
                {rest.join(" ")}
              </>
            )}
          </h1>
          <div className="mt-6 flex w-full max-w-[360px] items-center gap-3.5 text-gold-dark">
            <span className="h-px flex-1 bg-gold-dark" />
            <FlowerIcon className="h-[26px] w-[26px]" strokeWidth={1.1} />
            <span className="h-px flex-1 bg-gold-dark" />
          </div>
          <p className="mt-2.5 w-full max-w-[360px] text-center font-display text-[28px] text-[#3b352f]">
            {site.tagline}
          </p>
          <p className="mt-5 max-w-[26em] font-light text-[#3b352f]">
            Animated invitations for weddings, homecomings, birthdays and parties. One link on
            WhatsApp, with RSVP, directions and a live countdown, in Sinhala, Tamil or English.
          </p>
        </div>
        <RequestForm />
      </div>
    </section>
  );
}
