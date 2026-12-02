# Reach: A Check-In App That Reaches Out for Isolated Seniors

**Final Design Report (DRAFT)** | ENGR 1 | 2026
**By:** Maryam Jaweed, Luke Huang, Nikhilesh S.
**Live app:** https://reach-engr1-nikhilesh.vercel.app (senior view at /senior, caretaker view at /caretaker, demo at /demo)
**Video link:** [TEAM TO FILL: video URL]

---

## 1. Executive Summary

**Problem.** Seniors who live alone often lose the motivation to cook, take medication, or ask for help. The usual advice, "reach out if you need help," assumes the person is able to reach out. A senior who is depressed, weak, or unwell often cannot (Assisting Hands Potomac, 2026). Social isolation and loneliness are also linked to higher mortality (Holt-Lunstad et al., 2015), and medication non-adherence is common in older adults (Yap et al., 2016).

**Solution.** Reach is a web application in which technology reaches out for the senior. The app asks for one tap on a large button at scheduled times. If the senior does not respond, the app escalates in steps: a repeated reminder, then a notification on a caretaker dashboard, then an on-screen emergency-services alert. The caretaker sees a single status screen (green, amber, or red) instead of making repeated phone calls.

**Constraints.** One night to build, a budget of $0, no database, no paid APIs, a three-person team, and a requirement to run on a phone browser.

**Results.**
- Three concepts (a Telegram check-in bot, a web app with senior and caretaker views, and a wearable device) were compared with a weighted decision matrix. The web app scored 8.85, against 5.70 for the bot and 3.85 for the wearable.
- The web app was built, deployed on Vercel, and verified with 9 automated escalation tests (all passing) and a contrast-check script (20 color pairs, all passing at or above the WCAG 2.2 AA threshold).
- No user test with seniors has been run. The test methodology is documented in Section 8 and results are pending.

**Lessons.** The demo state syncs only within one browser because there is no database. The first interface looked plain and was redesigned from a visual reference. Several features (repeating alert sound, Telegram bot, complete medication logging) remain unbuilt. Details are in Section 9.

---

## 2. Design Criteria and Goals

### 2.1 End user

The primary end user is a senior aged 65 or older who lives alone or mostly alone, is lonely or recently bereaved, takes daily medication, and may skip meals or forget doses. This person often has reduced vision and low confidence with phones. The secondary end user is the caretaker (a family member, nurse, or provider), who is comfortable with technology and needs a quick view of the senior's status.

| Trait | Detail |
|---|---|
| Age | 65+ |
| Situation | Lives alone or mostly alone; lonely or recently bereaved |
| Health | Takes daily medication; may be weak or ill |
| Behavior | Skips meals, forgets medication, low motivation, low phone confidence |
| Vision | Often reduced; needs large text and high contrast |
| Caretaker | One or more trusted adults, comfortable with technology |
| Region | Bay Area first (for example, a grandmother in Fremont) |

### 2.2 Context of use

The app is used on a phone browser, in a home, throughout waking hours. The senior interacts for a few seconds at a time. The caretaker checks the dashboard from a phone or a computer, often while at work. The product is demonstrated with fictional data only.

### 2.3 Expectations

- The senior needs no account, no password, and no form.
- Each check-in requires one tap.
- Reminders repeat until the task is completed.
- The caretaker is alerted automatically, so the senior never has to ask for help.
- Apps with similar goals already exist, so the differentiator is intuitiveness: the system reaches out for the user (Decision 6).

### 2.4 Targeted goals

| ID | Goal | Feature |
|---|---|---|
| G1 | One-screen senior home with at most three choices | F1 Senior home screen |
| G2 | Hourly "Are you OK?" check-in answered with one tap | F2 Hourly check-in |
| G3 | Medication reminders entered by the caretaker, repeating until checked off | F3 Medication reminders |
| G4 | Three meal prompts per day, a missed meal shown as information, not an alarm | F4 Meal check |
| G5 | Escalation ladder: reminder, caretaker, emergency alert | F5 Escalation ladder |
| G6 | Caretaker dashboard with green, amber, red status and acknowledge action | F6 Caretaker dashboard |
| G7 | Text contrast of at least 4.5:1 (WCAG 2.2 AA), large touch targets, keyboard and screen reader support | DESIGN.md checklist |
| G8 | Stated privacy and data retention for sensitive information | PRIVACY.md |

