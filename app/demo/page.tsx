"use client";
import { useClockDriver } from "@/lib/store";
import DemoControls from "@/components/DemoControls";
import SeniorView from "@/components/SeniorView";
import CaretakerView from "@/components/CaretakerView";

export default function DemoPage() {
  useClockDriver();
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6">
      <h1 className="text-3xl font-bold">Reach demo</h1>
      <DemoControls />
      <p>
        <strong>How to run the demo.</strong> Press Play, then tap &ldquo;I&apos;m OK&rdquo; on the phone
        to stay green. Ignore the phone to watch the status escalate (or use &ldquo;Skip to 3 missed
        check-ins&rdquo;). Then acknowledge the alert on the caretaker side. Demo data only; nothing is sent
        anywhere.
      </p>
      <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-start lg:justify-center">
        <section
          aria-label="Senior phone"
          className="w-full max-w-[390px] shrink-0 overflow-hidden rounded-[2.5rem] border-8 border-[#1b2733] bg-white"
        >
          <SeniorView />
        </section>
        <section aria-label="Caretaker dashboard" className="w-full max-w-2xl flex-1">
          <CaretakerView />
        </section>
      </div>
    </main>
  );
}
