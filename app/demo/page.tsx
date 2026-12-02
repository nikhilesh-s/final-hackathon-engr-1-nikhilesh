"use client";
import Link from "next/link";
import { useClockDriver, useStore } from "@/lib/store";
import { fmtTime } from "@/lib/escalation";
import DemoControls from "@/components/DemoControls";
import SeniorView from "@/components/SeniorView";
import CaretakerView from "@/components/CaretakerView";

const STEPS = [
  <>Press <strong>Play</strong> to start the simulated clock.</>,
  <>Tap <strong>&ldquo;I&apos;m OK&rdquo;</strong> on the phone to stay green, or ignore it (or use &ldquo;Skip to 3 missed check-ins&rdquo;) to watch the status escalate.</>,
  <>Acknowledge the alert on the caretaker side.</>,
];

export default function DemoPage() {
  useClockDriver();
  const st = useStore();
  return (
    <main className="mx-auto flex w-full max-w-[1320px] flex-col gap-5 px-4 py-6 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[1.8rem] font-extrabold">Reach demo</h1>
        <Link href="/" className="press inline-flex min-h-14 items-center rounded-full bg-white px-5 font-bold shadow-soft">
          Back to home
        </Link>
      </header>
      <DemoControls />
      <section aria-label="How to run the demo" className="rounded-[28px] bg-surface p-5 shadow-soft">
        <h2 className="sr-only">How to run the demo</h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={i} className="flex gap-3 text-[0.95rem] leading-snug">
              <span aria-hidden="true" className="tabular grid size-[1.9rem] shrink-0 place-items-center rounded-full bg-peach text-[0.9rem] font-extrabold">
                {i + 1}
              </span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 border-t border-line pt-3 text-[0.9rem] text-ink-soft">Demo data only; nothing is sent anywhere.</p>
      </section>
      <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:justify-center">
        <section aria-label="Senior phone" className="w-full max-w-[414px] shrink-0 rounded-[58px] bg-ink p-3 shadow-lift lg:sticky lg:top-40">
          <div className="relative overflow-hidden rounded-[46px] bg-page">
            <div aria-hidden="true" className="relative flex h-[54px] items-center justify-between px-8 pt-1 text-[0.8rem] font-bold">
              <span className="tabular">{fmtTime(st.now).replace(/ [AP]M$/, "")}</span>
              <span className="absolute left-1/2 top-3 h-[32px] w-[112px] -translate-x-1/2 rounded-full bg-black" />
              <span className="flex items-center gap-1.5">
                <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
                <svg width="26" height="13" viewBox="0 0 26 13" fill="none"><rect x="0.5" y="0.5" width="22" height="12" rx="3.5" stroke="currentColor" opacity=".45" /><rect x="2.5" y="2.5" width="16" height="8" rx="2" fill="currentColor" /><path d="M24.5 4.5v4" stroke="currentColor" strokeLinecap="round" opacity=".45" /></svg>
              </span>
            </div>
            <div className="h-[790px] overflow-y-auto [&>main]:min-h-full">
              <SeniorView />
            </div>
            <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-1/2 h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-ink/80" />
          </div>
        </section>
        <section aria-label="Caretaker dashboard"
          className="w-full min-w-0 max-w-3xl flex-1 [&>main]:min-h-0 [&>main]:bg-transparent [&>main>div]:p-0">
          <CaretakerView />
        </section>
      </div>
    </main>
  );
}
