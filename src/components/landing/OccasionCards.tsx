import { photos } from "@/config/photos";
import { Photo } from "@/components/ui/Photo";
import { ArrowIcon, CakeIcon, RingsIcon, SparkleIcon } from "@/components/ui/icons";

const cards = [
  {
    title: "Weddings",
    text: "Poruwa, church and Hindu ceremonies, with RSVP and guest lists.",
    photo: photos.weddings,
    label: "Your photo: wedding",
    Icon: RingsIcon,
  },
  {
    title: "Birthdays & parties",
    text: "First birthdays, sweet sixteens, pool days and Christmas dinners.",
    photo: photos.birthdays,
    label: "Your photo: birthday table",
    Icon: CakeIcon,
  },
  {
    title: "Homecomings & events",
    text: "Homecomings, engagements, launches and annual award nights.",
    photo: photos.events,
    label: "Your photo: event setting",
    Icon: SparkleIcon,
  },
];

export function OccasionCards() {
  return (
    <div className="relative mx-auto -mt-[150px] grid max-w-[1240px] grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5 px-6">
      {cards.map(({ title, text, photo, label, Icon }) => (
        <a
          key={title}
          href="#designs"
          className="glass group flex flex-col overflow-hidden rounded-[14px] border border-white/95 p-2.5 text-ink shadow-[0_14px_34px_rgba(60,45,30,0.10)]"
        >
          <div className="relative h-[200px] overflow-hidden rounded-[9px]">
            <Photo src={photo} alt={title} label={label} sizes="(max-width: 900px) 100vw, 400px" />
          </div>
          <div className="flex gap-3.5 px-2.5 pb-2.5 pt-[18px]">
            <Icon className="h-[30px] w-[30px] flex-none text-gold" strokeWidth={1.2} />
            <div>
              <h3 className="font-display text-2xl font-normal leading-tight">{title}</h3>
              <p className="mt-1 text-sm font-light text-muted">{text}</p>
            </div>
          </div>
          <ArrowIcon className="mb-1.5 ml-auto mr-2.5 h-5 w-5 transition-transform group-hover:translate-x-1" />
        </a>
      ))}
    </div>
  );
}
