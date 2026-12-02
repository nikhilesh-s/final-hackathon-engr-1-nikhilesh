# Decisions

Numbered so the report can cite them.

1. **Web app, not a native app.** Free to host, works on every phone with no install, fits the one-night scope.
2. **No database.** State in `localStorage`; removes cost, accounts and most privacy risk.
3. **The caretaker enters medication, not the doctor.** Doctors have no time to enter it; a caretaker already
   manages the routine. This also avoids a doctor-facing product that would be rejected as bad UX.
4. **One-tap check-in.** A senior with low motivation will tap one large button; they will not fill in forms.
5. **Escalation ladder** of reminder, then caretaker, then emergency alert. Never contacts real services in the demo.
6. **Apps like this already exist.** Differentiation is intuitiveness: one tap, repeats until answered, and the
   system reaches out for the user rather than expecting the user to reach out.
7. **Telegram bot is a stretch goal**, not core, because it needs bot hosting and a token.
8. **Three concepts** for the report: (C1) Telegram check-in bot with a human follow-up, (C2) web app with
   senior and caretaker views (selected), (C3) wearable or sensor device.

## Decision matrix (LOCKED by Nik, Dec 1: reuse as-is in the report)
| Criterion | Weight | C1 Bot | C1 wtd | C2 Web app | C2 wtd | C3 Wearable | C3 wtd |
|---|---|---|---|---|---|---|---|
| Accessibility for seniors | 0.25 | 5 | 1.25 | 8 | 2.00 | 6 | 1.50 |
| Cost | 0.20 | 8 | 1.60 | 10 | 2.00 | 2 | 0.40 |
| Feasibility in one night | 0.20 | 6 | 1.20 | 9 | 1.80 | 1 | 0.20 |
| Caretaker visibility | 0.15 | 5 | 0.75 | 9 | 1.35 | 7 | 1.05 |
| Ease of demonstration | 0.10 | 5 | 0.50 | 9 | 0.90 | 3 | 0.30 |
| Privacy | 0.10 | 4 | 0.40 | 8 | 0.80 | 4 | 0.40 |
| **Total** | 1.00 | | 5.70 | | 8.85 | | 3.85 |

9. **Report must include a full Stanford d.school section** (Empathize, Define, Ideate, Prototype, Test), stating
   concretely how the team followed each step, with the artifacts produced at each step (proto-personas,
   point-of-view statement, How Might We questions, brainstorm, wireframes, usability test). Proto-personas
   are labeled as assumptions until real interviews happen.
