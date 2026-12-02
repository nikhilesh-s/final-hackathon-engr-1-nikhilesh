# Product spec: Reach (working name)

**Technology reaches out FOR you.** A web app that checks on isolated seniors during the day and alerts a
caretaker when the senior does not respond, so the senior never has to ask for help.

## 1. Summary
Many seniors who live alone lose motivation. Cooking for one feels pointless, meals get skipped, and medication
gets forgotten (Assisting Hands Potomac; The Clare, see Sources). The common advice is "reach out if you need
help", but a person who is depressed, weak or unwell often cannot. Reach flips this. The app checks in on a
schedule, asks for one tap, and if there is no answer it contacts a trusted caretaker automatically.

Who it is for: seniors who are alone, low in motivation, physically weak or ill, and who depend on others.
Who it also serves: the caretaker (family member, nurse or provider), who sees one simple status screen
instead of making repeated calls.

Why an app instead of a call or text: a call or text needs the senior to remember, answer and explain. Reach
needs one tap, repeats until answered, and escalates on its own.

## 2. ICP (ideal customer profile)
| Trait | Detail |
|---|---|
| Age | 65+ |
| Situation | Lives alone or mostly alone; lonely or recently bereaved |
| Health | Takes daily medication; may be weak, ill or at risk during normal activities |
| Behaviour | Skips meals, forgets medication, low motivation, low phone confidence |
| Vision | Often reduced; needs large text and high contrast |
| Caretaker | One or more trusted adults (family, nurse, provider), tech-comfortable |
| Region | Bay Area first (examples: a grandmother in Fremont; grandparents abroad) |

Design consequences: base font 20 px or larger, buttons 56 px or larger, 4.5:1 minimum text contrast (WCAG AA),
no highly saturated colors, one primary action per screen, no accounts or passwords for the senior.

## 3. Features
**F1. Senior home screen.** One screen, three large buttons: "I'm OK", "Took my medicine", "I ate". The next
check-in time is shown in plain words. Nothing else competes for attention.

**F2. Hourly check-in.** Every hour during waking hours the app asks "Are you OK?" and the senior taps once.
Demo: a simulated clock runs 1 hour in a few seconds. A Telegram bot is a stretch goal; the web check-in is
the core.

**F3. Medication reminders.** The caretaker (not the doctor, who has no time) enters each medication and its
times. At the time, the senior sees a full-screen reminder that repeats until the task is checked off. Optional
proof: take a photo of the pill, kept on the device only.

**F4. Meal check.** Three prompts a day (morning, midday, evening). One tap logs "ate". A missed meal is shown
to the caretaker as information, not as an alarm.

**F5. Escalation ladder.**
| Step | Trigger | Action |
|---|---|---|
| 1 | Check-in unanswered 10 min | Repeat reminder with sound |
| 2 | 3 check-ins missed in a row | Notify the caretaker |
| 3 | Caretaker has not acknowledged and no senior response for 6 hours | Show an "escalate to emergency services" alert |
The demo only displays steps 2 and 3. It never contacts a real person or real emergency services.

**F6. Caretaker dashboard.** A second screen at its own URL. Shows today's status (green, amber, red), the
last check-in, medication and meal log, and a ping banner when an alert arrives. The caretaker can
acknowledge an alert or mark "I'm on my way".

## 4. User flow
1. 8:00 AM. Phone shows the morning reminder. Senior taps "Took my medicine", then "I ate".
2. Through the day. Hourly "Are you OK?" prompts; one tap each.
3. 12:30 PM. Meal check. The senior ignores it; the caretaker sees an amber note.
4. 3:00 PM. Three check-ins are missed. The caretaker dashboard pings; the caretaker acknowledges.
5. Evening. Medication reminder repeats until checked off. Status returns to green.
6. If nobody responds for 6 hours, the red state appears and the emergency alert is displayed.

## 5. Scope
| MVP | Stretch |
|---|---|
| Senior view, caretaker view, escalation clock, meds, meals | Telegram bot |
| Local storage only, demo data | Accounts and a real backend |
| Large type, 4.5:1 contrast, keyboard and touch use | Push notifications |
| Shareable pairing by link or code | Video proof of medication |

## 6. Constraints
- One night to build, due Dec 4.
- Budget of $0: free hosting, no paid APIs.
- No database; state lives in the browser (`localStorage`) and syncs between the two views through a shared
  demo channel on the same device or a URL-encoded pairing code.
- Works on a phone browser first.

## Sources
- Assisting Hands Potomac, "Why are older adults less motivated when they live alone?"
  https://assistinghandspotomac.com/why-are-older-adults-less-motivated-when-they-live-alone/
- The Clare, "Color therapy for seniors." https://theclare.com/blog/color-therapy-for-seniors/
- Academic references (cognitive offloading, loneliness and health outcomes, WCAG 2.2, Nielsen Norman Group
  on usability heuristics) are added in Phase 4 with DOIs.
