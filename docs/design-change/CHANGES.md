# Design change: Reach visual redesign (Dec 1)

Screenshots: `before/` and `after/` use the same file names, URLs and window sizes. Headless Chrome on macOS clamps windows to a minimum width of 500 px, so the 390 px shots in both sets (`senior-mobile.png`, `caretaker-mobile.png`) show a 500 px layout cropped to 390 px. Two extra files, `after/senior-mobile-390.png` and `after/caretaker-mobile-390.png`, were rendered with true 390 px device emulation over the Chrome DevTools Protocol and show the real phone layout.

## Brief

The app worked but looked plain: system font, flat blue and green slabs, thin bordered cards. The redesign follows a reference of soft "bento" phone screens: white and warm surfaces, large pastel rounded cards, a big bold headline with tight leading, pill buttons with circular icon discs, and plenty of whitespace. Behavior is unchanged. `lib/*` and `tests/*` were not edited, and every store action and status calculation is called exactly as before.

## Palette

The two brand colors are the hero pastels: peach `#FFC293` and mint `#A4E3C7`. Two supporting pastels, sky `#C9E4F2` for medicine and butter `#F8E3A3` for meals, give each task its own card color, as in the reference. Text is a very dark ink `#14262B` on a warm off-white page `#FBF8F3`. Primary buttons use a deep teal `#1F5A55` with white text, and a warm red `#A8322A` (soft tint `#FBDCD6`, text `#7A1F17`) appears only on urgent alerts. All colors are CSS variables in `app/globals.css` and are exposed to Tailwind as `bg-peach`, `text-ink` and so on.

Pastel fills always carry dark ink text and never white text. Every real text/background pair is listed in `scripts/contrast.mjs` (29 pairs, all passing at the 4.5:1 body-text level, so no large-text exemption is needed):

| Pair | Ratio |
|---|---|
| Ink on peach / mint / sky / butter | 9.98 / 10.72 / 11.82 / 12.30 |
| Secondary ink `#3D5257` on peach (lowest pastel pair) | 5.27 |
| White on teal primary pill | 7.92 |
| White on urgent red | 6.66 |
| Red text on red tint (urgent banner) | 8.01 |
| White and mist text on the dark demo bar | 11.49 / 10.47 |

This meets the DESIGN.md contrast rule (WCAG 2.2 AA) and its "calm palette" rule: no saturated colors, with warm red kept for alerts only.

## Typography

Plus Jakarta Sans, loaded through `next/font/google` and self-hosted, replaces the system stack. It has open shapes and clear numerals, which suit low-vision readers. Headings use weights 700 to 800 with tight leading (0.98 to 1.08) and slight negative tracking, matching the reference. The base stays at 20 px, and all sizes are in rem, so text still scales with the browser's font setting (DESIGN.md: base 20 px, headings 28 px or larger, no thin weights). Times use tabular numerals so the clock does not jitter.

## Screens

- **Senior home** (Hick's and Fitts's laws): a greeting row with an avatar initial, a mint card with the time in large type and the next check-in in plain words, then exactly three choices at the bottom, within thumb reach. "I'm OK" is the largest peach hero card, which gives one clear primary action; "Took my medicine" (sky) and "I ate" (butter) sit side by side below it. Each choice is at least 112 px tall and carries an icon in a white disc next to its text label. Due-medicine reminders become sky cards with a full-width "Took it" pill. The check-in prompt is a peach-tint card. A dark pill toast ("Thank you, Margaret") with a mint check confirms each tap at once (Doherty threshold).
- **Caretaker dashboard**: a status card tinted by state (mint "All good", sky "Reminding", peach "Check on them", solid red "Urgent") shows the status word in 52 px type with an icon, plus the last check-in, missed-in-a-row count and caretaker name. Status is never shown by color alone. The alert banner and the emergency notice keep their text and buttons ("Acknowledge", "I'm on my way"). Check-ins appear as a row of rounded chips, each with an icon and a word (Answered, Missed, Upcoming). Medication and meal logs are tidy rows with a tinted icon disc and a status tag that pairs an icon with text. The medication manager uses soft, filled inputs and pill buttons. Layout uses container queries, so the dashboard works both full width and inside the demo's narrower column.
- **Demo**: a dark floating control bar sticks to the top. It holds the clock, a mint Play/Pause pill, a segmented speed control (the same `setSpeed` action, now as three toggle buttons with `aria-pressed`), skip and reset pills, and a live status line. The run instructions are a three-step list. The senior screen sits in a device mock with a rounded bezel, a notch pill, a status bar that shows the simulated time, and a home indicator.
- **Landing**: a large tight-leading headline, the existing description, a teal "Try the demo" pill with a circular arrow disc, white pills for the senior and caretaker views, the demo-data notice, and a phone mock built from the same bento cards with a floating "All good" caretaker chip.

## Motion

Motion is limited to short transform and opacity animations with an exponential ease-out (`cubic-bezier(0.23, 1, 0.32, 1)`). Buttons scale to 97% when pressed. Cards rise and fade in with a short stagger. The confirmation toast pops in. An unacknowledged alert gives off a soft red ring pulse; the pulse stops once the alert is acknowledged. Under `prefers-reduced-motion: reduce`, all of these are switched off.

## Accessibility, kept or improved

- Touch targets are 56 px or larger everywhere, including the demo bar's controls (Fitts's law).
- A 3 px ink focus ring with offset appears on every control. On the dark bar the ring is mint, so it stays visible.
- Icons are inline SVG from one shared set (`components/Icons.tsx`), are always `aria-hidden`, and always sit next to a text label. The old Unicode check marks became SVG icons.
- All existing `aria-label`, `role="status"`, `role="alert"` and `aria-live` hooks are kept.
- A viewport meta tag is set through Next's `viewport` export, and the layout was checked at a true 390 px width.
