export interface Post {
  slug: string;
  title: string;
  subtitle: string;
  /** ISO date */
  date: string;
  excerpt: string;
  /** Cover photo (path under /public/images/blog) */
  image: string;
  /** The listing leads with this post (the Figma shows April 10 first). */
  featured?: boolean;
  /** Article body. Placeholder copy until the client sends the first real articles. */
  body: {
    intro: string[];
    sideA: string[];
    sideAImage: string;
    quote: string;
    quoteBy: string;
    sideB: string[];
    sideBImage: string;
    closing: string;
  };
}

const SUBTITLE = "Discover how altitude, climate, and soil dictate the aromatic profile of Mexico's finest spirits.";
const EXCERPT = "Discover how altitude, climate, and soil dictate the aromatic profile of Mexico's finest spirits. Delve into the key regions and...";

/* Lorem ipsum exactly as laid out in "What's Pouring Internal / 1512px / 14 inch". */
const body: Post["body"] = {
  intro: [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id lobortis nisi. Nunc ultrices ut magna at convallis. Maecenas ut enim gravida diam rutrum varius vel non ante. Nunc lacinia varius risus, ac vehicula ligula commodo ut. Duis quis nibh lacinia, pharetra nisi ac, mattis nulla. Duis eget faucibus erat. Nunc condimentum ante vitae augue luctus pellentesque. Cras ullamcorper lobortis tortor nec rhoncus. In at pretium dolor, id dapibus magna. Proin consequat felis nec nibh ultrices, a mattis massa rutrum. Etiam ultrices auctor bibendum. Sed vehicula turpis nulla, nec mattis lorem ullamcorper eget. Sed at molestie nisl, in aliquam erat. Ut augue felis, placerat sed porttitor nec, hendrerit in velit. In nunc urna, ultrices sit amet fermentum vitae, mattis ut nulla. Vestibulum pretium, lacus ut tincidunt tristique, nulla lorem eleifend ligula, quis auctor orci metus vitae risus.",
    "Phasellus sed enim mi. Phasellus dignissim odio leo, ut finibus mauris cursus ut. Integer iaculis, erat et fringilla sagittis, diam erat egestas augue, quis auctor tellus lorem eget purus. Cras id nunc sed ex volutpat vulputate. Fusce ultricies, diam vel placerat dictum, lectus dolor malesuada arcu, nec rutrum lacus lectus nec risus. Donec iaculis varius augue, ac mattis turpis ullamcorper vitae. Pellentesque sit amet ultricies neque. Donec congue feugiat ligula, luctus elementum massa. Pellentesque suscipit odio sed interdum pharetra. Aliquam a elit lectus. Proin consequat lorem ipsum. Morbi placerat elit ipsum, quis viverra nisi euismod ut.",
  ],
  sideA: [
    "Duis feugiat varius quam. Sed quis placerat ipsum. Maecenas volutpat, est sed maximus bibendum, ligula diam euismod ex, facilisis iaculis purus ante vitae lectus. Donec leo enim, pellentesque vel ligula id, eleifend tempor elit. Sed luctus vehicula consectetur. In venenatis suscipit eleifend. Nullam porttitor ipsum et lectus facilisis, a rutrum ligula viverra. In vestibulum, ex eget posuere pulvinar, massa felis varius eros, sit amet fermentum massa eros pharetra ipsum. Fusce a risus in elit dignissim laoreet. In ut lectus consequat, bibendum tellus sit amet, fermentum nisi. Curabitur porta porta augue non aliquam.",
    "Nam hendrerit blandit placerat. Etiam ornare, augue id laoreet aliquet, lectus orci elementum enim, vitae fringilla neque augue quis ex. Ut sit amet arcu in magna egestas faucibus. Aenean porta, leo eget venenatis ultricies, nisl sem ullamcorper sapien, dictum mattis nisi libero ac mi. Ut ac ullamcorper orci, vel vulputate tortor. Proin nec cursus ex, vitae facilisis est. In a justo elementum, dictum odio non, mollis massa. Vestibulum id imperdiet mi, non tincidunt purus. Fusce finibus nibh ac risus aliquet, non tristique est bibendum. Nullam maximus ex ut posuere consectetur. Etiam diam nibh, placerat et tempus non, ullamcorper sed eros. Quisque finibus odio et nisl aliquet interdum. Cras turpis nisl, feugiat mattis nisl in, elementum luctus quam.",
  ],
  sideAImage: "/images/blog/may-24.webp",
  quote: "Proin dignissim mauris vitae sapien facilisis, vitae vestibulum interdum.",
  quoteBy: "Lorem Ipsum.",
  sideB: [
    "Proin dignissim mauris vitae sapien facilisis, vitae vestibulum leo interdum. Morbi eget ultrices nibh, ac congue est. Suspendisse quis rutrum turpis, vel lobortis leo. Curabitur maximus pharetra placerat. Quisque vitae erat in justo porttitor ornare sed at elit. Pellentesque velit purus, lacinia ut finibus in, iaculis sed erat. Maecenas aliquet neque lacinia, dignissim ipsum nec, blandit magna. Nam vitae blandit orci. Aenean porttitor, dui quis rhoncus hendrerit, velit augue venenatis elit, eget aliquam dolor lacus vel dui.",
    "Phasellus sed enim mi. Phasellus dignissim odio leo, ut finibus mauris cursus ut. Integer iaculis, erat et fringilla sagittis, diam erat egestas augue, quis auctor tellus lorem eget purus. Cras id nunc sed ex volutpat vulputate. Fusce ultricies, diam vel placerat dictum, lectus dolor malesuada arcu, nec rutrum lacus lectus nec risus. Donec iaculis varius augue, ac mattis turpis ullamcorper vitae. Pellentesque sit amet ultricies neque. Donec congue feugiat ligula, luctus elementum massa",
  ],
  sideBImage: "/images/blog/jul-24.webp",
  closing:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id lobortis nisi. Nunc ultrices ut magna at convallis. Maecenas ut enim gravida diam rutrum varius vel non ante. Nunc lacinia varius risus, ac vehicula ligula commodo ut. Duis quis nibh lacinia, pharetra nisi ac, mattis nulla. Duis eget faucibus erat. Nunc condimentum ante vitae augue luctus pellentesque. Cras ullamcorper lobortis tortor nec rhoncus. In at pretium dolor, id dapibus magna. Proin consequat felis nec nibh ultrices, a mattis massa rutrum. Etiam ultrices auctor bibendum. Sed vehicula turpis nulla, nec mattis lorem ullamcorper eget. Sed at molestie nisl, in aliquam erat. Ut augue felis, placerat sed porttitor nec, hendrerit in velit. In nunc urna, ultrices sit amet fermentum vitae, mattis ut nulla. Vestibulum pretium, lacus ut tincidunt tristique, nulla lorem eleifend ligula, quis auctor orci metus vitae risus.",
};

