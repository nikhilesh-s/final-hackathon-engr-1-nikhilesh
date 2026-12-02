# Reach: video script and shot list

## 1. Overview (one screen)

| Item | Detail |
|---|---|
| Project | Reach, "Technology reaches out FOR you" |
| Links | Live: https://reach-engr1-nikhilesh.vercel.app (demo at /demo, senior at /senior, caretaker at /caretaker) |
| Runtime | About 4:50 (class minimum 3:00, no max). Trim options: cut shot 18 or shorten shot 12 to land near 4:30 |
| Speakers | Maryam Jaweed (project lead): summary, users, define, lessons. Luke Huang (media lead): process, concepts, matrix, redesign, user test. Nikhilesh S. (technical lead): live demo, design laws, privacy |
| Tools | Slides: Google Slides or Canva (outline in section 4). Screen and camera: Zoom, OBS or Canvas Studio. Edit: Kapwing or any editor |
| Format | 1920x1080, 30 fps, MP4. Upload to YouTube (Unlisted is fine) |
| Recording tips | 1080p. Quiet room, soft furnishings, no fan. Headset or phone mic held near. Record each voiceover as its own clip. Screen demo at 100% browser zoom, bookmarks bar hidden, notifications off (Do Not Disturb). Phone mode: open /senior in a 390 px wide window (DevTools device toolbar, or a real phone). Use /demo for the escalation, with the phone and caretaker panels side by side |
| Honesty rules | No invented test results. Slide 12 and shot 21 to 23 are a fill-in template: every [TEAM TO FILL] must be replaced with real data or the segment is cut. No dimensions on mockups. The emergency alert is a displayed DEMO only; say so on camera |
| Known gap | The folder docs/design-change/after does not exist yet (only docs/design-change/before: caretaker-desktop, caretaker-mobile, demo-desktop, landing-desktop, senior-mobile). Take the "after" shots from the live site (same five screens) before recording |

## 2. Shot list

Timecodes are targets. V = visual type: SLIDE, SCREEN (screen recording), CAM (camera).