### 2.5 Constraints

- One night to build, due December 4.
- Budget of $0: free hosting, no paid APIs.
- No database. State lives in the browser (`localStorage`).
- Works on a phone browser first.
- The demo never contacts a real person or real emergency services.
- Short presentation and demonstration.

---

## 3. Brainstorm and Concepts

Three different concepts were developed. Each is described with its strength and weakness.

### Concept 1: Telegram check-in bot with human follow-up (C1)

A Telegram bot messages the senior on a schedule ("Are you OK?"). If there is no reply, a human volunteer or family member follows up by message or call.
- **Strength:** Telegram is free and already installed on many phones, so no new app is needed.
- **Weakness:** The senior must have Telegram and be comfortable replying in a chat. A bot needs hosting and a token. Medication and meal tracking are awkward in a chat, and privacy depends on a third-party platform.

### Concept 2: Web app with senior and caretaker views (C2, SELECTED)

A web app with a large-button senior screen and a separate caretaker dashboard, joined by a pairing code, with an escalation clock between them.
- **Strength:** Free to host, no install, works on any phone, and gives the caretaker a clear status view. It is the most feasible concept in one night.
- **Weakness:** The senior must open the app (a push notification would fix this and is not built). Without a backend, the two views sync only within one browser in the demo.

### Concept 3: Wearable or sensor device (C3)

A wrist-worn or in-home sensor detects movement and inactivity, and alerts the caretaker when none is detected.
- **Strength:** It needs no action from the senior, and it can detect falls.
- **Weakness:** Hardware cost, long build time, and charging or wearing compliance. It is not feasible within one night or a $0 budget.

> **Figure 1.** Brainstorm sketch of the three concepts. [TEAM TO FILL: insert brainstorm photo or sketch file path]

---

## 4. Technical and Visual Diagrams

### 4.1 Rough concept diagrams

> **Figure 2.** Rough concept diagram, C1: Telegram check-in bot with human follow-up (message flow from bot to senior to human follower). [TEAM TO FILL: insert sketch or diagram file]

> **Figure 3.** Rough concept diagram, C2: Web app with senior view, caretaker view, and escalation clock. [TEAM TO FILL: insert sketch or diagram file]

> **Figure 4.** Rough concept diagram, C3: Wearable or sensor device sending an inactivity alert to the caretaker. [TEAM TO FILL: insert sketch or diagram file]

### 4.2 Final design diagram (C2)

The final design consists of two views and a shared state. The diagram below shows the components.

```
 Senior view (/senior)                Caretaker view (/caretaker)
 [I'm OK] [Took my medicine] [I ate]  Status: green / amber / red
        |                              Last check-in, med and meal log
        | taps                         [Acknowledge] [On my way]
        v                                    ^
   +---------------------------------------------+
   |  Shared state in browser localStorage        |
   |  responses, medLog, meals, ackedAt, meds     |
   +---------------------------------------------+
        |
        v
   Escalation engine (lib/escalation.ts)
   Level 0 All good (green)
   Level 1 Reminding (blue)  : slot unanswered 10 min
   Level 2 Check on them (amber): 3 missed check-ins in a row
   Level 3 Urgent (red)      : 6 h silence and no acknowledgment
```

> **Figure 5.** Final design diagram: views, shared state, and escalation engine. [TEAM TO FILL: replace the text diagram with a drawn version if required]

**Escalation ladder (from the implemented engine).**

