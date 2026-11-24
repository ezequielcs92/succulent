export interface Post {
  slug: string;
  title: string;
  subtitle: string;
  /** ISO date */
  date: string;
  excerpt: string;
  /** Optional cover (path under /public). Falls back to a placeholder. */
  image?: string;
  body: string[];
  quote?: string;
}

const excerpt =
  "Discover how altitude, climate, and soil dictate the aromatic profile of Mexico’s finest spirits. Delve into the key regions and…";

const lorem = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id lobortis nisl. Nunc ultrices ut magna at convallis. Maecenas id urna gravida diam varius rutrum eu eu nulla. Duis eget faucibus ante. Duis quis nibh lacinia, pharetra nisi ac, mattis nulla. Nunc condimentum ante vitae augue luctus vestibulum. Cras ullamcorper lobortis tortor nec pharetra.",
  "Phasellus sed enim mi. Phasellus dignissim odio leo, ut finibus magna tincidunt vel. Integer iaculis, erat et fringilla sagittis, diam erat egestas augue, quis auctor tellus lorem eget purus. Cras ad nunc sed ex ullamcorper venenatis. Pellentesque sit amet sem tincidunt, lobortis sapien at, eleifend nulla. Morbi placerat nulla.",
  "Nam hendrerit blandit placerat. Sed quis placerat ipsum. Donec leo augue, volutpat, sed maximus bibendum. Quisque fluminis nunc quam et dolor, ex nec nibh ultricies, a mattis massa rutrum. Etiam ultrices luctus metus, eu ullamcorper erat. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.",
];

export const posts: Post[] = [
  {
    slug: "a-liquid-journey-from-oaxaca-to-jalisco",
    title: "A Liquid Journey from Oaxaca to Jalisco",
    subtitle:
      "Discover how altitude, climate, and soil dictate the aromatic profile of Mexico’s finest spirits.",
    date: "2026-04-10",
    excerpt,
    body: lorem,
    quote: "Proin dignissim mauris vitae sapien facilisis, vitae vestibulum interdum.",
  },
  {
    slug: "an-intimate-encounter-with-the-palenque-masters",
    title: "An Intimate Encounter with the Palenque Masters",
    subtitle: "Spending a day at the palenque with the people who define the craft.",
    date: "2026-07-24",
    excerpt,
    body: lorem,
    quote: "Proin dignissim mauris vitae sapien facilisis, vitae vestibulum interdum.",
  },
  {
    slug: "new-collection-smoky-citrus-and-mineral-notes",
    title: "New Collection: Smoky, Citrus, and Mineral Notes",
    subtitle: "A new selection of expressions arrives in Europe.",
    date: "2026-06-21",
    excerpt,
    body: lorem,
    quote: "Proin dignissim mauris vitae sapien facilisis, vitae vestibulum interdum.",
  },
  {
    slug: "agave-and-the-art-of-patience",
    title: "Agave and the Art of Patience",
    subtitle: "Years in the ground, days in the oven, a lifetime of knowledge.",
    date: "2026-05-24",
    excerpt,
    body: lorem,
  },
  {
    slug: "a-night-of-mezcal-in-amsterdam",
    title: "A Night of Mezcal in Amsterdam",
    subtitle: "Producers, bartenders and friends around one table.",
    date: "2026-04-10",
    excerpt,
    body: lorem,
  },
  {
    slug: "the-sotol-story",
    title: "The Sotol Story",
    subtitle: "A desert spirit that deserves a seat at the table.",
    date: "2026-02-17",
    excerpt,
    body: lorem,
  },
  {
    slug: "masterclass-with-the-mexican-consulate",
    title: "Masterclass with the Mexican Consulate",
    subtitle: "An evening of agave culture in The Hague.",
    date: "2026-01-30",
    excerpt,
    body: lorem,
  },
];

export function formatPostDate(iso: string): string {
  return new Date(iso + "T12:00:00")
    .toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
    .toUpperCase();
}
