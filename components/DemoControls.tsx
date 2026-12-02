"use client";
import { actions, useStore } from "@/lib/store";
import { getStatus, fmtTime, DAY_START, SLOT_LEN, CARETAKER_AFTER_MISSES } from "@/lib/escalation";

const SPEEDS = [
  { v: 5, label: "1 hour in 12 s" },
  { v: 15, label: "15 min per second" },
  { v: 60, label: "60 min per second" },
];
// Third slot closes at DAY_START + 3 * SLOT_LEN; a senior who never taps is then at level 2.
const MISSED_AT = DAY_START + CARETAKER_AFTER_MISSES * SLOT_LEN;

const btn =
  "min-h-14 rounded-xl border-2 border-[#1d4e7a] bg-white px-4 text-lg font-semibold text-[#1d4e7a]";

export default function DemoControls() {
  const st = useStore();
  const s = getStatus(st);
  return (
    <section aria-label="Demo controls" className="rounded-2xl border border-[#c5d3de] bg-white p-4">
      <div className="flex flex-wrap items-center gap-3">
        <p className="mr-2 text-2xl font-bold" aria-label={`Simulated time ${fmtTime(st.now)}`}>
          {fmtTime(st.now)}
        </p>
        <button
          type="button"
          className={`${btn} min-w-28 !bg-[#1d4e7a] !text-white`}
          aria-label={st.running ? "Pause the simulated clock" : "Play the simulated clock"}
          onClick={() => actions.setRunning(!st.running)}
        >
          {st.running ? "Pause" : "Play"}
        </button>
        <label className="flex items-center gap-2">
          <span>Speed</span>
          <select
            className="min-h-14 rounded-xl border-2 border-[#1d4e7a] bg-white px-3 text-lg"
            value={st.speed}
            aria-label="Clock speed"
            onChange={(e) => actions.setSpeed(Number(e.target.value))}
          >
            {SPEEDS.map((o) => (
              <option key={o.v} value={o.v}>{o.label}</option>
            ))}
          </select>
        </label>
        <button type="button" className={btn} aria-label="Skip forward one hour" onClick={() => actions.jump(60)}>
          Skip +1 hour
        </button>
        <button
          type="button"
          className={btn}
          aria-label="Skip to three missed check-ins"
          onClick={() => actions.jump(Math.max(0, MISSED_AT - st.now))}
        >
          Skip to 3 missed check-ins
        </button>
        <button type="button" className={btn} aria-label="Reset the demo" onClick={() => actions.reset()}>
          Reset
        </button>
      </div>
      <p className="mt-3 font-semibold" role="status" aria-live="polite">
        Status: {s.label}. Missed in a row: {s.missedInARow}. Minutes since last response: {s.minutesSinceResponse}.
      </p>
    </section>
  );
}
