"use client";

import { useState, type CSSProperties } from "react";
import { u } from "@/lib/u";

export const AGE_KEY = "ss-age-ok";

/** Runs before first paint so returning visitors never see the gate. */
export const ageGateBootScript = `try{if(localStorage.getItem("${AGE_KEY}")==="1")document.documentElement.setAttribute("data-age-ok","1")}catch(e){}`;

const CREAM = "#E8E2D4";

/** Orange pixel-edged button used for Yes / No (Figma "Hover Example"). */
function Sticker({ label, x, onClick }: { label: string; x: number; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group absolute top-0 block transition-transform duration-300 hover:-translate-y-1"
      style={{ left: u(x), width: u(193.2), height: u(60.3) }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/ui/sticker-age.svg" alt="" className="absolute inset-0 h-full w-full max-w-none" />
      <span
        className="absolute inset-0 flex items-center justify-center font-heading normal-case text-brand-black"
        style={{ fontSize: u(60), lineHeight: 0.9, paddingTop: u(6) }}
      >
        {label}
      </span>
    </button>
  );
}

/** Age verification (Figma "Age ID Pop-Up": 678px card over a blurred first screen). */
export default function AgeGate() {
  const [denied, setDenied] = useState(false);

  const confirm = () => {
    try {
      localStorage.setItem(AGE_KEY, "1");
    } catch {
      /* private mode: the gate simply shows again next visit */
    }
    document.documentElement.setAttribute("data-age-ok", "1");
  };

  return (
    <div
      className="age-gate fixed inset-0 z-[100] flex items-center justify-center bg-brand-black/20 backdrop-blur-[10px]"
      role="dialog"
      aria-modal="true"
      aria-label="Age verification"
    >
      <div
        className="relative [container-type:inline-size]"
        style={{ width: "min(92vw, 678px)", aspectRatio: "678 / 569", "--u": "calc(100cqw / 678)" } as CSSProperties}
      >
        {/* green card */}
        <div className="absolute inset-x-0 bottom-0 bg-brand-green" style={{ top: u(40) }} />

        {/* black tab with the logo */}
        <div className="absolute bg-brand-black" style={{ left: u(139), top: 0, width: u(401), height: u(79) }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/ui/logo-age-tab.svg"
            alt="Succulent Spirits & Co."
            className="absolute max-w-none"
            style={{ left: u(27), top: u(25), width: u(347), height: u(29.87) }}
          />
        </div>

        {/* content, vertically centred in the card */}
        <div
          className="absolute flex flex-col items-center justify-center text-brand-cream"
          style={{ left: u(66), top: u(40), width: u(545), height: u(529), paddingTop: u(20), gap: u(25) }}
        >
          {denied ? (
            <>
              <h2
                className="text-center font-display font-black uppercase"
                style={{ fontSize: u(60), lineHeight: 0.8, letterSpacing: u(-0.6), color: CREAM }}
              >
                Come back when you’re of legal drinking age
              </h2>
              <p className="text-center font-mono" style={{ fontSize: u(18), lineHeight: 1.2 }}>
                You cannot access this site.
                <br />
                Please drink responsibly.
              </p>
              <button
                type="button"
                onClick={() => setDenied(false)}
                className="font-heading normal-case underline underline-offset-4 transition-colors hover:text-brand-orange"
                style={{ fontSize: u(40), lineHeight: 0.9 }}
              >
                Go back
              </button>
            </>
          ) : (
            <>
              <h2
                className="w-full text-center font-display font-black uppercase"
                style={{ fontSize: u(75), lineHeight: 0.8, letterSpacing: u(-0.75), color: CREAM }}
              >
                A space carved for agave
              </h2>

              <div className="relative font-mono" style={{ width: u(379), height: u(81), fontSize: u(18), lineHeight: 1.2 }}>
                <p className="absolute left-0 top-0" style={{ width: u(176) }}>
                  by Land, Time, and People.
                </p>
                <p className="absolute right-0 text-right" style={{ top: u(38), width: u(379) }}>
                  respect it.
                  <br />
                  savor it responsibly.
                </p>
              </div>

              <div className="flex flex-col items-center" style={{ gap: u(20) }}>
                <p className="whitespace-nowrap font-heading normal-case" style={{ fontSize: u(70), lineHeight: 0.9 }}>
                  Are you over 18?
                </p>
                <div className="relative" style={{ width: u(417.5), height: u(60.3) }}>
                  <Sticker label="Yes" x={0} onClick={confirm} />
                  <Sticker label="No" x={224.25} onClick={() => setDenied(true)} />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
