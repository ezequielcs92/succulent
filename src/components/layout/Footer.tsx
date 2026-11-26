import Link from "next/link";
import { Canvas } from "@/components/ui/canvas";
import { contact, navLinks } from "@/lib/site";
import { u } from "@/lib/u";

const menuA = [navLinks[0], navLinks[1], navLinks[2]];
const menuB = [navLinks[3], navLinks[4]];

const legal = [
  "Alcohol abuse is dangerous to health.",
  "Pregnant women should not consume alcoholic beverages due to the risk of birth defects.",
  "This website and our products are intended only for adults of legal drinking age. Please comply with the laws applicable in your country.",
];

/** Menu list: one blank line (1.2em) between entries, exactly as the design sets it. */
function MenuList({ items, fs, extra }: { items: readonly { label: string; href: string }[]; fs: number; extra?: React.ReactNode }) {
  return (
    <ul className="font-mono uppercase" style={{ fontSize: u(fs), lineHeight: 1.2, display: "flex", flexDirection: "column", gap: u(fs * 1.2) }}>
      {items.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="transition-colors hover:text-brand-orange">
            {l.label.replace("’", "'")}
          </Link>
        </li>
      ))}
      {extra}
    </ul>
  );
}

function Instagram() {
  return (
    <li>
      <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-brand-orange">
        Instagram
      </a>
    </li>
  );
}

function Legal({ fs }: { fs: number }) {
  return (
    <div className="font-mono" style={{ fontSize: u(fs), lineHeight: 1.2, display: "flex", flexDirection: "column", gap: u(fs * 1.2) }}>
      {legal.map((t) => (
        <p key={t}>{t}</p>
      ))}
      <p>
        Don’t drink and drive. For more information:{" "}
        <a href="https://www.drinkaware.ie" target="_blank" rel="noopener noreferrer" className="underline">
          drinkaware.ie
        </a>
      </p>
    </div>
  );
}

const Footer = () => (
  <footer className="bg-brand-cream text-brand-black">
    {/* Desktop — 1512 x 650 frame */}
    <div className="hidden lg:block">
      <Canvas w={1512} h={650}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/ui/logo-footer.svg" alt="Succulent Spirits & Co." className="absolute max-w-none" style={{ left: u(127), top: u(32), width: u(491), height: u(42.26) }} />

        <div className="absolute font-mono uppercase" style={{ left: u(128), top: u(124), fontSize: u(20), lineHeight: 1.2 }}>
          Menu
        </div>
        <div className="absolute" style={{ left: u(128), top: u(172) }}>
          <MenuList items={menuA} fs={16} />
        </div>
        <div className="absolute" style={{ left: u(366), top: u(172) }}>
          <MenuList items={menuB} fs={16} extra={<Instagram />} />
        </div>

        <div className="absolute font-mono" style={{ left: u(894), top: u(124), width: u(490) }}>
          <p className="uppercase" style={{ fontSize: u(20), lineHeight: 1.2 }}>
            Contact
          </p>
          <div style={{ marginTop: u(24), fontSize: u(16), lineHeight: 1.2, display: "flex", flexDirection: "column", gap: u(19.2) }}>
            <a href={`mailto:${contact.email}`} className="transition-colors hover:text-brand-orange">
              {contact.email}
            </a>
            <a href={`tel:${contact.phone}`} className="transition-colors hover:text-brand-orange">
              {contact.phone}
            </a>
            <p>{contact.address.join(" ")}</p>
          </div>
        </div>

        {/* bottom/gap tuned 1-2px against the Figma render (pixel diff) */}
        <div className="absolute flex flex-col" style={{ left: u(128), bottom: u(31.74), width: u(1256), gap: u(30) }}>
          <p className="whitespace-nowrap font-display font-black uppercase" style={{ fontSize: u(95.5), lineHeight: 0.8, letterSpacing: u(-0.955), marginBottom: u(-2) }}>
            Purveyors of the good stuff
          </p>
          <div className="flex items-center justify-between font-mono" style={{ fontSize: u(14), lineHeight: 1.2 }}>
            <p>Succulent Spirits &amp; Co. 2026 © All rights reserved.</p>
            <p className="flex" style={{ gap: u(30) }}>
              <Link href="/cookie-policy" className="transition-colors hover:text-brand-orange">
                Cookie Policy
              </Link>
              <Link href="/privacy-policy" className="transition-colors hover:text-brand-orange">
                Privacy Policy
              </Link>
            </p>
          </div>
          {/* the Figma rule has no height of its own: its 1px stroke hangs above the box */}
          <div style={{ height: 0 }}>
            <div style={{ height: 1, background: "#1C1C1B", transform: "translateY(-1px)" }} />
          </div>
          <Legal fs={12} />
        </div>
      </Canvas>
    </div>

    {/* Mobile — 393 x 932 frame */}
    <div className="lg:hidden">
      <Canvas w={393} h={932} maxW={560}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/ui/logo-footer.svg" alt="Succulent Spirits & Co." className="absolute max-w-none" style={{ left: u(34), top: u(32), width: u(325), height: u(28) }} />

        <div className="absolute flex flex-col items-center text-center" style={{ left: u(19), top: u(100), width: u(356), gap: u(40) }}>
          <div className="flex flex-col items-center font-mono" style={{ gap: u(25), width: u(325) }}>
            {/* Figma: fixed 238px block, links start 47px below the MENU label */}
            <div className="flex w-full flex-col items-center" style={{ height: u(238) }}>
              <p className="uppercase" style={{ fontSize: u(18), lineHeight: 1.2 }}>
                Menu
              </p>
              <div className="flex flex-col items-center" style={{ marginTop: u(47 - 21.6), gap: u(20) }}>
                <MenuList items={menuA} fs={14} />
                <MenuList items={menuB} fs={14} extra={<Instagram />} />
              </div>
            </div>
            <div className="flex flex-col items-center" style={{ gap: u(25) }}>
              <p className="uppercase" style={{ fontSize: u(18), lineHeight: 1.2 }}>
                Contact
              </p>
              <div style={{ fontSize: u(14), lineHeight: 1.2, display: "flex", flexDirection: "column", gap: u(16.8) }}>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <a href={`tel:${contact.phone}`}>{contact.phone}</a>
                <p>
                  {contact.address[0]}
                  <br />
                  {contact.address[1]}
                </p>
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col items-center font-mono" style={{ gap: u(30) }}>
            <p className="font-display font-black uppercase" style={{ fontSize: u(50), lineHeight: 0.8, letterSpacing: u(-0.5) }}>
              Purveyors of the good stuff
            </p>
            <div className="flex flex-col items-center" style={{ gap: u(20), lineHeight: 1.2 }}>
              <p style={{ fontSize: u(12) }}>
                Succulent Spirits &amp; Co. 2026 ©
                <br />
                <span style={{ fontSize: u(14) }}>All rights reserved.</span>
              </p>
              <p className="flex" style={{ gap: u(30), fontSize: u(12) }}>
                <Link href="/cookie-policy">Cookie Policy</Link>
                <Link href="/privacy-policy">Privacy Policy</Link>
              </p>
            </div>
            <div className="w-full" style={{ height: 1, background: "#1C1C1B" }} />
            <div className="w-full text-left">
              <Legal fs={10} />
            </div>
          </div>
        </div>
      </Canvas>
    </div>
  </footer>
);

export default Footer;
