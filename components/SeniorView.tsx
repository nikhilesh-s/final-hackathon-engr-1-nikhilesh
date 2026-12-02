"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useStore, actions } from "@/lib/store";
import { getStatus, dueMeds, dueMeal, openSlot, fmtTime, checkInSlots, MEAL_TIMES } from "@/lib/escalation";
import type { MealSlot } from "@/lib/types";

// Contrast (WCAG): ink #14323F on #EEF5FA = 11:1; white on #1F5F4A = 7.9:1; white on #1F4E79 = 8.6:1;
// white on #2D5A6B = 7.2:1; #5C1A1A on #FDECEA = 10:1; #0F2A40 on #E3EEF8 = 12:1.
const ring = "focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#14323F]";
const big = `flex min-h-16 w-full items-center gap-4 rounded-2xl px-5 text-2xl font-bold text-white active:scale-[0.98] ${ring}`;

const Svg = ({ children }: { children: ReactNode }) => (
  <svg aria-hidden="true" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{children}</svg>
);
const Heart = () => <Svg><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" /></Svg>;
const Pill = () => <Svg><rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-45 12 12)" /><path d="M9.5 9.5l5 5" /></Svg>;
const Fork = () => <Svg><path d="M7 3v7a2 2 0 0 0 2 2v9M5 3v6M9 3v6M17 21V3c-2.5 1.5-3 5-3 8h3" /></Svg>;
const Check = () => <Svg><path d="M4 12.5l5 5L20 6.5" /></Svg>;

export default function SeniorView() {
  const st = useStore();
  const [thanks, setThanks] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const pop = (f: () => void) => {
    f();
    setThanks(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setThanks(false), 3000);
  };

  const { level } = getStatus(st);
  const doses = dueMeds(st);
  const asking = openSlot(st) !== null && level >= 1;
  const next = checkInSlots().find((t) => t > st.now);
  const slots = Object.keys(MEAL_TIMES) as MealSlot[];
  const mealSlot =
    dueMeal(st) ?? slots.find((k) => MEAL_TIMES[k] <= st.now && !st.meals.some((m) => m.slot === k)) ?? slots[slots.length - 1];

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col gap-5 bg-[#EEF5FA] px-4 py-6 text-xl text-[#14323F]">
      <header>
        <h1 className="text-3xl font-bold">Hello, {st.seniorName}</h1>
        <p className="mt-2 text-2xl font-semibold" aria-live="polite">{fmtTime(st.now)}</p>
        <p>{next === undefined ? "No more check-ins today." : `I will ask how you are at ${fmtTime(next)}.`}</p>
      </header>

      <div className="flex flex-1 flex-col gap-4" aria-live="polite">
        {doses.map((d) => (
          <section key={d.medId + d.dueAt} aria-label={`Medicine reminder: ${d.name}`}
            className="w-full rounded-2xl border-4 border-[#1F4E79] bg-[#E3EEF8] p-4 text-[#0F2A40]">
            <p className="flex items-center gap-3 text-2xl font-bold"><Pill />Time for your medicine</p>
            <p className="mt-1 text-2xl">{d.name}, {d.dose} (due {fmtTime(d.dueAt)})</p>
            <button onClick={() => pop(() => actions.takeMed(d.medId, d.dueAt))}
              aria-label={`Took it: ${d.name} ${d.dose}`}
              className={`${big} mt-3 justify-center bg-[#1F4E79]`}><Check />Took it</button>
          </section>
        ))}

        {asking && (
          <section aria-label="Check-in" className="w-full rounded-2xl border-4 border-[#9B2C2C] bg-[#FDECEA] p-4 text-[#5C1A1A]">
            <p className="text-2xl font-bold">Are you OK?</p>
            <button onClick={() => pop(actions.imOk)} aria-label="Yes, I am OK"
              className={`${big} mt-3 justify-center bg-[#9B2C2C]`}><Heart />Yes, I&apos;m OK</button>
          </section>
        )}

        {thanks && (
          <p role="status" className="animate-[pop_.25s_ease-out] rounded-2xl bg-[#DDF0E6] p-4 text-center text-2xl font-bold text-[#123D2E]">
            <span className="inline-flex items-center gap-2"><Check />Thank you, {st.seniorName}</span>
          </p>
        )}
      </div>

      <nav aria-label="Your choices" className="flex flex-col gap-3">
        <button onClick={() => pop(actions.imOk)} aria-label="I'm OK" className={`${big} bg-[#1F5F4A]`}><Heart />I&apos;m OK</button>
        <button onClick={() => pop(() => doses[0] ? actions.takeMed(doses[0].medId, doses[0].dueAt) : undefined)}
          aria-label="Took my medicine" className={`${big} bg-[#1F4E79]`}><Pill />Took my medicine</button>
        <button onClick={() => pop(() => actions.ate(mealSlot))} aria-label="I ate" className={`${big} bg-[#2D5A6B]`}><Fork />I ate</button>
      </nav>
      <style>{`@keyframes pop{from{transform:scale(.9);opacity:0}to{transform:scale(1);opacity:1}}`}</style>
    </main>
  );
}