| Level | Label | Color | Trigger |
|---|---|---|---|
| 0 | All good | Green | Check-ins answered |
| 1 | Reminding | Blue | Open hourly slot unanswered for 10 minutes or more |
| 2 | Check on them | Amber | 3 consecutive closed check-in slots missed |
| 3 | Urgent | Red | At level 2, 6 hours or more since last response, and no caretaker acknowledgment |

Check-ins run hourly from 8:00 AM to 8:00 PM. Meal prompts are at 8:00 AM, 12:30 PM, and 6:00 PM.

### 4.3 Documentation figures (UI)

The screenshots below show the first version of the interface, before the redesign.

> **Figure 6.** Landing page, first version. `docs/design-change/before/landing-desktop.png`
> **Figure 7.** Senior view on a phone, first version. `docs/design-change/before/senior-mobile.png`
> **Figure 8.** Caretaker view on a phone, first version. `docs/design-change/before/caretaker-mobile.png`
> **Figure 9.** Caretaker view on a desktop, first version. `docs/design-change/before/caretaker-desktop.png`
> **Figure 10.** Demo page with simulated clock, first version. `docs/design-change/before/demo-desktop.png`
> **Figure 11.** Redesigned senior and caretaker views (peach and mint palette). [TEAM TO FILL: add files from docs/design-change/after when ready]

(No pixel dimensions are placed on any UI figure.)

---

## 5. Alternatives Analysis

### 5.1 Weighted decision matrix

> **Table 1.** Weighted decision matrix. C1 = Telegram bot, C2 = Web app, C3 = Wearable. Scores are out of 10.

| Criterion | Weight | C1 Bot | C1 wtd | C2 Web app | C2 wtd | C3 Wearable | C3 wtd |
|---|---|---|---|---|---|---|---|
| Accessibility for seniors | 0.25 | 5 | 1.25 | 8 | 2.00 | 6 | 1.50 |
| Cost | 0.20 | 8 | 1.60 | 10 | 2.00 | 2 | 0.40 |
| Feasibility in one night | 0.20 | 6 | 1.20 | 9 | 1.80 | 1 | 0.20 |
| Caretaker visibility | 0.15 | 5 | 0.75 | 9 | 1.35 | 7 | 1.05 |
| Ease of demonstration | 0.10 | 5 | 0.50 | 9 | 0.90 | 3 | 0.30 |
| Privacy | 0.10 | 4 | 0.40 | 8 | 0.80 | 4 | 0.40 |
| **Total** | 1.00 | | 5.70 | | 8.85 | | 3.85 |

### 5.2 Why the web app won

- **Accessibility (weight 0.25):** The web app allows large type, high contrast, and a single-tap screen with no sign-in. The bot depends on the senior's comfort with a chat app. The wearable scored 6 because it needs no interaction but requires wearing and charging.
- **Cost (0.20):** Hosting and building the web app cost $0. The wearable scored 2 because of hardware.
- **Feasibility (0.20):** The web app was buildable in one night. The wearable (score 1) was not.
- **Caretaker visibility (0.15):** A dedicated dashboard with a color status and a log scored highest (9). A bot reports through messages only.
- **Demonstration (0.10):** The web app can be shown live with a simulated clock that compresses one hour into a few seconds.
- **Privacy (0.10):** Keeping data in the browser, with no accounts and no server database, scored 8. The bot and the wearable rely on third-party platforms or devices.

The web app leads in every criterion except the wearable's partial edge in hands-free use, which is not weighted enough to offset its cost and feasibility scores. The scores are team judgments, and a sensitivity check is not yet done. [TEAM TO FILL: optional sensitivity check or justification note]

---

## 6. Stanford d.school Design Process

The team followed the five steps of the Stanford d.school process: Empathize, Define, Ideate, Prototype, and Test. Each step lists what the team did and the artifact produced.

### 6.1 Empathize

**What the team did.** The team reviewed two practitioner sources on isolated seniors (Assisting Hands Potomac, 2026; The Clare, n.d.), drew on the experience of family members in the Bay Area and abroad, and listed the moments in a senior's day when reaching out is hardest (waking, meal times, medication times, evenings).

