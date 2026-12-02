import type { State, Status, MealSlot } from "./types.ts";

export const DAY_START = 8 * 60; // first check-in 8:00
export const DAY_END = 20 * 60; // last check-in 20:00
export const SLOT_LEN = 60; // hourly check-ins
export const REMIND_AFTER = 10; // minutes before the app repeats the reminder
export const CARETAKER_AFTER_MISSES = 3;
export const EMERGENCY_AFTER = 6 * 60; // minutes of silence
export const MEAL_TIMES: Record<MealSlot, number> = { morning: 8 * 60, midday: 12 * 60 + 30, evening: 18 * 60 };

export const checkInSlots = (): number[] => {
  const s: number[] = [];
  for (let t = DAY_START; t <= DAY_END; t += SLOT_LEN) s.push(t);
  return s;
};

const answered = (st: State, slot: number) => st.responses.some((r) => r >= slot && r < slot + SLOT_LEN);

// The slot that is open right now, if any (opened, not yet closed).
export const openSlot = (st: State): number | null =>
  checkInSlots().find((s) => st.now >= s && st.now < s + SLOT_LEN) ?? null;

export function getStatus(st: State): Status {
  const closed = checkInSlots().filter((s) => st.now >= s + SLOT_LEN);
  let missedInARow = 0;
  for (let i = closed.length - 1; i >= 0 && !answered(st, closed[i]); i--) missedInARow++;
  const last = st.responses.length ? Math.max(...st.responses.filter((r) => r <= st.now)) : null;
  const minutesSinceResponse = last === null ? st.now - DAY_START : st.now - last;
  const acknowledged = st.ackedAt !== null && (last === null || st.ackedAt >= last);
  const open = openSlot(st);
  const reminding = open !== null && !answered(st, open) && st.now >= open + REMIND_AFTER;

  let level: Status["level"] = 0;
  if (reminding) level = 1;
  if (missedInARow >= CARETAKER_AFTER_MISSES) level = 2;
  if (level === 2 && minutesSinceResponse >= EMERGENCY_AFTER && !acknowledged) level = 3;
  const map = {
    0: ["All good", "green"],
    1: ["Reminding", "blue"],
    2: ["Check on them", "amber"],
    3: ["Urgent", "red"],
  } as const;
  const [label, color] = map[level];
  return { level, missedInARow, minutesSinceResponse, acknowledged, label, color };
}

// Medication doses that are due (time reached) and not taken yet -> reminder repeats until checked off.
export function dueMeds(st: State) {
  const out: { medId: string; name: string; dose: string; dueAt: number }[] = [];
  for (const m of st.meds)
    for (const t of m.times)
      if (st.now >= t && !st.medLog.some((l) => l.medId === m.id && l.dueAt === t))
        out.push({ medId: m.id, name: m.name, dose: m.dose, dueAt: t });
  return out;
}

export const dueMeal = (st: State): MealSlot | null =>
  (Object.keys(MEAL_TIMES) as MealSlot[]).find(
    (k) => st.now >= MEAL_TIMES[k] && st.now < MEAL_TIMES[k] + 120 && !st.meals.some((m) => m.slot === k),
  ) ?? null;

export const missedMeals = (st: State): MealSlot[] =>
  (Object.keys(MEAL_TIMES) as MealSlot[]).filter(
    (k) => st.now >= MEAL_TIMES[k] + 120 && !st.meals.some((m) => m.slot === k),
  );

export const fmtTime = (min: number): string => {
  const h = Math.floor(min / 60) % 24;
  const m = Math.floor(min % 60);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};
