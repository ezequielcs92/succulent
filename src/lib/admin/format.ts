/** "2026-06-01" → "01/06/2026" */
export function fechaCorta(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split("-");
  return `${d}/${m}/${y}`;
}

export const categoryLabel: Record<string, string> = {
  mezcal: "Mezcal",
  tequila: "Tequila",
  other: "Other Spirits",
};
