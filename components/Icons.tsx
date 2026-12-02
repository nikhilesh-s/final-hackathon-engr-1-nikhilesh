import type { ReactNode } from "react";

// One inline icon set, one stroke weight. Always decorative: every icon sits next to a text label.
const Svg = ({ children, size = 28 }: { children: ReactNode; size?: number }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{children}</svg>
);
type P = { size?: number };

export const Heart = ({ size }: P) => <Svg size={size}><path d="M12 20.5s-7.5-4.7-7.5-10.4A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.7c0 5.7-7.5 10.4-7.5 10.4z" /></Svg>;
export const Pill = ({ size }: P) => <Svg size={size}><rect x="2.5" y="8.5" width="19" height="7" rx="3.5" transform="rotate(-45 12 12)" /><path d="M9.2 9.2l5.6 5.6" /></Svg>;
export const Fork = ({ size }: P) => <Svg size={size}><path d="M7 3v7.5a2 2 0 0 0 2 2V21M5 3v6M9 3v6M17.5 21V3c-2.4 1.4-3.2 4.8-3.2 8.2h3.2" /></Svg>;
export const Check = ({ size }: P) => <Svg size={size}><path d="M4.5 12.5l4.8 4.8L19.5 7" /></Svg>;
export const Clock = ({ size }: P) => <Svg size={size}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></Svg>;
export const Alert = ({ size }: P) => <Svg size={size}><path d="M10.3 4.2 2.8 17.5A2 2 0 0 0 4.5 20.5h15a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z" /><path d="M12 9.5v4M12 17h.01" /></Svg>;
export const Cross = ({ size }: P) => <Svg size={size}><path d="M7 7l10 10M17 7 7 17" /></Svg>;
export const Dot = ({ size }: P) => <Svg size={size}><circle cx="12" cy="12" r="6.5" /></Svg>;
export const Arrow = ({ size }: P) => <Svg size={size}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>;
export const Play = ({ size }: P) => <Svg size={size}><path d="M7.5 5.5v13l11-6.5z" fill="currentColor" /></Svg>;
export const Pause = ({ size }: P) => <Svg size={size}><path d="M8 5.5v13M16 5.5v13" /></Svg>;
export const Skip = ({ size }: P) => <Svg size={size}><path d="M5 6l7 6-7 6zM13 6l7 6-7 6z" /></Svg>;
export const Reset = ({ size }: P) => <Svg size={size}><path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5M4 4v4.5h4.5" /></Svg>;
export const Car = ({ size }: P) => <Svg size={size}><path d="M5 16.5V12l2-5h10l2 5v4.5M3.5 12h17M7 19.5v-3M17 19.5v-3M3.5 16.5h17" /></Svg>;