**Artifact: proto-personas.** The three personas below are **ASSUMPTIONS**, built from sources and the team's knowledge. They have not been validated by interviews. Real interviews are listed under TODO.

| | Senior ("Margaret") | Caretaker ("Priya") | Nurse or provider |
|---|---|---|---|
| Status | ASSUMPTION | ASSUMPTION | ASSUMPTION |
| Context | Lives alone, takes daily medication, low motivation, reduced vision | Family member, works during the day, wants peace of mind | Monitors several clients, short on time |
| Need | One simple action, no confusion | A quick status view, early warning | Overview across clients, stricter handling of sensitive data |
| Pain point | Forgets doses and meals, cannot ask for help | Repeated calls that go unanswered | Cannot rely on seniors to self-report |

*Names are fictional and match the demo data.*

### 6.2 Define

**Point-of-view statement.** An isolated senior who lacks the energy or ability to ask for help needs a way for help to be requested on their behalf, because waiting for the senior to reach out fails exactly when help is needed most.

**How Might We questions.**
1. How might the system check on a senior with a single tap?
2. How might a missed medication be noticed before it becomes a health risk?
3. How might a caretaker know the senior's status without making calls?
4. How might the app reach a caretaker automatically when the senior cannot respond?
5. How might the interface remain readable for people with low vision and low phone confidence?

**Artifact:** the point-of-view statement and five HMW questions above, recorded in PRODUCT_SPEC.md and DECISIONS.md.

### 6.3 Ideate

**What the team did.** The team brainstormed ways to check on a senior and grouped them. [TEAM TO FILL: number of ideas and the group names used in the actual brainstorm]

**Brainstorm groups (proposed):** check-in channels (bot, web app, phone call), sensing (wearable, in-home sensor), caretaker tools (dashboard, notifications), medication support, and escalation rules.

**Artifact:** three distinct concepts (Section 3) and the weighted decision matrix (Section 5).

### 6.4 Prototype

**Wireframe to code.** The team wrote the product specification and design contract first, then built the app in Next.js with Claude Code directing the implementation. The prototype is deployed on Vercel and updates on each push.