const LIQUID = "A Liquid Journey from Oaxaca to Jalisco";
const PALENQUE = "An Intimate Encounter with the Palenque Masters";
const COLLECTION = "New Collection: Smoky, Citrus, and Mineral Notes";

function post(slug: string, title: string, date: string, image: string, featured = false): Post {
  return { slug, title, subtitle: SUBTITLE, date, excerpt: EXCERPT, image, featured, body };
}

/*
 * Mock content mirrored from the Figma listing. The titles repeat there too; swap this file
 * (or the future admin) for real articles once the client delivers them.
 */
export const posts: Post[] = [
  post("a-liquid-journey-from-oaxaca-to-jalisco", LIQUID, "2026-04-10", "/images/blog/featured.webp", true),
  post("a-liquid-journey-from-oaxaca-to-jalisco-aug-2026", LIQUID, "2026-08-10", "/images/blog/aug-10.webp"),
  post("an-intimate-encounter-with-the-palenque-masters-jul-2026", PALENQUE, "2026-07-24", "/images/blog/jul-24.webp"),
  post("new-collection-smoky-citrus-and-mineral-notes-jun-2026", COLLECTION, "2026-06-01", "/images/blog/jun-01.webp"),
  post("new-collection-smoky-citrus-and-mineral-notes-may-2026", COLLECTION, "2026-05-24", "/images/blog/may-24.webp"),
  post("a-liquid-journey-from-oaxaca-to-jalisco-apr-2026", LIQUID, "2026-04-10", "/images/blog/apr-10.webp"),
  post("an-intimate-encounter-with-the-palenque-masters-feb-2026", PALENQUE, "2026-02-17", "/images/blog/feb-17.webp"),
];

/** Upper-case long date with a two-digit day, e.g. "JUNE 01, 2026" (as the design sets it). */
export function formatPostDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const month = new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-US", { month: "long", timeZone: "UTC" });
  return `${month.toUpperCase()} ${String(d).padStart(2, "0")}, ${y}`;
}
