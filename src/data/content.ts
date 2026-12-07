// Landing page content. Edit text and prices here, not in the components.

export type Occasion = "wedding" | "homecoming" | "birthday" | "party" | "corporate";

export const occasionLabels: Record<Occasion, string> = {
  wedding: "Wedding",
  homecoming: "Homecoming",
  birthday: "Birthday",
  party: "Party",
  corporate: "Corporate",
};

export type Template = {
  slug: string;
  name: string;
  occasion: Occasion;
  price: number;
  image: string | null; // e.g. "/images/templates/poruwa-gold.jpg"
};

export const templates: Template[] = [
  { slug: "poruwa-gold", name: "Poruwa Gold", occasion: "wedding", price: 6900, image: null },
  { slug: "jasmine-white", name: "Jasmine White", occasion: "wedding", price: 6900, image: null },
  { slug: "lotus-pond", name: "Lotus Pond", occasion: "wedding", price: 6900, image: null },
  { slug: "blush-homecoming", name: "Blush Homecoming", occasion: "homecoming", price: 3900, image: null },
  { slug: "little-star", name: "Little Star", occasion: "birthday", price: 3900, image: null },
  { slug: "sweet-sixteen", name: "Sweet Sixteen", occasion: "birthday", price: 3900, image: null },
  { slug: "pool-day", name: "Pool Day", occasion: "party", price: 3900, image: null },
  { slug: "christmas-table", name: "Christmas Table", occasion: "party", price: 3900, image: null },
  { slug: "annual-gala", name: "Annual Gala", occasion: "corporate", price: 9900, image: null },
];

export const steps = [
  { title: "Choose", text: "Pick a design or send us a card you love." },
  { title: "Share", text: "Send names, date, venue and photos." },
  { title: "Preview", text: "Your preview link arrives in 48 hours." },
  { title: "Send", text: "Share one link and track every RSVP." },
];

export const features = [
  { title: "RSVP and guest list", text: "Guests reply in one tap; you see every answer live." },
  { title: "Live countdown", text: "Days, hours and minutes to your nekath time." },
  { title: "Map and directions", text: "Opens Google Maps straight to the venue." },
  { title: "Background music", text: "Your song plays softly as the card opens." },
  { title: "Photo gallery", text: "Pre-shoot photos guests can swipe through." },
  { title: "Sinhala, Tamil, English", text: "Guests switch language on the same link." },
  { title: "Personal guest names", text: "Each guest greeted by name on their own link." },
  { title: "Add to calendar", text: "One tap saves the date on any phone." },
];

export type Package = {
  id: "celebration" | "classic" | "signature";
  name: string;
  for: string;
  price: number;
  featured?: boolean;
  items: string[];
};

export const packages: Package[] = [
  {
    id: "celebration",
    name: "Celebration",
    for: "Birthdays, parties, engagements and homecomings",
    price: 3900,
    items: [
      "Animated one-page invitation",
      "RSVP with live guest list",
      "Countdown, map and calendar",
      "Up to 2 photos",
      "2 rounds of changes",
      "Preview in 48 hours",
    ],
  },
  {
    id: "classic",
    name: "Wedding Classic",
    for: "Everything most couples need",
    price: 6900,
    featured: true,
    items: [
      "Everything in Celebration",
      "Background music",
      "Up to 8 photos",
      "Sinhala, Tamil and English versions",
      "3 rounds of changes",
      "Link live for a year after the event",
    ],
  },
  {
    id: "signature",
    name: "Signature",
    for: "Fully custom, for the big day and beyond",
    price: 12900,
    items: [
      "Everything in Wedding Classic",
      "Design made from your theme",
      "Personal link for every guest",
      "Photo gallery, 30 photos",
      "Find-your-table seating page",
      "Homecoming invitation included",
    ],
  },
];

export const addons = [
  { name: "Extra language version", price: 1500 },
  { name: "Photo gallery, 30 photos", price: 2500 },
  { name: "Personal link for every guest", price: 3000 },
  { name: "Find-your-table seating page", price: 3500 },
  { name: "Express delivery in 24 hours", price: 2500 },
  { name: "Printed QR cards for elders, 50", price: 4500 },
];

export const faqs = [
  {
    q: "How do guests receive the invitation?",
    a: "You get one link to share on WhatsApp, Viber, SMS, email or Facebook. It opens on any phone or computer, with no app to install.",
  },
  {
    q: "What about relatives who don’t use smartphones?",
    a: "You can add their replies to the guest list yourself, or order printed QR cards that open the same invitation.",
  },
  {
    q: "Can one invitation be in Sinhala and Tamil?",
    a: "Yes. Wedding Classic and Signature include Sinhala, Tamil and English, and guests switch language on the same link.",
  },
  {
    q: "How long does my link stay live?",
    a: "At least one year after your event, so guests can revisit your photos and details.",
  },
  {
    q: "How do I pay?",
    a: "By card or bank transfer through a secure payment link. Pay 50% to start and the balance after you approve your preview.",
  },
  {
    q: "Can you match our printed wedding card?",
    a: "Yes. Send us a photo of your printed card and we’ll match its colours, motifs and fonts.",
  },
];

// Same output on server and browser (avoids locale differences): 12900 → "12,900"
export const formatLKR = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
