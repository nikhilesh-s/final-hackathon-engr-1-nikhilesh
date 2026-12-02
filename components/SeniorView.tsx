"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useStore, actions } from "@/lib/store";
import { getStatus, dueMeds, dueMeal, openSlot, fmtTime, checkInSlots, MEAL_TIMES } from "@/lib/escalation";
import type { MealSlot } from "@/lib/types";
import { Heart, Pill, Fork, Check, Clock, Arrow } from "./Icons";

// Contrast (WCAG, see scripts/contrast.mjs): ink #14262B on peach 10.0:1, mint 10.7:1, sky 11.8:1,
// butter 12.3:1, peach-soft 13.0:1; white on teal #1F5A55 7.9:1; white on ink 15.7:1.
const ring = "focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-ink";
const pill = `press flex min-h-[3.2rem] w-full items-center justify-center gap-3 rounded-full bg-teal px-6 text-[1.2rem] font-bold text-white ${ring}`;
const iconDisc = "grid size-[2.6rem] shrink-0 place-items-center rounded-full bg-white text-ink";
const at = (i: number) => ({ "--i": i }) as CSSProperties;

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
    <main className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col gap-4 bg-page px-4 pb-6 pt-5 text-ink">
      <header className="rise flex items-center gap-3" style={at(0)}>
        <span aria-hidden="true" className="grid size-[2.8rem] shrink-0 place-items-center rounded-full bg-peach text-[1.3rem] font-extrabold">
          {st.seniorName.charAt(0)}
        </span>
        <h1 className="text-[1.5rem] font-extrabold">Hello, {st.seniorName}</h1>
      </header>

      <section aria-label="Time and next check-in" className="rise rounded-[30px] bg-mint p-5" style={at(1)}>
        <p className="text-[1rem] font-semibold text-ink-soft">The time now</p>
        <p className="tabular mt-1 text-[3.1rem] font-extrabold leading-none tracking-[-0.035em]" aria-live="polite">
          {fmtTime(st.now)}
        </p>
        <p className="mt-4 flex items-center gap-3 rounded-[20px] bg-mint-soft px-4 py-3 text-[1.05rem] font-semibold leading-snug">
          <Clock />
          {next === undefined ? "No more check-ins today." : `I will ask how you are at ${fmtTime(next)}.`}
        </p>
      </section>

      <div className="flex flex-1 flex-col gap-4" aria-live="polite">
        {doses.map((d) => (
          <section key={d.medId + d.dueAt} aria-label={`Medicine reminder: ${d.name}`}
            className="rise w-full rounded-[30px] bg-sky p-5 shadow-soft">
            <p className="flex items-center gap-3 text-[1.3rem] font-extrabold leading-tight">
              <span className={iconDisc}><Pill /></span>Time for your medicine
            </p>
            <p className="mt-3 text-[1.15rem] font-semibold">{d.name}, {d.dose}</p>
            <p className="text-[1rem] text-ink-soft">Due at {fmtTime(d.dueAt)}</p>
            <button onClick={() => pop(() => actions.takeMed(d.medId, d.dueAt))}
              aria-label={`Took it: ${d.name} ${d.dose}`} className={`${pill} mt-4`}><Check />Took it</button>
          </section>
        ))}

        {asking && (
          <section aria-label="Check-in" className="rise w-full rounded-[30px] border-2 border-peach bg-peach-soft p-5 shadow-soft">
            <p className="text-[1.6rem] font-extrabold">Are you OK?</p>
            <p className="mt-1 text-[1rem] text-ink-soft">One tap lets {st.caretakerName} know.</p>
            <button onClick={() => pop(actions.imOk)} aria-label="Yes, I am OK" className={`${pill} mt-4`}>
              <Heart />Yes, I&apos;m OK
            </button>
          </section>
        )}

        {thanks && (
          <p role="status" className="pop flex items-center gap-3 self-center rounded-full bg-ink py-2 pl-2 pr-6 text-[1.15rem] font-bold text-white shadow-lift">
            <span className="grid size-[2.2rem] place-items-center rounded-full bg-mint text-ink"><Check size={24} /></span>
            Thank you, {st.seniorName}
          </p>
        )}
      </div>

      <nav aria-label="Your choices" className="flex flex-col gap-3">
        <button onClick={() => pop(actions.imOk)} aria-label="I'm OK" style={at(2)}
          className={`rise press flex min-h-[5.6rem] w-full items-center gap-4 rounded-[32px] bg-peach p-4 pl-5 text-left ${ring}`}>
          <span className={`${iconDisc} size-[3rem]`}><Heart size={30} /></span>
          <span className="text-[2rem] font-extrabold tracking-[-0.03em]">I&apos;m OK</span>
          <span aria-hidden="true" className="ml-auto grid size-[2.8rem] place-items-center rounded-full bg-ink text-white">
            <Arrow size={26} />
          </span>
        </button>
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => pop(() => doses[0] ? actions.takeMed(doses[0].medId, doses[0].dueAt) : undefined)}
            aria-label="Took my medicine" style={at(3)}
            className={`rise press flex min-h-[8rem] flex-col items-start justify-between gap-3 rounded-[28px] bg-sky p-4 text-left ${ring}`}>
            <span className={iconDisc}><Pill /></span>
            <span className="text-[1.2rem] font-extrabold leading-tight">Took my medicine</span>
          </button>
          <button onClick={() => pop(() => actions.ate(mealSlot))} aria-label="I ate" style={at(4)}
            className={`rise press flex min-h-[8rem] flex-col items-start justify-between gap-3 rounded-[28px] bg-butter p-4 text-left ${ring}`}>
            <span className={iconDisc}><Fork /></span>
            <span className="text-[1.2rem] font-extrabold leading-tight">I ate</span>
          </button>
        </div>
      </nav>
    </main>
  );
}
