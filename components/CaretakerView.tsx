"use client";
import { useState, type ReactNode } from "react";
import { useStore, actions } from "@/lib/store";
import { getStatus, dueMeds, missedMeals, checkInSlots, fmtTime, MEAL_TIMES, SLOT_LEN } from "@/lib/escalation";
import type { State, Status } from "@/lib/types";

const BADGE: Record<Status["color"], string> = {
  green: "bg-[#dcfce7] text-[#14532d] border-[#14532d]",
  blue: "bg-[#dbeafe] text-[#1e3a8a] border-[#1e3a8a]",
  amber: "bg-[#fef3c7] text-[#78350f] border-[#78350f]",
  red: "bg-[#fee2e2] text-[#7f1d1d] border-[#7f1d1d]",
};
const BTN =
  "min-h-14 px-5 rounded-xl border-2 border-[#1e3a8a] bg-[#1e3a8a] text-white font-semibold focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#0f172a]";
const BTN2 = BTN.replace("bg-[#1e3a8a] text-white", "bg-white text-[#1e3a8a]");
const FIELD =
  "min-h-14 px-3 rounded-xl border-2 border-[#475569] bg-white text-[#0f172a] focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#0f172a]";

const Card = ({ title, children }: { title: string; children: ReactNode }) => (
  <section aria-label={title} className="rounded-2xl bg-white border border-[#cbd5e1] p-5">
    <h2 className="text-[28px] font-bold mb-3">{title}</h2>
    {children}
  </section>
);

const Row = ({ label, tag, tone }: { label: string; tag: string; tone: Status["color"] }) => (
  <li className="flex items-center justify-between gap-3 min-h-14 py-2 border-b border-[#e2e8f0] last:border-0">
    <span>{label}</span>
    <span className={`px-3 py-1 rounded-full border font-semibold whitespace-nowrap ${BADGE[tone]}`}>{tag}</span>
  </li>
);

function AlertBanner({ st, status }: { st: State; status: Status }) {
  if (status.level < 2) return null;
  const last = st.responses.filter((r) => r <= st.now);
  const heard = last.length ? `last heard from ${st.seniorName} at ${fmtTime(Math.max(...last))}` : `no check-in from ${st.seniorName} today`;
  const tone = status.level === 3 ? "red" : "amber";
  return (
    <div role="alert" className={`rounded-2xl border-4 p-5 ${BADGE[tone]} ${status.acknowledged ? "" : "animate-pulse motion-reduce:animate-none"}`}>
      <p className="text-[28px] font-bold">{status.label}</p>
      <p className="mt-1">
        {status.missedInARow} check-ins missed in a row, {heard}.
        {status.acknowledged && ` ${st.caretakerName} acknowledged at ${fmtTime(st.ackedAt!)}.`}
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button className={BTN} onClick={actions.acknowledge} aria-label="Acknowledge alert">Acknowledge</button>
        <button className={BTN2} onClick={actions.acknowledge} aria-label="I'm on my way to the senior">I&apos;m on my way</button>
      </div>
    </div>
  );
}

function Escalation({ status }: { status: Status }) {
  if (status.level !== 3) return null;
  return (
    <div role="alert" className="rounded-2xl border-4 border-dashed border-[#7f1d1d] bg-[#fee2e2] text-[#7f1d1d] p-5">
      <h2 className="text-[28px] font-bold">Escalate to emergency services</h2>
      <p className="mt-1">
        No response for {Math.floor(status.minutesSinceResponse / 60)} hours and no one has acknowledged. In a real
        product this would offer to call emergency services.
      </p>
      <p className="mt-2 font-bold">DEMO ONLY: no real call is made.</p>
    </div>
  );
}

function Timeline({ st }: { st: State }) {
  return (
    <Card title="Check-ins today">
      <ul>
        {checkInSlots().map((s) => {
          const ok = st.responses.some((r) => r >= s && r < s + SLOT_LEN);
          const closed = st.now >= s + SLOT_LEN;
          return <Row key={s} label={fmtTime(s)} tag={ok ? "✓ Answered" : closed ? "Missed" : "Upcoming"} tone={ok ? "green" : closed ? "amber" : "blue"} />;
        })}
      </ul>
    </Card>
  );
}

