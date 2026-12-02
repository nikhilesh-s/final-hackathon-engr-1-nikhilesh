// WCAG contrast check. Edit PAIRS to match the app's real colors.
// large: true => 3:1 threshold (18pt+ or 14pt bold), else 4.5:1.
const PAIRS = [
  // Real colors from app/globals.css tokens as used in components/*.tsx and app/*.tsx (Dec 1 redesign).
  { name: "ink on page", fg: "#14262B", bg: "#FBF8F3" },
  { name: "ink on white surface", fg: "#14262B", bg: "#FFFFFF" },
  { name: "ink on peach (I'm OK, amber status)", fg: "#14262B", bg: "#FFC293" },
  { name: "ink on peach-soft (check-in, amber chip)", fg: "#14262B", bg: "#FFE6D2" },
  { name: "ink on mint (time card, all good)", fg: "#14262B", bg: "#A4E3C7" },
  { name: "ink on mint-soft (answered chip)", fg: "#14262B", bg: "#DDF4EA" },
  { name: "ink on sky (medicine, reminding)", fg: "#14262B", bg: "#C9E4F2" },
  { name: "ink on butter (meal)", fg: "#14262B", bg: "#F8E3A3" },
  { name: "ink on sunken (upcoming chip, inputs)", fg: "#14262B", bg: "#F3EEE6" },
  { name: "ink-soft on page", fg: "#3D5257", bg: "#FBF8F3" },
  { name: "ink-soft on white", fg: "#3D5257", bg: "#FFFFFF" },
  { name: "ink-soft on peach", fg: "#3D5257", bg: "#FFC293" },
  { name: "ink-soft on peach-soft", fg: "#3D5257", bg: "#FFE6D2" },
  { name: "ink-soft on mint", fg: "#3D5257", bg: "#A4E3C7" },
  { name: "ink-soft on mint-soft", fg: "#3D5257", bg: "#DDF4EA" },
  { name: "ink-soft on sky", fg: "#3D5257", bg: "#C9E4F2" },
  { name: "ink-soft on butter", fg: "#3D5257", bg: "#F8E3A3" },
  { name: "ink-soft on sunken (placeholder)", fg: "#3D5257", bg: "#F3EEE6" },
  { name: "white on teal (primary pills)", fg: "#FFFFFF", bg: "#1F5A55" },
  { name: "teal on white (CTA arrow disc)", fg: "#1F5A55", bg: "#FFFFFF" },
  { name: "white on ink (demo bar, toast)", fg: "#FFFFFF", bg: "#14262B" },
  { name: "white on ink-raised (bar buttons)", fg: "#FFFFFF", bg: "#2C3C40" },
  { name: "white on ink-raised hover", fg: "#FFFFFF", bg: "#384A4E" },
  { name: "ink-mist on ink (bar status)", fg: "#C9D6D4", bg: "#14262B" },
  { name: "ink on mint (Play button)", fg: "#14262B", bg: "#A4E3C7" },
  { name: "white on alert (urgent hero, escalation)", fg: "#FFFFFF", bg: "#A8322A" },
  { name: "alert on white (urgent icon disc)", fg: "#A8322A", bg: "#FFFFFF" },
  { name: "alert-ink on alert-soft (urgent banner)", fg: "#7A1F17", bg: "#FBDCD6" },
  { name: "alert-ink on white (demo-only chip)", fg: "#7A1F17", bg: "#FFFFFF" },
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
