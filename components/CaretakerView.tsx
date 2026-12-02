"use client";
import { useState, type CSSProperties, type ReactNode } from "react";
import { useStore, actions } from "@/lib/store";
import { getStatus, dueMeds, missedMeals, checkInSlots, fmtTime, MEAL_TIMES, SLOT_LEN } from "@/lib/escalation";
import type { State, Status } from "@/lib/types";
import { Alert, Car, Check, Clock, Cross, Dot, Fork, Pill } from "./Icons";

// Status is always a word plus an icon; color only reinforces it. Pairs are checked in scripts/contrast.mjs.
const HERO: Record<Status["color"], string> = {
  green: "bg-mint text-ink",
  blue: "bg-sky text-ink",
  amber: "bg-peach text-ink",
  red: "bg-alert text-white pulse-alert",
};
const CHIP: Record<Status["color"], string> = {
  green: "bg-mint-soft text-ink",
  blue: "bg-sunken text-ink",
  amber: "bg-peach-soft text-ink",
  red: "bg-alert-soft text-alert-ink",
};
const DISC: Record<Status["color"], string> = {
  green: "bg-mint text-ink",
  blue: "bg-white text-ink",
  amber: "bg-peach text-ink",
  red: "bg-alert text-white",
};
const STATUS_ICON: Record<Status["color"], ReactNode> = {
  green: <Check size={34} />,
  blue: <Clock size={34} />,
  amber: <Alert size={34} />,
  red: <Alert size={34} />,
};
const ring = "focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-ink";
const BTN = `press inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-teal px-6 font-bold text-white ${ring}`;
const BTN2 = `press inline-flex min-h-14 items-center justify-center gap-2 rounded-full border-2 border-ink/15 bg-white px-6 font-bold text-ink ${ring}`;
const FIELD = `min-h-14 w-full rounded-[18px] border-2 border-transparent bg-sunken px-4 text-ink placeholder:text-ink-soft focus:border-teal ${ring}`;
const at = (i: number) => ({ "--i": i }) as CSSProperties;

const Card = ({ title, i = 0, children }: { title: string; i?: number; children: ReactNode }) => (
  <section aria-label={title} className="rise @container rounded-[30px] bg-surface p-5 shadow-soft sm:p-6" style={at(i)}>
    <h2 className="mb-4 text-[1.4rem] font-extrabold">{title}</h2>
    {children}
  </section>
);

const TagIcon = ({ tone }: { tone: Status["color"] }) =>
  tone === "green" ? <Check size={20} /> : tone === "amber" ? <Alert size={20} /> : <Clock size={20} />;

const Row = ({ label, sub, tag, tone, icon, iconBg }: {
  label: string; sub: string; tag: string; tone: Status["color"]; icon: ReactNode; iconBg: string;
}) => (
  <li className="flex min-h-14 flex-wrap items-center gap-x-3 gap-y-2 border-b border-line py-3 last:border-0">
    <span aria-hidden="true" className={`grid size-[2.3rem] shrink-0 place-items-center rounded-full text-ink ${iconBg}`}>{icon}</span>
    <span className="min-w-0 flex-1 leading-tight">
      <span className="block font-bold">{label}</span>
      <span className="tabular block text-[0.9rem] text-ink-soft">{sub}</span>
    </span>
    <span className={`ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.9rem] font-bold ${CHIP[tone]}`}>
      <TagIcon tone={tone} />{tag}
    </span>
  </li>
);

const lastHeard = (st: State) => {
  const last = st.responses.filter((r) => r <= st.now);
  return last.length ? Math.max(...last) : null;
};

