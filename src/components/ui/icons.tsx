import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Line({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export const ImageIcon = (p: IconProps) => (
  <Line {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="9" cy="10" r="2" />
    <path d="m21 17-5-5-9 8" />
  </Line>
);

export const FlowerIcon = (p: IconProps) => (
  <Line {...p}>
    <circle cx="12" cy="12" r="2.3" />
    <path d="M12 9.7c-1.3-2.6-1.3-4.3 0-5.7 1.3 1.4 1.3 3.1 0 5.7zM12 14.3c-1.3 2.6-1.3 4.3 0 5.7 1.3-1.4 1.3-3.1 0-5.7zM9.7 12c-2.6-1.3-4.3-1.3-5.7 0 1.4 1.3 3.1 1.3 5.7 0zM14.3 12c2.6-1.3 4.3-1.3 5.7 0-1.4 1.3-3.1 1.3-5.7 0z" />
  </Line>
);

export const RingsIcon = (p: IconProps) => (
  <Line {...p}>
    <circle cx="9" cy="15" r="6" />
    <circle cx="15" cy="15" r="6" />
    <path d="m10 4 2-2 2 2-2 2z" />
  </Line>
);

export const CakeIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M4 21h16M5 21v-7h14v7M5 16c2.3 1.5 4.7-1.5 7 0s4.7-1.5 7 0M12 14v-4" />
    <path d="M12 7.5c-.9-.9-.9-1.8 0-2.7.9.9.9 1.8 0 2.7z" />
  </Line>
);

export const SparkleIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
  </Line>
);

export const GridIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />
  </Line>
);

export const RouteIcon = (p: IconProps) => (
  <Line {...p}>
    <circle cx="5" cy="17" r="2" />
    <circle cx="19" cy="7" r="2" />
    <path d="M7 17h6a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h6" />
  </Line>
);

export const TagIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z" />
    <path d="M7.5 7.5h.01" />
  </Line>
);

export const ChatIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
  </Line>
);

export const MailIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M3 6h18v12H3z" />
    <path d="m3 7 9 6 9-6" />
  </Line>
);

export const CheckIcon = (p: IconProps) => (
  <Line strokeWidth={1.8} {...p}>
    <path d="M4 12.5 9.5 18 20 6" />
  </Line>
);

export const ArrowIcon = (p: IconProps) => (
  <Line strokeWidth={1.4} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Line>
);

export const PlusIcon = (p: IconProps) => (
  <Line strokeWidth={1.2} {...p}>
    <path d="M12 5v14M5 12h14" />
  </Line>
);
