"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export const AGE_KEY = "ss-age-ok";

/** Runs before first paint so returning visitors never see the gate. */
export const ageGateBootScript = `try{if(localStorage.getItem("${AGE_KEY}")==="1")document.documentElement.setAttribute("data-age-ok","1")}catch(e){}`;

export default function AgeGate() {
  const [denied, setDenied] = useState(false);

  const confirm = () => {
    try {
      localStorage.setItem(AGE_KEY, "1");
    } catch {
      /* private mode: gate simply shows again next visit */
    }
    document.documentElement.setAttribute("data-age-ok", "1");
  };

  return (
    <div
      className="age-gate fixed inset-0 z-[100] flex items-center justify-center bg-brand-black/60 px-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Age verification"
    >
      <div className="relative w-full max-w-[520px]">
        <div className="absolute -top-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 bg-brand-black px-4 py-2 text-brand-cream">
          <span aria-hidden className="logo-mask block h-[14px] w-[14px]" />
          <span className="font-mono text-[11px]">Succulent Spirits &amp; Co.</span>
        </div>

        <div className="bg-brand-green px-8 pb-10 pt-14 text-brand-cream md:px-12">
          {denied ? (
            <div className="text-center">
              <h2 className="font-display text-[34px] uppercase leading-[0.9] md:text-[44px]">
                Come back when you’re of legal drinking age
              </h2>
              <p className="mt-6 font-mono text-[12px] leading-[1.4]">
                You cannot access this site. Please drink responsibly.
              </p>
              <button
                type="button"
                onClick={() => setDenied(false)}
                className="mt-8 font-mono text-[12px] underline underline-offset-4 hover:text-brand-orange"
              >
                Go back
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-center font-display text-[40px] uppercase leading-[0.9] md:text-[56px]">
                A space carved
                <br />
                for agave
              </h2>
              <div className="mt-6 flex justify-between font-mono text-[11px] leading-[1.35] md:text-[12px]">
                <p>
                  by Land, Time,
                  <br />
                  and People.
                </p>
                <p className="text-right">
                  Respect it,
                  <br />
                  savor it responsibly
                </p>
              </div>

              <p className="mt-8 text-center font-heading text-[32px] md:text-[42px]">Are you over 18?</p>

              <div className="mt-6 flex justify-center gap-6">
                <button
                  type="button"
                  onClick={confirm}
                  className={cn(
                    "pixel-tag bg-brand-orange px-10 py-3 font-heading text-[26px] text-brand-black",
                    "transition-transform hover:-translate-y-0.5",
                  )}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setDenied(true)}
                  className={cn(
                    "pixel-tag bg-brand-orange px-10 py-3 font-heading text-[26px] text-brand-black",
                    "transition-transform hover:-translate-y-0.5",
                  )}
                >
                  No
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