function StatusHero({ st, status }: { st: State; status: Status }) {
  const red = status.color === "red";
  const soft = red ? "text-white" : "text-ink-soft";
  const last = lastHeard(st);
  return (
    <section aria-label="Today's status" className={`rise rounded-[32px] p-6 sm:p-7 ${HERO[status.color]}`} style={at(1)}>
      <p className={`text-[1rem] font-semibold ${soft}`}>Status today</p>
      <div className="mt-2 flex items-center gap-4">
        <span aria-hidden="true" className={`grid size-[3.4rem] shrink-0 place-items-center rounded-full ${red ? "bg-white text-alert" : "bg-white/70 text-ink"}`}>
          {STATUS_ICON[status.color]}
        </span>
        <p role="status" aria-label={`Status: ${status.label}`} className="text-[2.6rem] font-extrabold leading-none tracking-[-0.035em]">
          {status.label}
        </p>
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
        <div>
          <dt className={`text-[0.9rem] ${soft}`}>Last check-in</dt>
          <dd className="tabular text-[1.15rem] font-bold">{last === null ? "None yet" : fmtTime(last)}</dd>
        </div>
        <div>
          <dt className={`text-[0.9rem] ${soft}`}>Missed in a row</dt>
          <dd className="tabular text-[1.15rem] font-bold">{status.missedInARow}</dd>
        </div>
        <div>
          <dt className={`text-[0.9rem] ${soft}`}>Caretaker</dt>
          <dd className="text-[1.15rem] font-bold">{st.caretakerName}</dd>
        </div>
      </dl>
    </section>
  );
}

function AlertBanner({ st, status }: { st: State; status: Status }) {
  if (status.level < 2) return null;
  const last = st.responses.filter((r) => r <= st.now);
  const heard = last.length ? `last heard from ${st.seniorName} at ${fmtTime(Math.max(...last))}` : `no check-in from ${st.seniorName} today`;
  const red = status.level === 3;
  const tone = red ? "border-alert bg-alert-soft text-alert-ink" : "border-peach bg-peach-soft text-ink";
  return (
    <div role="alert" className={`pop rounded-[30px] border-2 p-5 sm:p-6 ${tone} ${status.acknowledged ? "" : "pulse-alert"}`}>
      <p className="flex items-center gap-3 text-[1.5rem] font-extrabold leading-tight">
        <span aria-hidden="true" className={`grid size-[2.6rem] shrink-0 place-items-center rounded-full ${red ? "bg-alert text-white" : "bg-peach text-ink"}`}>
          <Alert size={26} />
        </span>
        {status.label}
      </p>
      <p className="mt-2">
        {status.missedInARow} check-ins missed in a row, {heard}.
        {status.acknowledged && ` ${st.caretakerName} acknowledged at ${fmtTime(st.ackedAt!)}.`}
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button className={BTN} onClick={actions.acknowledge} aria-label="Acknowledge alert"><Check size={24} />Acknowledge</button>
        <button className={BTN2} onClick={actions.acknowledge} aria-label="I'm on my way to the senior"><Car size={24} />I&apos;m on my way</button>
      </div>
    </div>
  );
}

function Escalation({ status }: { status: Status }) {
  if (status.level !== 3) return null;
  return (
    <div role="alert" className="pop rounded-[30px] bg-alert p-5 text-white shadow-lift sm:p-6">
      <h2 className="text-[1.5rem] font-extrabold">Escalate to emergency services</h2>
      <p className="mt-2">
        No response for {Math.floor(status.minutesSinceResponse / 60)} hours and no one has acknowledged. In a real
        product this would offer to call emergency services.
      </p>
      <p className="mt-3 inline-flex rounded-full bg-white px-4 py-1 font-bold text-alert-ink">DEMO ONLY: no real call is made.</p>
    </div>
  );
}

