/**
 * Figma px -> scaled CSS length. Only valid inside a <Canvas> (or any element that defines `--u`).
 * Lives outside the "use client" canvas module so server components can call it too.
 */
export const u = (n: number) => `calc(${n} * var(--u))`;

/** Black -> grey wash the designer puts over most photographs. */
export const PHOTO_WASH = "linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(102,102,102,0.2) 36%)";
