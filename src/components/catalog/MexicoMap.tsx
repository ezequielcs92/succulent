import { regionName } from "@/lib/admin/regions";
import { ICON_SIZE, MAP_BOX, MAP_VIEWBOX, MEXICO_STATES } from "@/lib/mexico-map";
import { u } from "@/lib/u";

/** Gap between a state's agave icon and its name, as the Mal Bien map sets it. */
const LABEL_GAP = 30.4;

/**
 * Map of Mexico from the Brand template: textured base (static image) with the brand's states in
 * full Agave Green, each with the white agave icon and its name. Positions come from the Figma map.
 */
export function MexicoMap({ regions, scale = 1 }: { regions: string[]; scale?: number }) {
  const [W, H] = MAP_BOX;
  const marked = regions.filter((r) => MEXICO_STATES[r]);
  const s = (n: number) => u(n * scale);
  return (
    <div className="relative shrink-0" style={{ width: s(W), height: s(H) }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/map/mexico-base.webp" alt="Map of Mexico" className="absolute inset-0 h-full w-full max-w-none" />
      <svg className="absolute inset-0 h-full w-full" viewBox={MAP_VIEWBOX} preserveAspectRatio="none" aria-hidden>
        {marked.map((r) => (
          <path key={r} d={MEXICO_STATES[r].d} fill="#646D52" />
        ))}
      </svg>
      {marked.map((r) => {
        const st = MEXICO_STATES[r];
        const [cx, cy] = st.anchor;
        const [iw, ih] = ICON_SIZE;
        const name = regionName(r);
        return (
          <div key={r}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/map/agave-icon.svg"
              alt=""
              className="absolute max-w-none"
              style={{ left: s(cx - iw / 2), top: s(cy - ih / 2), width: s(iw), height: s(ih) }}
            />
            <span
              className="absolute whitespace-nowrap font-mono"
              style={{
                fontSize: s(14),
                lineHeight: 1,
                ...(st.label
                  ? { left: s(st.label[0]), top: s(st.label[1]) }
                  : { left: s(cx), top: s(cy + ih / 2 + LABEL_GAP), transform: "translateX(-50%)" }),
              }}
            >
              {name}
            </span>
          </div>
        );
      })}
    </div>
  );
}