function MedLog({ st }: { st: State }) {
  const doses = st.meds.flatMap((m) => m.times.map((t) => ({ m, t }))).sort((a, b) => a.t - b.t);
  const overdue = new Set(dueMeds(st).map((d) => d.medId + d.dueAt));
  return (
    <Card title="Medication log">
      {doses.length === 0 && <p>No medications set up.</p>}
      <ul>
        {doses.map(({ m, t }) => {
          const log = st.medLog.find((l) => l.medId === m.id && l.dueAt === t);
          const label = `${m.name} ${m.dose}, ${fmtTime(t)}`;
          return log ? <Row key={m.id + t} label={label} tag={`✓ Taken ${fmtTime(log.takenAt)}`} tone="green" />
            : <Row key={m.id + t} label={label} tag={overdue.has(m.id + t) ? "Due" : "Later"} tone={overdue.has(m.id + t) ? "amber" : "blue"} />;
        })}
      </ul>
    </Card>
  );
}

function MealLog({ st }: { st: State }) {
  const missed = missedMeals(st);
  return (
    <Card title="Meals">
      <ul>
        {(Object.keys(MEAL_TIMES) as (keyof typeof MEAL_TIMES)[]).map((k) => {
          const ate = st.meals.find((m) => m.slot === k);
          const label = `${k[0].toUpperCase() + k.slice(1)} (${fmtTime(MEAL_TIMES[k])})`;
          return ate ? <Row key={k} label={label} tag={`✓ Ate ${fmtTime(ate.at)}`} tone="green" />
            : <Row key={k} label={label} tag={missed.includes(k) ? "Missed (for your info)" : "Upcoming"} tone={missed.includes(k) ? "amber" : "blue"} />;
        })}
      </ul>
    </Card>
  );
}

function MedManager({ st }: { st: State }) {
  const [name, setName] = useState("");
  const [dose, setDose] = useState("");
  const [time, setTime] = useState("08:00");
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const [h, m] = time.split(":").map(Number);
    if (!name.trim() || Number.isNaN(h)) return;
    actions.addMed({ id: crypto.randomUUID(), name: name.trim(), dose: dose.trim(), times: [h * 60 + m] });
    setName(""); setDose("");
  };
  return (
    <Card title="Manage medications">
      <ul>
        {st.meds.map((m) => (
          <li key={m.id} className="flex items-center justify-between gap-3 min-h-14 py-2 border-b border-[#e2e8f0]">
            <span>{m.name} {m.dose} at {m.times.map(fmtTime).join(", ")}</span>
            <button className={BTN2} onClick={() => actions.removeMed(m.id)} aria-label={`Remove ${m.name}`}>Remove</button>
          </li>
        ))}
      </ul>
      <form onSubmit={add} className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto_auto]" aria-label="Add medication">
        <input className={FIELD} aria-label="Medication name" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input className={FIELD} aria-label="Dose" placeholder="Dose (e.g. 10 mg)" value={dose} onChange={(e) => setDose(e.target.value)} />
        <input className={FIELD} aria-label="Time" type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
        <button className={BTN} type="submit">Add</button>
      </form>
    </Card>
  );
}

export default function CaretakerView() {
  const st = useStore();
  const status = getStatus(st);
  return (
    <main className="min-h-screen bg-[#f1f5f9] text-[#0f172a] text-xl">
      <div className="mx-auto max-w-5xl p-4 sm:p-6 flex flex-col gap-5">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-[32px] font-bold">{st.seniorName}</h1>
            <p>Now {fmtTime(st.now)} (simulated)</p>
          </div>
          <p role="status" aria-label={`Status: ${status.label}`} className={`px-6 py-3 rounded-full border-2 text-[28px] font-bold ${BADGE[status.color]}`}>
            {status.label}
          </p>
        </header>
        <AlertBanner st={st} status={status} />
        <Escalation status={status} />
        <div className="grid gap-5 lg:grid-cols-2">
          <Timeline st={st} />
          <div className="flex flex-col gap-5">
            <MedLog st={st} />
            <MealLog st={st} />
          </div>
        </div>
        <MedManager st={st} />
      </div>
    </main>
  );
}
