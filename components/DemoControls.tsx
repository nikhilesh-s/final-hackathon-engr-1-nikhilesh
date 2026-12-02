"use client";
import { actions, useStore } from "@/lib/store";
import { getStatus, fmtTime, DAY_START, SLOT_LEN, CARETAKER_AFTER_MISSES } from "@/lib/escalation";
import { Pause, Play, Reset, Skip } from "./Icons";

const SPEEDS = [
  { v: 5, label: "1 hour in 12 s", short: "1 h / 12 s" },
  { v: 15, label: "15 min per second", short: "15 min / s" },
  { v: 60, label: "60 min per second", short: "1 h / s" },
];
// Third slot closes at DAY_START + 3 * SLOT_LEN; a senior who never taps is then at level 2.
const MISSED_AT = DAY_START + CARETAKER_AFTER_MISSES * SLOT_LEN;

// On the dark bar: white on #2C3C40 11.5:1, mint on ink 10.7:1, ink-mist on ink 10.5:1.
const ring = "focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-mint";
const ghost = `press inline-flex min-h-[2.8rem] items-center gap-2 rounded-full bg-ink-raised px-3.5 text-[0.85rem] font-bold text-white hover:bg-[#384a4e] ${ring}`;
const DOT = { green: "bg-mint", blue: "bg-sky", amber: "bg-peach", red: "bg-alert-soft" } as const;

export default function DemoControls() {
  const st = useStore();
  const s = getStatus(st);
  return (
    <section aria-label="Demo controls"
      className="rise sticky top-3 z-10 rounded-[30px] bg-ink p-3 text-white shadow-lift sm:rounded-[34px] sm:p-3.5">
      <div className="flex flex-wrap items-center gap-2.5">
        <p className="tabular px-2.5 text-[1.45rem] font-extrabold leading-none tracking-[-0.03em]" aria-label={`Simulated time ${fmtTime(st.now)}`}>
          {fmtTime(st.now)}
        </p>
        <button
          type="button"
          className={`press inline-flex min-h-[2.8rem] min-w-[6rem] items-center justify-center gap-2 rounded-full bg-mint px-4 text-[0.95rem] font-extrabold text-ink ${ring}`}
          aria-label={st.running ? "Pause the simulated clock" : "Play the simulated clock"}
          onClick={() => actions.setRunning(!st.running)}
        >
          {st.running ? <Pause size={22} /> : <Play size={22} />}
          {st.running ? "Pause" : "Play"}
        </button>
        <div role="group" aria-label="Clock speed" className="flex rounded-full bg-ink-raised p-[3px]">
          {SPEEDS.map((o) => (
            <button key={o.v} type="button" aria-pressed={st.speed === o.v} aria-label={`Clock speed: ${o.label}`}
              onClick={() => actions.setSpeed(o.v)}
              className={`tabular min-h-[2.8rem] rounded-full px-3 text-[0.85rem] font-bold transition-colors duration-200 ${ring} ${
                st.speed === o.v ? "bg-white text-ink" : "text-white hover:bg-[#384a4e]"
              }`}>
              {o.short}
            </button>
          ))}
        </div>
        <button type="button" className={ghost} aria-label="Skip forward one hour" onClick={() => actions.jump(60)}>
          <Skip size={20} />Skip +1 hour
        </button>
        <button type="button" className={ghost} aria-label="Skip to three missed check-ins"
          onClick={() => actions.jump(Math.max(0, MISSED_AT - st.now))}>
          <Skip size={20} />Skip to 3 missed check-ins
        </button>
        <button type="button" className={ghost} aria-label="Reset the demo" onClick={() => actions.reset()}>
          <Reset size={20} />Reset
        </button>
      </div>
      <p className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 px-3 pb-1 text-[0.85rem] text-ink-mist" role="status" aria-live="polite">
        <span className="inline-flex items-center gap-2 font-bold text-white">
          <span aria-hidden="true" className={`size-2.5 rounded-full ${DOT[s.color]}`} />Status: {s.label}
        </span>
        <span>Missed in a row: {s.missedInARow}</span>
        <span>Minutes since last response: {Math.max(0, s.minutesSinceResponse)}</span>
      </p>
    </section>
  );
}
