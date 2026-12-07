import { ChatIcon, GridIcon, MailIcon, RouteIcon, TagIcon } from "@/components/ui/icons";

const links = [
  { label: "Designs", href: "#designs", Icon: GridIcon },
  { label: "Process", href: "#process", Icon: RouteIcon },
  { label: "Packages", href: "#pricing", Icon: TagIcon },
  { label: "FAQs", href: "#faq", Icon: ChatIcon },
  { label: "Contact", href: "#contact", Icon: MailIcon },
];

export function BottomNav() {
  return (
    <nav aria-label="Main" className="sticky bottom-0 z-10 mt-auto bg-dark text-[#e9e2d6]">
      <ul className="mx-auto flex max-w-[1240px] px-3">
        {links.map(({ label, href, Icon }) => (
          <li key={href} className="flex-1 border-l border-white/10 first:border-l-0">
            <a
              href={href}
              className="flex min-h-14 flex-col items-center justify-center gap-1 text-xs font-light transition-colors hover:text-white sm:flex-row sm:gap-2 sm:text-sm"
            >
              <Icon className="h-[18px] w-[18px] text-[#c9b48a]" strokeWidth={1.4} />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
