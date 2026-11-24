import Link from "next/link";
import { navLinks, contact } from "@/lib/site";

const Footer = () => {
  const col1 = [navLinks[0], navLinks[1], navLinks[2]];
  const col2 = [navLinks[3], navLinks[4]];

  return (
    <footer className="bg-brand-cream text-brand-black">
      <div className="mx-auto max-w-[1512px] px-6 pb-8 pt-16 md:px-10 md:pt-24 xl:px-16">
        <div className="flex items-center gap-3">
          <span aria-hidden className="logo-mask block h-[22px] w-[22px]" />
          <span className="font-mono text-[16px] md:text-[18px]">Succulent Spirits &amp; Co.</span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-10 font-mono text-[10px] uppercase md:grid-cols-[1fr_1fr] md:text-[11px]">
          <div>
            <p className="mb-4">Menu</p>
            <div className="grid grid-cols-2 gap-x-10 gap-y-3 md:max-w-[340px]">
              <ul className="space-y-3">
                {col1.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-brand-orange">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-3">
                {col2.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-brand-orange">
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-brand-orange">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:justify-self-end md:text-left">
            <p className="mb-4">Contact</p>
            <ul className="space-y-3 normal-case">
              <li>
                <a href={`mailto:${contact.email}`} className="hover:text-brand-orange">
                  {contact.email}
                </a>
              </li>
              <li>{contact.phone}</li>
              <li>
                {contact.address[0]}
                <br className="md:hidden" /> {contact.address[1]}
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-14 font-display text-[clamp(26px,6.3vw,96px)] uppercase leading-[0.85] tracking-[-0.01em] md:mt-20">
          Purveyors of the good stuff
        </p>

        <div className="mt-4 flex flex-col gap-2 font-mono text-[9px] md:flex-row md:justify-between md:text-[10px]">
          <span>Succulent Spirits &amp; Co. 2026 © All rights reserved.</span>
          <span className="flex gap-6">
            <Link href="/cookie-policy" className="hover:text-brand-orange">
              Cookie Policy
            </Link>
            <Link href="/privacy-policy" className="hover:text-brand-orange">
              Privacy Policy
            </Link>
          </span>
        </div>

        <hr className="mt-3 border-brand-black/40" />

        <div className="mt-3 space-y-1 font-mono text-[8px] leading-[1.4] md:text-[9px]">
          <p>Alcohol abuse is dangerous to health.</p>
          <p>Pregnant women should not consume alcoholic beverages due to the risk of birth defects.</p>
          <p>
            This website and our products are intended only for adults of legal drinking age. Please comply with the laws
            applicable in your country.
          </p>
          <p>Don’t drink and drive. For more information: drinkaware.ie</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
