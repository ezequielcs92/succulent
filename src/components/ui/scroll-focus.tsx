"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Keeps one `[data-focus-item]` descendant in focus: the one closest to the middle of the screen.
 * The rest are blurred and dimmed (styles in globals.css), after the designer's reference
 * (rendreo.webflow.io, services list). Without JS or with reduced motion everything stays sharp.
 */
export default function ScrollFocus({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = [...root.querySelectorAll<HTMLElement>("[data-focus-item]")];
    let frame = 0;

    const update = () => {
      frame = 0;
      const middle = window.innerHeight / 2;
      const distances = items.map((el) => {
        const box = el.getBoundingClientRect();
        return Math.abs(box.top + box.height / 2 - middle);
      });
      const nearest = distances.indexOf(Math.min(...distances));
      items.forEach((el, i) => {
        el.dataset.focus = i === nearest ? "on" : "off";
      });
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
