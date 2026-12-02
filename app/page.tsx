import Link from "next/link";
import type { CSSProperties } from "react";
import { Arrow, Check, Clock, Fork, Heart, Pill } from "@/components/Icons";

const ring = "focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-ink";
const secondary = `press inline-flex min-h-[3rem] items-center justify-center rounded-full bg-white px-6 text-[1rem] font-bold text-ink shadow-soft ${ring}`;
const at = (i: number) => ({ "--i": i }) as CSSProperties;

function PhoneMock() {
  return (
    <div role="img" aria-label="Preview: the senior home screen with one-tap buttons, and the caretaker's status card"
      className="relative mx-auto w-full max-w-[22rem]">
      <div className="rounded-[44px] bg-white p-3 shadow-lift">
        <div className="flex flex-col gap-2.5 rounded-[34px] bg-page p-3.5 text-ink">
          <div className="flex items-center gap-2.5 px-1 pt-1">
            <span className="grid size-[2rem] place-items-center rounded-full bg-peach text-[0.9rem] font-extrabold">M</span>
            <span className="text-[0.95rem] font-extrabold">Hello, Margaret</span>
          </div>
          <div className="rounded-[24px] bg-mint p-4">
            <p className="text-[0.75rem] font-semibold text-ink-soft">The time now</p>
            <p className="tabular text-[2.1rem] font-extrabold leading-none tracking-[-0.035em]">9:41 AM</p>
            <p className="mt-2.5 flex items-center gap-2 rounded-[14px] bg-mint-soft px-3 py-2 text-[0.75rem] font-semibold">
              <Clock size={18} />I will ask how you are at 10:00 AM.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-[24px] bg-peach p-3 pl-3.5">
            <span className="grid size-[2.2rem] place-items-center rounded-full bg-white"><Heart size={22} /></span>
            <span className="text-[1.4rem] font-extrabold tracking-[-0.03em]">I&apos;m OK</span>
            <span className="ml-auto grid size-[2rem] place-items-center rounded-full bg-ink text-white"><Arrow size={18} /></span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="flex min-h-[5.4rem] flex-col justify-between rounded-[22px] bg-sky p-3">
              <span className="grid size-[1.9rem] place-items-center rounded-full bg-white"><Pill size={18} /></span>
              <span className="text-[0.85rem] font-extrabold leading-tight">Took my medicine</span>
            </div>
            <div className="flex min-h-[5.4rem] flex-col justify-between rounded-[22px] bg-butter p-3">
              <span className="grid size-[1.9rem] place-items-center rounded-full bg-white"><Fork size={18} /></span>
              <span className="text-[0.85rem] font-extrabold leading-tight">I ate</span>
            </div>
          </div>
        </div>
      </div>
      <div className="rise absolute -bottom-6 -left-4 flex items-center gap-3 rounded-[24px] bg-white py-3 pl-3 pr-5 shadow-lift sm:-left-16" style={at(4)}>
        <span className="grid size-[2.3rem] place-items-center rounded-full bg-mint"><Check size={22} /></span>
        <span className="leading-tight">
          <span className="block text-[0.75rem] font-semibold text-ink-soft">Priya&apos;s dashboard</span>
          <span className="block text-[1.05rem] font-extrabold">All good</span>
        </span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col px-4 pb-12 pt-5 sm:px-8">
      <header className="flex items-center justify-between gap-4">
        <Link href="/" className={`inline-flex min-h-14 items-center gap-2.5 rounded-full text-[1.2rem] font-extrabold tracking-[-0.02em] ${ring}`}>
          <span aria-hidden="true" className="relative size-[1.6rem]">
            <span className="absolute inset-y-0 left-0 w-[1.1rem] rounded-full bg-peach" />
            <span className="absolute inset-y-0 right-0 w-[1.1rem] rounded-full bg-mint mix-blend-multiply" />
          </span>
          Reach
        </Link>
        <Link href="/caretaker" className={`hidden ${secondary} sm:inline-flex`}>For caretakers</Link>
      </header>

      <div className="grid flex-1 items-center gap-14 py-10 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-6">
        <section aria-labelledby="hero-title" className="flex flex-col items-start">
          <h1 id="hero-title" className="rise max-w-[12ch] text-[2.6rem] font-extrabold leading-[0.98] tracking-[-0.04em] sm:text-[3.6rem]" style={at(0)}>
            Technology that reaches out for you.
          </h1>
          <p className="rise mt-6 max-w-[32ch] text-[1.1rem] leading-relaxed text-ink-soft" style={at(1)}>
            Reach checks in on a senior who lives alone and asks for one tap. If there is no answer, it alerts a
            trusted caretaker automatically, so the senior never has to ask for help.
          </p>
          <nav aria-label="Main" className="rise mt-8 flex flex-wrap items-center gap-3" style={at(2)}>
            <Link href="/demo"
              className={`press group inline-flex min-h-[3rem] items-center gap-3 rounded-full bg-teal py-1.5 pl-6 pr-1.5 text-[1.05rem] font-bold text-white shadow-soft ${ring}`}>
              Try the demo
              <span aria-hidden="true" className="grid size-[2.3rem] place-items-center rounded-full bg-white text-teal transition-transform duration-300 ease-[cubic-bezier(.23,1,.32,1)] group-hover:translate-x-0.5">
                <Arrow size={22} />
              </span>
            </Link>
            <span className="flex flex-wrap gap-3">
              <Link href="/senior" className={secondary}>Senior view</Link>
              <Link href="/caretaker" className={secondary}>Caretaker view</Link>
            </span>
          </nav>
          <p className="rise mt-8 flex max-w-[40ch] items-start gap-2.5 text-[0.9rem] leading-snug text-ink-soft" style={at(3)}>
            <span aria-hidden="true" className="mt-1 size-2.5 shrink-0 rounded-full bg-peach" />
            Demo data only. Nothing is sent anywhere, and the emergency alert is a display only.
          </p>
        </section>

        <section aria-label="App preview" className="rise relative rounded-[44px] bg-mint-soft px-6 pb-14 pt-10 sm:px-12" style={at(2)}>
          <PhoneMock />
        </section>
      </div>
    </main>
  );
}