| # | Timecode | Visual | On-screen text | Voiceover (short) | Speaker | Asset / where to get it |
|---|---|---|---|---|---|---|
| 1 | 0:00-0:12 | SLIDE 1 title card, music bed low | Reach. Technology reaches out FOR you. Maryam Jaweed, Luke Huang, Nikhilesh S. ENGR 1 Final Hackathon | Hook: "What if help came to you?" | Maryam | Slide 1; royalty-free music (YouTube Audio Library) |
| 2 | 0:12-0:35 | SLIDE 2 | Seniors alone. "Reach out if you need help" fails. One tap, then Reach reaches out FOR them | Summary of the problem and the app | Maryam | Slide 2; sources: Assisting Hands Potomac, The Clare (PRODUCT_SPEC.md Sources) |
| 3 | 0:35-0:50 | SLIDE 3 | Who it is for: 65+, alone, takes medication, low vision, low motivation. Also: the caretaker | Users: senior and caretaker | Maryam | Slide 3; ICP table in PRODUCT_SPEC.md section 2 |
| 4 | 0:50-1:00 | SLIDE 4 | Design criteria: Text 20 px+. Buttons 56 px+. Contrast 4.5:1. One primary action. No sign-in for seniors | Criteria in plain words | Maryam | Slide 4; PRODUCT_SPEC.md section 2, DESIGN.md |
| 5 | 1:00-1:25 | SLIDE 5 (d.school diagram, Empathize/Define/Ideate lit) | Stanford d.school: Empathize, Define, Ideate, Prototype, Test | Walk through the first three steps | Luke | Slide 5; DECISIONS.md #9; persona, POV and HMW artifacts from the team report |
| 6 | 1:25-1:45 | SLIDE 6 | Three concepts: C1 Telegram bot. C2 Web app, senior and caretaker views. C3 Wearable or sensor | Describe each concept in one sentence | Luke | Slide 6; DECISIONS.md #8 |
| 7 | 1:45-2:05 | SLIDE 7 (decision matrix table) | Totals: C1 5.70. C2 8.85. C3 3.85. Winner: C2 web app | Why C2 won: cost, one-night feasibility, caretaker visibility | Luke | Slide 7; DECISIONS.md matrix (LOCKED, reuse as-is) |
| 8 | 2:05-2:15 | SLIDE 8 (Prototype step lit) | Prototype: wireframes, then a working build | Prototype in one sentence | Luke | Slide 8; team wireframes |
| 9 | 2:15-2:30 | SLIDE 9 before/after split | Before / After: what we changed and why | Explain 2 to 3 concrete changes | Luke | Before: docs/design-change/before/*.png. After: screenshots of the live site, same screens, saved to docs/design-change/after/ (does not exist yet). No dimensions drawn on images |
| 10 | 2:30-2:42 | SCREEN: /demo, full page, 100% zoom | Live demo. Demo data only | Set up the two panels: phone left, caretaker right | Nikhilesh | https://reach-engr1-nikhilesh.vercel.app/demo |
| 11 | 2:42-2:52 | SCREEN: press Reset, then Play (speed "1 hour in 12 s") | Clock: 8:00 AM, status green | Show the hourly check-in appear | Nikhilesh | /demo controls: Reset, Play |
| 12 | 2:52-3:02 | SCREEN: tap "I'm OK" on the phone | I'm OK: tap 1 of 1. Status stays green | One tap and done, instant feedback | Nikhilesh | Senior panel on /demo |
| 13 | 3:02-3:10 | SCREEN: ignore the phone, let a check-in pass | Senior ignores it | Say: now the senior does not answer | Nikhilesh | Same screen |
| 14 | 3:10-3:20 | SCREEN: click "Skip to 3 missed check-ins" (jumps to 11:00 AM) | Skip to 3 missed check-ins. Status line: Missed in a row: 3 | Explain the shortcut, three missed in a row | Nikhilesh | Button in DemoControls on /demo |
| 15 | 3:20-3:30 | SCREEN: caretaker banner appears, zoom on caretaker panel | Caretaker alerted automatically. Level 2 | Banner appears with no one asking for help | Nikhilesh | Caretaker panel on /demo |
| 16 | 3:30-3:38 | SCREEN: click "Acknowledge" | Acknowledged. Caretaker is on it | Caretaker acknowledges | Nikhilesh | Button labeled Acknowledge |
| 17 | 3:38-3:48 | SCREEN: Skip forward (Skip +1 hour) until the "Escalate to emergency services" card shows, then zoom on "DEMO ONLY: no real call is made." | Step 3 of the ladder. DEMO ONLY: no real call is made | Explain step 3 after 6 hours, displayed only | Nikhilesh | Needs a second run: Reset, skip to 3 missed (11:00 AM), do NOT acknowledge, press Skip +1 hour three more times (red panel appears at 2:00 PM, 6 hours after 8:00). Record as a separate take; confirm the card appears before filming |
| 18 | 3:48-3:55 | SLIDE 10 (escalation ladder) | 1 Repeat reminder (10 min). 2 Notify caretaker (3 missed). 3 Emergency alert shown (6 hours) | Recap the ladder | Nikhilesh | Slide 10; PRODUCT_SPEC.md F5 |
| 19 | 3:55-4:12 | SLIDE 11, with 3 to 4 cutaways of the app | Hick: 3 choices. Fitts: big buttons. Jakob: familiar layout. Doherty: under 400 ms. Proximity. Contrast 4.5:1 | One sentence per law, shown on the app | Nikhilesh | Slide 11; cutaways of /senior (390 px) and DESIGN.md table |
| 20 | 4:12-4:28 | SLIDE 12 | Privacy: stored in your browser only. No accounts. No server database. No AI training. Cleared after 30 days | Say exactly what is stored, where, how long, and honest limits | Nikhilesh | Slide 12; PRIVACY.md |
| 21 | 4:28-4:40 | SLIDE 13, then CAM or SCREEN (live user test) | User test: [TEAM TO FILL: number] participants, [TEAM TO FILL: who and where] | Method: task, questions, how we measured | Luke | Slide 13; real test footage or screen share, with permission from the participant |
| 22 | 4:40-4:50 | SLIDE 13 results | Task success [TEAM TO FILL]. Time to first tap [TEAM TO FILL]. Rating [TEAM TO FILL] out of 5. One quote: "[TEAM TO FILL]" | Read only real numbers | Luke | Test notes sheet |
| 23 | 4:50-5:00 | SLIDE 14 end card | Lessons. Thank you. Repo and live links | Lessons, thanks, next steps | Maryam | Slide 14; repo github.com/nikhilesh-s/final-hackathon-engr-1-nikhilesh |

Note on timing: the table sums to about 5:00 if every shot runs at its target. To reach 4:30, trim shots 8, 13 and 18 and tighten 10 to 11.

## 3. Voiceover script

Short, warm, one idea per sentence. Seconds are approximate. Bracketed text is for the team to fill, never to invent.

### Section A. Open and summary (0:00-0:35, about 35 s). Maryam
What if help came to you, instead of waiting for you to ask?
We are Maryam, Luke and Nikhilesh. This is Reach.
Many older adults live alone. Some feel low and tired. Some are weak or sick.
We usually tell them: reach out if you need help.
But a person who feels unwell often cannot.
So Reach flips that idea. The app checks in on a schedule. The senior taps one button.
If there is no answer, Reach contacts a trusted caretaker for them.
Technology reaches out for you.

### Section B. Users and design criteria (0:35-1:00, about 25 s). Maryam
Our main user is a senior, age sixty-five or older, who is often alone.
They may take daily medication, skip meals, and have weaker eyesight.
Our second user is the caretaker. That could be a family member or a nurse.
So we set clear design criteria.
Large text. Large buttons. Strong contrast. One main action on each screen.
And no sign-in for the senior.

### Section C. Design process (1:00-1:25, about 25 s). Luke
We followed the Stanford d.school process.
First, Empathize. We read about why older adults lose motivation when they live alone. [TEAM TO FILL: add any interview or conversation you actually had.]
Second, Define. We wrote a point of view and asked how might we questions.
Third, Ideate. We brainstormed many ideas and kept three.
Next come Prototype and Test, which you will see soon.

### Section D. Three concepts and the decision matrix (1:25-2:05, about 40 s). Luke
Concept one was a Telegram check-in bot with a human follow-up.
Concept two was a web app with a senior view and a caretaker view.
Concept three was a wearable or sensor device.
We scored each one on six criteria. Accessibility, cost, feasibility in one night, caretaker visibility, ease of demonstration, and privacy.
The web app scored eight point eight five.
The bot scored five point seven. The wearable scored three point eight five.
The web app won for three reasons. It costs nothing. It works on any phone. And we could build it in one night.

### Section E. Prototype and redesign (2:05-2:30, about 25 s). Luke
Then we built a prototype.
Here is our first version. And here is the new one.
[TEAM TO FILL: name two or three real changes you made, for example fewer buttons on the senior screen, bigger tap targets, clearer caretaker status. Say why, tied to what you saw.]
Each change made the screen simpler to read and easier to tap.

### Section F. Live demo (2:30-3:55, about 85 s). Nikhilesh
Now the live demo. This is our demo page. The phone is on the left. The caretaker screen is on the right.
Everything here is demo data. Nothing is sent anywhere.
I press Play. A simulated hour passes in about twelve seconds.
The phone asks: are you OK? The senior taps one big button. That is all it takes.
Now let's say the senior does not answer.
To save time, I use Skip to three missed check-ins.
Three check-ins in a row have been missed.
Look at the caretaker screen. An alert banner appears. Nobody had to ask for help.
The caretaker taps Acknowledge. Now the family knows someone is on it.
If nobody responds for six hours, step three shows an emergency alert.
This one is for display only. No real call is made.
So the ladder has three steps. A reminder. Then the caretaker. Then the emergency alert.

### Section G. Design laws (3:55-4:12, about 17 s). Nikhilesh
We used design laws on purpose.
Hick's law: only three choices on the senior screen.
Fitts's law: big buttons, placed where a thumb reaches.
Jakob's law: it looks like apps people already know.
Doherty threshold: every tap answers in under four hundred milliseconds.
Proximity: each task sits next to its button.
And all text has a contrast ratio of at least four point five to one.

### Section H. Privacy (4:12-4:28, about 16 s). Nikhilesh
Reach handles sensitive information, so we are clear about it.
Everything is stored in the browser on that device. There are no accounts and no server database.
Check-in history is deleted after thirty days. Pill photos stay on the device and are deleted after one day.
Nothing is used to train an AI model.
One honest limit: the browser storage is not encrypted. A real launch would need encryption and a health privacy review.

### Section I. User test (4:28-4:50, about 22 s). Luke
**This section is a template. Fill every bracket with real results, or cut it.**
We tested Reach with [TEAM TO FILL: number] people. [TEAM TO FILL: who they were, for example a grandparent or a senior neighbor].
We gave one task: respond to a check-in.
We asked: Was it clear what to do? Was anything hard to read or tap? Would you want this for yourself or someone you love? What would you change?
We also measured: did they finish the task, how many seconds to the first tap, and a one to five ease rating.
Results: [TEAM TO FILL: number] of [TEAM TO FILL: number] finished. First tap took [TEAM TO FILL] seconds on average. The average ease rating was [TEAM TO FILL] out of five.
One person said: "[TEAM TO FILL: real quote]."
Because of this, we plan to [TEAM TO FILL: real change].

### Section J. Lessons and close (4:50-5:00, about 10 s). Maryam
We learned to design for the person who cannot ask for help.
Small, simple screens work best.
Thank you for watching. Find the code and the live app below.

## 4. Slide outline (14 slides, Google Slides or Canva)

Use large text (30 pt or more), one idea per slide, calm blue and green with a warm red for alerts only. No dimensions on any mockup. Alt text on every image.

| # | Exact title | Bullets |
|---|---|---|
| 1 | Reach: Technology reaches out FOR you | Maryam Jaweed, Luke Huang, Nikhilesh S. / ENGR 1 Final Hackathon: Making an Accessible World / Live app link |
| 2 | The problem and our idea | Seniors alone often cannot "reach out" / Reach asks for one tap and contacts a caretaker if there is none / Free, works on any phone |
| 3 | Who we designed for | Senior: 65+, alone, takes medication, low vision / Caretaker: family member or nurse / Bay Area first |
| 4 | Design criteria | Text 20 px or larger, buttons 56 px or larger / Contrast at least 4.5:1, calm colors / One main action per screen, no sign-in for seniors |
| 5 | Our process: Stanford d.school | Empathize, Define, Ideate, Prototype, Test (diagram) / What we made at each step: personas, point of view, how might we questions, brainstorm / Personas are labeled as assumptions until real interviews |
| 6 | Three concepts | C1: Telegram check-in bot with a human follow-up / C2: Web app with senior and caretaker views / C3: Wearable or sensor device |
| 7 | Decision matrix: C2 wins | Six weighted criteria (accessibility 25%, cost 20%, feasibility 20%, visibility 15%, demo 10%, privacy 10%) / Totals: C1 5.70, C2 8.85, C3 3.85 / Web app: free, no install, buildable in one night |
| 8 | Prototype | Wireframes first, then a working build / Senior view: three big buttons / Caretaker view: status, log, alerts |
| 9 | Before and after: redesign | Before screens from docs/design-change/before / After screens from the live site / Three changes and the reason for each [TEAM TO FILL] |
| 10 | The escalation ladder | Step 1: repeat reminder after 10 minutes / Step 2: three missed check-ins, notify caretaker / Step 3: six hours of silence, emergency alert shown (demo only) |
| 11 | Design laws we applied | Hick: three choices. Fitts: big buttons by the thumb. Jakob: familiar layout / Doherty: response under 400 ms. Proximity: task and button together / Contrast 4.5:1, checked by a script |
| 12 | Privacy and data | Stored in the browser only, no accounts, no server database, no AI training / Check-ins and meals deleted after 30 days, pill photos after 24 hours, never uploaded / Limits: not encrypted, real use needs encryption and review |
| 13 | User test | Method: task given, questions asked, measures (completion, seconds to first tap, 1 to 5 rating) / Results: [TEAM TO FILL] participants, [TEAM TO FILL] completion, [TEAM TO FILL] average time and rating / Quote and what we changed [TEAM TO FILL] |
| 14 | Lessons and thank you | Design for the person who cannot ask / Keep every screen simple and test early / Repo: [TEAM TO FILL] / Live: https://reach-engr1-nikhilesh.vercel.app |

User test question list for slide 13 (ask exactly these, in this order):
1. In your own words, what do you think this app does?
2. (Task) Your phone asks "Are you OK?" Please respond.
3. Was anything hard to read or tap? (yes or no, then explain)
4. How easy was it, from 1 (very hard) to 5 (very easy)?
5. Would you want this for yourself or someone you love? Why or why not?
6. What one thing would you change?

Metrics to record: task completion (yes or no), seconds to first tap, ease rating 1 to 5, count of "hard to read or tap" answers, and a short quote each. Get permission before filming or quoting anyone.

## 5. Checklists

### Pre-record checklist
- [ ] Replace every [TEAM TO FILL] in this file and in the slides with real data, or cut that line
- [ ] Create docs/design-change/after with five live-site screenshots matching the "before" set
- [ ] Remove dimensions and measurement labels from all mockups
- [ ] Final slides built (14) and checked for contrast and font size
- [ ] Quiet room, door closed, phone silenced, Do Not Disturb on
- [ ] Recording at 1920x1080, mic tested with a 10 second clip
- [ ] Browser at 100% zoom, bookmarks hidden, extra tabs closed
- [ ] /demo loads; press Reset; confirm: Play runs the clock, "I'm OK" works, "Skip to 3 missed check-ins" jumps to 11:00 AM, caretaker banner and Acknowledge work
- [ ] Confirm the "Escalate to emergency services" card with "DEMO ONLY: no real call is made." appears by skipping forward without acknowledging (shot 17)
- [ ] /senior opens at 390 px wide for any phone-only cutaway
- [ ] User test consent obtained, test notes saved
- [ ] Script read aloud once to check timing

### Editing checklist
- [ ] Rough cut to between 4:30 and 5:00 (class minimum 3:00)
- [ ] Title card at 0:00 (slide 1)
- [ ] Captions on: auto-generate, then correct names (Reach, Hick, Fitts, Jakob, Doherty, d.school)
- [ ] Section labels or lower-third text at each section start
- [ ] Zoom or highlight the clicked button during the demo
- [ ] Balance audio, music under the voice, remove long silences
- [ ] Every user-test number matches the real notes
- [ ] End card (slide 14): repo link and https://reach-engr1-nikhilesh.vercel.app on screen for at least 5 seconds
- [ ] Export MP4 1080p; upload to YouTube; add captions, description with repo and live links, and the team names
- [ ] Thumbnail text: "Reach: help that comes to you" with a phone and caretaker screen; high contrast, 3 to 5 words