**Design change, before and after.** The first interface was functional but plain. Screenshots were captured in `docs/design-change/before/` (Figures 6 to 10). The team then selected a visual reference and redesigned the interface around it, with a warm peach (#FFC293) and mint (#A4E3C7) palette to give a calmer and friendlier look while keeping text contrast above the required ratios. The redesigned screens are to be captured in `docs/design-change/after/` (Figure 11). [TEAM TO FILL: name the reference used and confirm the after screenshots; the palette is not yet present in the application source at the time of this draft, so confirm it has shipped before submission.]

**Artifacts:** specification, design contract, deployed prototype, before screenshots.

### 6.5 Test

**What the team did.** Automated tests cover the escalation logic and a contrast script checks the color pairs (Section 8.1). A usability test methodology with exact questions was written (Section 8.2). **No user test with seniors has been run.** Results are pending.

**Artifact:** the test script and measures in Section 8.2. [TEAM TO FILL: results from N participants]

---

## 7. Design Principles

Each principle is listed with where it appears in the app (from DESIGN.md).

| Principle | Where it appears in the app |
|---|---|
| Visual hierarchy | One primary action per screen, shown as the largest and highest-contrast element. The senior home has three large buttons and the next check-in time in plain words. |
| Icons | Pill, fork and knife, heart, and check mark, always paired with a text label so meaning does not rely on the icon alone. |
| Instagram as a case study | Instagram's UI was studied for its small, consistent icon vocabulary, strong hierarchy, and instant visual feedback on a tap. Reach adopts the same pattern: a tap produces an immediate visible confirmation. |
| Jakob's law (Nielsen, 2000) | Users expect a product to work like the ones they already know. The senior screen resembles a familiar task list with checkboxes, similar to a to-do app or a feed. |
| Hick's law (Hick, 1952) | Decision time grows with the number of choices, so the senior home offers at most three choices. |
| Fitts's law (Fitts, 1954) | Large buttons placed near the bottom of the screen, within thumb reach, shorten the movement needed to hit a target. |
| Doherty threshold (Doherty & Thadhani, 1982) | Each tap is designed to give visible confirmation in under 400 ms. [TEAM TO FILL: measured response time if checked] |
| Law of proximity | A task and its checkbox sit together. Unrelated groups are separated by whitespace. |
| 4.5:1 contrast (WCAG 2.2 AA) | Body text meets 4.5:1 and large text 3:1. A script checks every color pair (Section 8.1). Status colors always carry text ("All good", "Check on them", "Urgent"), so color is never the only signal. |

Additional rules: no sign-in or forms in the senior view, undo within a few seconds, and reminders that repeat until the task is checked off. The color choice also draws on practitioner guidance that soft colors influence mood (The Clare, n.d.).

---

## 8. Testing

### 8.1 Automated tests (completed)

Run with `npm test`.

| Check | Result |
|---|---|
| Escalation tests (`tests/escalation.test.ts`) | 9 of 9 pass |
| Contrast script (`scripts/contrast.mjs`) | 20 of 20 color pairs pass (WCAG 2.2 AA, 4.5:1) |

The 9 tests cover: level 0 when check-ins are answered; level 1 at 10 minutes of silence but not at 9; level 2 after exactly 3 consecutive misses but not 2; the miss counter resetting after "I'm OK"; level 3 requiring 6 hours of silence and no acknowledgment; acknowledgment cleared by a later response; medication doses becoming due and clearing when logged; meal due and missed boundaries; and time formatting.

### 8.2 User-test methodology (not yet run)

**Status: no user test with seniors has been run.** The plan is below.

**Participants.** Target: older adults (65+) and caretakers, with students as a fallback pilot group. [TEAM TO FILL: number and type of participants actually tested]

**Procedure.** Each participant is given the task list below on a phone, with no coaching. A facilitator records observations. Participants are told that the data is fictional.

**Tasks.**
1. Open the senior view and answer the check-in.
2. Log that the medicine was taken.
3. Log a meal.
4. (Caretaker) Find the senior's current status and acknowledge an alert.

**Quantitative measures.**
| Measure | How recorded |
|---|---|
| Task success | Completed without help (yes or no) per task |
| Time-to-first-tap | Seconds from screen shown to first correct tap |
| Ease rating | 1 (very hard) to 5 (very easy) after each task |

**Questions to ask participants.**
1. What do you think this app does?
2. What would you tap first on this screen? Why?
3. Was any text or button hard to read or hard to press?
4. Was it clear what happened after you tapped a button?
5. How comfortable would you be having a family member see this information?
6. How would you feel about the app contacting someone if you did not respond?
7. What would make you more likely to use this every day?
8. (Caretaker) Is the status screen enough to decide whether to call?

**Qualitative prompts.** Observe hesitation, mis-taps, and comments. Record verbatim quotes only from actual sessions.

**Results.** [TEAM TO FILL: results from N participants, success rates, median time-to-first-tap, mean ease rating, and quotes]

---

## 9. Privacy, Security, and Data Retention

Reach handles sensitive information (health, medication, and whether a person living alone is safe). The points below answer the feedback questions.

**What is stored and for how long.**

| Data | Where | Retention |
|---|---|---|
| Check-in times and answers | Browser `localStorage` | Cleared by the user, or after 30 days |
| Medication names and times | Browser `localStorage` | Until the caretaker deletes them |
| Meal log | Browser `localStorage` | 30 days |
| Medication photo (optional) | Device only, never uploaded | Deleted after 24 hours |

These retention rules are stated in the design. [TEAM TO FILL: confirm automatic deletion at 30 days and 24 hours is implemented in the code; the stored state in the current store shows no purge logic.]

**What is not stored.** No accounts, passwords, email addresses, or phone numbers. No server database, analytics, or advertising identifiers.

**No AI training.** No data is sent to an AI model or used to train one.

**Who can see what.** The senior sees their own tasks. The caretaker sees status, check-in times, and the medication and meal log, but not photos. A random pairing code is the only link between the two views.

**If nurses or other professionals use it with sensitive information.** This is a new persona with higher risk, since one person may handle several clients. The demo does not support it. A real deployment would need a backend, encryption, access control per client, consent, audit logging, and compliance review (for example, HIPAA) before handling real patients. This is listed as future work.

**Known limits.** `localStorage` is not encrypted and is lost if browser data is cleared. Anyone with the pairing code can view the dashboard, so it must be shared privately. The emergency alert is a displayed message only. The demo never contacts real emergency services, and uses fictional data.

---

## 10. Lessons Learned

All items below happened in this build.

1. **No database means no true sync.** The demo state syncs between the senior and caretaker views only inside one browser, because state lives in `localStorage`. A real deployment needs a backend.
2. **The silence clock starts at 8:00.** When there are no responses, the engine measures silence from 8:00 AM (the first check-in). It does not measure from when the app was first opened.
3. **Incomplete medication logging.** The "Took my medicine" button logs only the first due dose, so a second dose due at the same time is not recorded with that tap.
4. **No repeating alert sound yet.** The reminder repeats visually but does not yet repeat with sound, which the specification calls for.
5. **No Telegram bot yet.** It stayed a stretch goal (Decision 7) because it needs bot hosting and a token. Concept 1 was therefore evaluated on paper only.
6. **Contrast checks caught and confirmed pairs.** The script checks 20 text and background pairs. All pass at 4.5:1 or higher, and the check must be rerun whenever a palette changes. The new peach and mint palette needs to be added to the script. [TEAM TO FILL: contrast results for the redesigned palette]
7. **Looks matter.** The first interface looked plain, and the team redesigned it from a visual reference (Section 6.4). The before screenshots are kept in `docs/design-change/before/`.
8. **Automated tests found the boundaries.** Tests such as "10 minutes but not 9" and "3 misses but not 2" made the escalation rules precise before the interface was built on them.
9. **The user test is the largest gap.** The design is based on assumptions (proto-personas) until the test in Section 8.2 is run with real participants.

---

## 11. Involvement

| Team member | Role | Contribution |
|---|---|---|
| Maryam Jaweed | Project lead | [TEAM TO FILL] |
| Luke Huang | Media lead | [TEAM TO FILL] |
| Nikhilesh S. | Technical lead | [TEAM TO FILL] (the repository and deployment are managed from the technical lead's accounts) |

---

## 12. Tools and Resources

| Resource | How it was used |
|---|---|
| Claude Code | Implemented the app from the team's specification and drafted documents |
| GitHub | Repository for code, specification, and history |
| Vercel | Free-tier hosting at reach-engr1-nikhilesh.vercel.app |
| Next.js and React | Application framework |
| Tailwind CSS | Styling |
| Node test runner | Escalation tests |
| Contrast script (`scripts/contrast.mjs`) | WCAG 2.2 AA color-pair check |
| Telegram | Concept 1 only; not built |

---

## 13. Figure List

| Figure | Description | File |
|---|---|---|
| 1 | Brainstorm sketch | [TEAM TO FILL] |
| 2 | Concept diagram C1 | [TEAM TO FILL] |
| 3 | Concept diagram C2 | [TEAM TO FILL] |
| 4 | Concept diagram C3 | [TEAM TO FILL] |
| 5 | Final design diagram | Section 4.2 (text diagram) |
| 6 | Landing page, before | `docs/design-change/before/landing-desktop.png` |
| 7 | Senior view, before | `docs/design-change/before/senior-mobile.png` |
| 8 | Caretaker view (phone), before | `docs/design-change/before/caretaker-mobile.png` |
| 9 | Caretaker view (desktop), before | `docs/design-change/before/caretaker-desktop.png` |
| 10 | Demo page, before | `docs/design-change/before/demo-desktop.png` |
| 11 | Redesigned views, after | `docs/design-change/after/` [pending] |

---

## 14. Research Sources

Assisting Hands Potomac. (2026, May 15). *Why do aging adults living alone have difficulty staying motivated?* https://assistinghandspotomac.com/why-are-older-adults-less-motivated-when-they-live-alone/

Doherty, W. J., & Thadhani, A. J. (1982). *The economic value of rapid response time* (IBM Report GE20-0752-0). IBM. https://www.vm.ibm.com/devpages/jelliott/evrrt1.html (no DOI; report page located, full text not read)

Fitts, P. M. (1954). The information capacity of the human motor system in controlling the amplitude of movement. *Journal of Experimental Psychology, 47*(6), 381-391. https://doi.org/10.1037/h0055392 (citation confirmed on PubMed, PMID 13174710; the DOI resolves to APA, whose page could not be opened to confirm)

Hick, W. E. (1952). On the rate of gain of information. *Quarterly Journal of Experimental Psychology, 4*(1), 11-26. https://doi.org/10.1080/17470215208416600 (DOI resolves to the SAGE record; page text was blocked)

Holt-Lunstad, J., Smith, T. B., Baker, M., Harris, T., & Stephenson, D. (2015). Loneliness and social isolation as risk factors for mortality: A meta-analytic review. *Perspectives on Psychological Science, 10*(2), 227-237. https://doi.org/10.1177/1745691614568352

Nielsen, J. (1994, updated 2024). *10 usability heuristics for user interface design.* Nielsen Norman Group. https://www.nngroup.com/articles/ten-usability-heuristics/

Nielsen, J. (2000, July 22). *End of web design* (statement of Jakob's law). Nielsen Norman Group. https://www.nngroup.com/articles/end-of-web-design/

The Clare. (n.d.). *Color therapy for seniors: Boost your mood in every season.* https://theclare.com/blog/color-therapy-for-seniors/

World Wide Web Consortium. (2024). *Web Content Accessibility Guidelines (WCAG) 2.2* (Success Criterion 1.4.3, Contrast (Minimum)). https://www.w3.org/TR/WCAG22/

Yap, A. F., Thirumoorthy, T., & Kwan, Y. H. (2016). Systematic review of the barriers affecting medication adherence in older adults. *Geriatrics & Gerontology International, 16*(10), 1093-1101. https://doi.org/10.1111/ggi.12616

---

## TODO before submission

1. [TEAM TO FILL] Video URL (title block).
2. [TEAM TO FILL] Figure 1 brainstorm sketch.
3. [TEAM TO FILL] Figures 2 to 4 rough concept diagrams.
4. [TEAM TO FILL] Figure 5, drawn final design diagram (optional upgrade).
5. [TEAM TO FILL] Figure 11, after screenshots from `docs/design-change/after/`.
6. [TEAM TO FILL] Sensitivity note for the decision matrix (optional).
7. [TEAM TO FILL] Number of ideas and actual group names from the brainstorm.
8. [TEAM TO FILL] Name of the visual reference used for the redesign, and confirmation that the peach and mint palette has shipped.
9. [TEAM TO FILL] Measured tap response time (Doherty threshold).
10. [TEAM TO FILL] Participants and results from the user test (Section 8.2).
11. [TEAM TO FILL] Confirm automatic 30-day and 24-hour data deletion is implemented.
12. [TEAM TO FILL] Contrast results for the redesigned palette.
13. [TEAM TO FILL] Involvement text for each of the three team members.
14. Interviews with at least one senior, one caretaker, and one nurse to validate or replace the proto-personas.
15. Open the Doherty and Thadhani report in full, and confirm the Fitts and Hick DOI landing pages, since the publisher pages could not be read.
