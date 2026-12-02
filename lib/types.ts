// Shared contract for all views. Times are SIMULATED minutes since midnight (0-1440).
export type Med = { id: string; name: string; dose: string; times: number[] };
export type MealSlot = "morning" | "midday" | "evening";

export type State = {
  now: number; // simulated minutes since midnight
  speed: number; // simulated minutes per real second while the clock runs
  running: boolean;
  seniorName: string;
  caretakerName: string;
  meds: Med[];
  responses: number[]; // sim minutes when the senior tapped "I'm OK"
  medLog: { medId: string; dueAt: number; takenAt: number }[];
  meals: { slot: MealSlot; at: number }[];
  ackedAt: number | null; // sim minute when caretaker acknowledged the current alert
};

export type Level = 0 | 1 | 2 | 3;
// 0 ok, 1 reminding senior, 2 caretaker alert, 3 emergency alert
export type Status = {
  level: Level;
  missedInARow: number;
  minutesSinceResponse: number;
  acknowledged: boolean;
  label: "All good" | "Reminding" | "Check on them" | "Urgent";
  color: "green" | "blue" | "amber" | "red";
};
