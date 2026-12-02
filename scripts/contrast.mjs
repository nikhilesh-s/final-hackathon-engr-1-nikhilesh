// WCAG contrast check. Edit PAIRS to match the app's real colors.
// large: true => 3:1 threshold (18pt+ or 14pt bold), else 4.5:1.
const PAIRS = [
  // Real colors extracted from components/*.tsx (Dec 1). Re-run if palette changes.
  { name: "blue text on pale blue", fg: "#1E3A8A", bg: "#DBEAFE" },
  { name: "dark red text on pale red", fg: "#7F1D1D", bg: "#FEE2E2" },
  { name: "brown text on pale amber", fg: "#78350F", bg: "#FEF3C7" },
  { name: "dark green text on pale green", fg: "#14532D", bg: "#DCFCE7" },
  { name: "ink on slate-100", fg: "#0F172A", bg: "#F1F5F9" },
  { name: "ink on white", fg: "#0F172A", bg: "#FFFFFF" },
  { name: "white on blue 1E3A8A", fg: "#FFFFFF", bg: "#1E3A8A" },
  { name: "white on blue 1D4E7A", fg: "#FFFFFF", bg: "#1D4E7A" },
  { name: "white on blue 1F4E79", fg: "#FFFFFF", bg: "#1F4E79" },
  { name: "white on red 9B2C2C", fg: "#FFFFFF", bg: "#9B2C2C" },
  { name: "white on teal 2D5A6B", fg: "#FFFFFF", bg: "#2D5A6B" },
  { name: "white on green 1F5F4A", fg: "#FFFFFF", bg: "#1F5F4A" },
  { name: "dark red on FDECEA", fg: "#5C1A1A", bg: "#FDECEA" },
  { name: "green on DDF0E6", fg: "#123D2E", bg: "#DDF0E6" },
  { name: "navy on E3EEF8", fg: "#0F2A40", bg: "#E3EEF8" },
  { name: "navy on EEF5FA", fg: "#14323F", bg: "#EEF5FA" },
  { name: "slate on white", fg: "#2E3D4B", bg: "#FFFFFF" },
  { name: "slate-blue on white", fg: "#2A4A63", bg: "#FFFFFF" },
  { name: "slate-blue on slate-100", fg: "#2A4A63", bg: "#F1F5F9" },
  { name: "blue 1D4E7A on white", fg: "#1D4E7A", bg: "#FFFFFF" },
];

const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (hex) => {
  const n = parseInt(hex.replace("#", ""), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => lin(v / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

let fail = 0;
console.log("pair".padEnd(34), "fg/bg".padEnd(18), "ratio".padEnd(7), "need", "result");
for (const p of PAIRS) {
  const r = ratio(p.fg, p.bg);
  const need = p.large ? 3 : 4.5;
  const ok = r >= need;
  if (!ok) fail++;
  console.log(p.name.padEnd(34), `${p.fg}/${p.bg}`.padEnd(18), r.toFixed(2).padEnd(7), String(need).padEnd(4), ok ? "PASS" : "FAIL");
}
process.exit(fail ? 1 : 0);
