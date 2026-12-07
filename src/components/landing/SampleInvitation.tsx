import { photos } from "@/config/photos";
import { features } from "@/data/content";
import { Photo } from "@/components/ui/Photo";
import { FlowerIcon } from "@/components/ui/icons";
import { Countdown } from "@/components/invitation/Countdown";
import { RsvpDemo } from "@/components/invitation/RsvpDemo";

export function SampleInvitation() {
  return (
    <section id="sample" className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-14 px-6 pt-24">
      <div className="flex flex-[1_1_460px] flex-col gap-6">
        <h2 className="font-display text-[clamp(40px,4.4vw,60px)] font-normal leading-none tracking-[-0.01em]">
          Everything your guests need, in one link
        </h2>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-x-7 gap-y-5">
          {features.map((f) => (
            <li key={f.title} className="flex gap-3 border-t border-line-strong pt-3.5">
              <FlowerIcon className="mt-0.5 h-[22px] w-[22px] flex-none text-gold" />
              <div>
                <div className="font-medium">{f.title}</div>
                <div className="text-sm font-light text-muted">{f.text}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto flex flex-[0_1_380px] flex-col items-center gap-3">
        <div className="h-[640px] w-[320px] rounded-[46px] bg-dark p-2.5 shadow-[0_26px_50px_rgba(60,45,30,0.25)]">
          <div className="flex h-full w-full flex-col items-center overflow-hidden rounded-[36px] bg-paper text-center">
            <div className="relative h-[170px] w-full flex-none">
              <Photo src={photos.sampleCouple} alt="Nimesha and Kavindu" label="Couple photo" sizes="300px" />
            </div>
            <div className="flex w-full flex-1 flex-col items-center px-[22px] pb-[18px] pt-4">
              <p className="text-xs font-light text-muted">Together with our families</p>
              <p className="mt-1 font-display text-[38px] leading-none">Nimesha &amp; Kavindu</p>
              <p className="mt-2.5 text-sm font-medium">Sunday, 14 February 2027</p>
              <p className="text-xs font-light text-muted">Poruwa 9.42 am, Grand Ballroom, Colombo 03</p>
              <Countdown to="2027-02-14T09:42:00+05:30" className="mt-3.5" />
              <RsvpDemo />
              <div className="mt-auto flex gap-[18px] text-xs text-gold-dark">
                <span>Get directions</span>
                <span>Add to calendar</span>
              </div>
            </div>
          </div>
        </div>
        <p className="text-[13px] font-light text-muted">Sample invitation. Tap to try the RSVP.</p>
      </div>
    </section>
  );
}