function Timeline({ st }: { st: State }) {
  return (
    <Card title="Check-ins today" i={2}>
      <ul className="grid grid-cols-2 gap-2 @md:grid-cols-3 @lg:grid-cols-4 @4xl:grid-cols-7">
        {checkInSlots().map((s) => {
          const ok = st.responses.some((r) => r >= s && r < s + SLOT_LEN);
          const closed = st.now >= s + SLOT_LEN;
          const tone = ok ? "green" : closed ? "amber" : "blue";
          return (
            <li key={s} className={`flex items-center gap-2.5 rounded-[18px] px-3 py-2.5 ${CHIP[tone]}`}>
              <span aria-hidden="true" className={`grid size-[1.7rem] shrink-0 place-items-center rounded-full ${DISC[tone]}`}>
                {ok ? <Check size={18} /> : closed ? <Cross size={18} /> : <Dot size={12} />}
              </span>
              <span className="leading-tight">
                <span className="tabular block whitespace-nowrap font-bold">{fmtTime(s).replace(":00", "")}</span>
                <span className="block text-[0.9rem] text-ink-soft">{ok ? "Answered" : closed ? "Missed" : "Upcoming"}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

function MedLog({ st }: { st: State }) {
  const doses = st.meds.flatMap((m) => m.times.map((t) => ({ m, t }))).sort((a, b) => a.t - b.t);
  const overdue = new Set(dueMeds(st).map((d) => d.medId + d.dueAt));
  return (
    <Card title="Medication log" i={3}>
      {doses.length === 0 && <p className="text-ink-soft">No medications set up.</p>}
      <ul>
        {doses.map(({ m, t }) => {
          const log = st.medLog.find((l) => l.medId === m.id && l.dueAt === t);
          const p = { label: m.name, sub: m.dose ? `${m.dose}, ${fmtTime(t)}` : fmtTime(t), icon: <Pill size={22} />, iconBg: "bg-sky" };
          return log ? <Row key={m.id + t} {...p} tag={`Taken ${fmtTime(log.takenAt)}`} tone="green" />
            : <Row key={m.id + t} {...p} tag={overdue.has(m.id + t) ? "Due" : "Later"} tone={overdue.has(m.id + t) ? "amber" : "blue"} />;
        })}
      </ul>
    </Card>
  );
}

function MealLog({ st }: { st: State }) {
  const missed = missedMeals(st);
  return (
    <Card title="Meals" i={4}>
      <ul>
        {(Object.keys(MEAL_TIMES) as (keyof typeof MEAL_TIMES)[]).map((k) => {
          const ate = st.meals.find((m) => m.slot === k);
          const p = { label: k[0].toUpperCase() + k.slice(1), sub: fmtTime(MEAL_TIMES[k]), icon: <Fork size={22} />, iconBg: "bg-butter" };
          return ate ? <Row key={k} {...p} tag={`Ate ${fmtTime(ate.at)}`} tone="green" />
            : <Row key={k} {...p} tag={missed.includes(k) ? "Missed (for your info)" : "Upcoming"} tone={missed.includes(k) ? "amber" : "blue"} />;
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
    <Card title="Manage medications" i={5}>
      <ul>
        {st.meds.map((m) => (
          <li key={m.id} className="flex min-h-14 flex-wrap items-center gap-3 border-b border-line py-3">
            <span aria-hidden="true" className="grid size-[2.3rem] shrink-0 place-items-center rounded-full bg-sky text-ink"><Pill size={22} /></span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block font-bold">{m.name} {m.dose}</span>
              <span className="tabular block text-[0.9rem] text-ink-soft">at {m.times.map(fmtTime).join(", ")}</span>
            </span>
            <button className={`${BTN2} ml-auto`} onClick={() => actions.removeMed(m.id)} aria-label={`Remove ${m.name}`}>Remove</button>
          </li>
        ))}
      </ul>
      <form onSubmit={add} className="mt-5 grid gap-3 @xl:grid-cols-[1fr_1fr_auto_auto]" aria-label="Add medication">
        <input className={FIELD} aria-label="Medication name" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input className={FIELD} aria-label="Dose" placeholder="Dose (e.g. 10 mg)" value={dose} onChange={(e) => setDose(e.target.value)} />
        <input className={`${FIELD} tabular`} aria-label="Time" type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
        <button className={BTN} type="submit">Add</button>
      </form>
    </Card>
  );
}

export default function CaretakerView() {
  const st = useStore();
  const status = getStatus(st);
  return (
    <main className="min-h-dvh bg-page text-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 p-4 sm:p-6">
        <header className="rise flex items-center gap-3" style={at(0)}>
          <span aria-hidden="true" className="grid size-[2.8rem] shrink-0 place-items-center rounded-full bg-mint text-[1.3rem] font-extrabold">
            {st.seniorName.charAt(0)}
          </span>
          <div className="leading-tight">
            <h1 className="text-[1.6rem] font-extrabold">{st.seniorName}</h1>
            <p className="tabular text-ink-soft">Now {fmtTime(st.now)} (simulated)</p>
          </div>
        </header>
        <StatusHero st={st} status={status} />
        <AlertBanner st={st} status={status} />
        <Escalation status={status} />
        <Timeline st={st} />
        <div className="@container">
          <div className="grid items-start gap-5 @4xl:grid-cols-2">
            <MedLog st={st} />
            <MealLog st={st} />
          </div>
        </div>
        <MedManager st={st} />
      </div>
    </main>
  );
}
