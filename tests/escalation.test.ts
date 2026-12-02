import { test } from "node:test";
import assert from "node:assert/strict";
import { getStatus, dueMeds, dueMeal, missedMeals, fmtTime } from "../lib/escalation.ts";
import type { State } from "../lib/types.ts";

const H = 60;
const mk = (o: Partial<State> = {}): State => ({
  now: 7 * H + 55,
  speed: 5,
  running: false,
  seniorName: "Margaret",
  caretakerName: "Priya",
  meds: [
    { id: "m1", name: "Metformin", dose: "500 mg", times: [8 * H, 18 * H] },
    { id: "m2", name: "Lisinopril", dose: "10 mg", times: [8 * H] },
  ],
  responses: [],
  medLog: [],
  meals: [],
  ackedAt: null,
  ...o,
});

test("level 0 when check-ins are answered", () => {
  const s = mk({ now: 9 * H + 5, responses: [8 * H + 2, 9 * H + 1] });
  assert.equal(getStatus(s).level, 0);
});

test("level 1 when open slot unanswered 10+ minutes (not at 9)", () => {
  assert.equal(getStatus(mk({ now: 8 * H + 9 })).level, 0);
  const s = getStatus(mk({ now: 8 * H + 10 }));
  assert.equal(s.level, 1);
  assert.equal(s.color, "blue");
});

test("level 2 after exactly 3 consecutive closed misses, not 2", () => {
  assert.equal(getStatus(mk({ now: 10 * H })).missedInARow, 2);
  assert.equal(getStatus(mk({ now: 10 * H })).level, 0);
  const s = getStatus(mk({ now: 11 * H }));
  assert.equal(s.missedInARow, 3);
  assert.equal(s.level, 2);
});

test("counter resets after I'm OK", () => {
  const s = getStatus(mk({ now: 11 * H, responses: [10 * H + 30] }));
  assert.equal(s.missedInARow, 0);
  assert.equal(s.level, 0);
});

test("level 3 needs 6h silence and no ack; ack keeps level 2", () => {
  // no responses: silence measured from 8:00, so 14:00 = 6h
  assert.equal(getStatus(mk({ now: 13 * H + 59 })).level, 2);
  assert.equal(getStatus(mk({ now: 14 * H })).level, 3);
  const acked = getStatus(mk({ now: 15 * H, ackedAt: 14 * H + 5 }));
  assert.equal(acked.level, 2);
  assert.equal(acked.acknowledged, true);
});

test("ack cleared by a later response", () => {
  const s = getStatus(mk({ now: 15 * H, ackedAt: 14 * H, responses: [14 * H + 30] }));
  assert.equal(s.acknowledged, false);
  assert.equal(s.level, 0);
});

test("dueMeds returns unattended doses and clears when logged", () => {
  assert.equal(dueMeds(mk({ now: 7 * H + 59 })).length, 0);
  assert.equal(dueMeds(mk({ now: 8 * H })).length, 2);
  const s = mk({ now: 8 * H + 30, medLog: [{ medId: "m1", dueAt: 8 * H, takenAt: 8 * H + 20 }] });
  assert.deepEqual(dueMeds(s).map((d) => d.medId), ["m2"]);
  s.medLog.push({ medId: "m2", dueAt: 8 * H, takenAt: 8 * H + 25 });
  assert.equal(dueMeds(s).length, 0);
});

test("dueMeal / missedMeals boundaries", () => {
  assert.equal(dueMeal(mk({ now: 8 * H - 1 })), null);
  assert.equal(dueMeal(mk({ now: 8 * H })), "morning");
  assert.equal(dueMeal(mk({ now: 9 * H + 59 })), "morning");
  assert.equal(dueMeal(mk({ now: 10 * H })), null);
  assert.deepEqual(missedMeals(mk({ now: 9 * H + 59 })), []);
  assert.deepEqual(missedMeals(mk({ now: 10 * H })), ["morning"]);
  assert.equal(dueMeal(mk({ now: 10 * H, meals: [{ slot: "morning", at: 8 * H }] })), null);
  assert.deepEqual(missedMeals(mk({ now: 10 * H, meals: [{ slot: "morning", at: 8 * H }] })), []);
});

test("fmtTime", () => {
  assert.equal(fmtTime(0), "12:00 AM");
  assert.equal(fmtTime(12 * H), "12:00 PM");
  assert.equal(fmtTime(13 * H + 5), "1:05 PM");
  assert.equal(fmtTime(23 * H + 59), "11:59 PM");
});
