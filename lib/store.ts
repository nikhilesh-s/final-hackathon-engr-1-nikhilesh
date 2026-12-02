"use client";
import { useSyncExternalStore, useEffect } from "react";
import type { State } from "./types.ts";

const KEY = "reach-v1";
export const initialState = (): State => ({
  now: 7 * 60 + 55,
  speed: 5,
  running: false,
  seniorName: "Margaret",
  caretakerName: "Priya",
  meds: [
    { id: "m1", name: "Metformin", dose: "500 mg", times: [8 * 60, 18 * 60] },
    { id: "m2", name: "Lisinopril", dose: "10 mg", times: [8 * 60] },
  ],
  responses: [],
  medLog: [],
  meals: [],
  ackedAt: null,
});

let cache: State = initialState();
let raw = "";
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function load() {
  try {
    const s = localStorage.getItem(KEY);
    if (s && s !== raw) {
      raw = s;
      cache = { ...initialState(), ...JSON.parse(s) };
    }
  } catch {}
}
function set(next: State) {
  cache = next;
  raw = JSON.stringify(next);
  try { localStorage.setItem(KEY, raw); } catch {}
  emit();
}
const update = (f: (s: State) => State) => set(f(cache));

if (typeof window !== "undefined") {
  load();
  window.addEventListener("storage", (e) => { if (e.key === KEY) { load(); emit(); } });
}

export const actions = {
  imOk: () => update((s) => ({ ...s, responses: [...s.responses, s.now], ackedAt: null })),
  takeMed: (medId: string, dueAt: number) =>
    update((s) => ({ ...s, medLog: [...s.medLog, { medId, dueAt, takenAt: s.now }] })),
  ate: (slot: State["meals"][number]["slot"]) => update((s) => ({ ...s, meals: [...s.meals, { slot, at: s.now }] })),
  acknowledge: () => update((s) => ({ ...s, ackedAt: s.now })),
  addMed: (m: State["meds"][number]) => update((s) => ({ ...s, meds: [...s.meds, m] })),
  removeMed: (id: string) => update((s) => ({ ...s, meds: s.meds.filter((m) => m.id !== id) })),
  tick: (minutes: number) => update((s) => ({ ...s, now: Math.min(1439, s.now + minutes) })),
  jump: (minutes: number) => update((s) => ({ ...s, now: Math.min(1439, s.now + minutes) })),
  setRunning: (running: boolean) => update((s) => ({ ...s, running })),
  setSpeed: (speed: number) => update((s) => ({ ...s, speed })),
  reset: () => set(initialState()),
};

const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
const SERVER = initialState();
export const useStore = (): State => useSyncExternalStore(subscribe, () => cache, () => SERVER);

// Mount once (the demo page does) to advance the simulated clock while running.
export function useClockDriver() {
  const { running, speed } = useStore();
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => actions.tick(speed), 1000);
    return () => clearInterval(id);
  }, [running, speed]);
}
