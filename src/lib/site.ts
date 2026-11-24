export const navLinks = [
  { label: "The Good Stuff", href: "/the-good-stuff" },
  { label: "Succulent", href: "/succulent" },
  { label: "What’s Pouring?", href: "/whats-pouring" },
  { label: "Agave Culture", href: "/agave-culture" },
  { label: "Contact", href: "/contact" },
] as const;

export const contact = {
  email: "info@succulent-spirits.com",
  phone: "+31638861791",
  address: ["P.O. Box 51007, 1007 EA Amsterdam,", "The Netherlands"],
  instagram: "https://www.instagram.com/succulentspirits/",
};

/** Routes whose first screen is a dark photo/video, so the navbar must be cream. */
export const darkHeroRoutes = ["/", "/succulent"];
