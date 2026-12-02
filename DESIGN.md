# Design contract

Rules every screen must follow. Each rule is cited in the report.

## Principles and where they apply
| Principle | Rule in this app |
|---|---|
| Visual hierarchy | One primary action per screen, largest and highest contrast element on the page |
| Recognizable icons | Pill, fork-and-knife, heart, check mark; always paired with a text label |
| Jakob's law | Layout resembles familiar phone apps (big list of tasks with checkboxes, like a to-do or Instagram feed) |
| Hick's law | At most three choices on the senior home screen |
| Fitts's law | Touch targets 56 px or larger, placed at the bottom within thumb reach |
| Doherty threshold | Every tap responds in under 400 ms, with immediate visible confirmation |
| Law of proximity | A task and its checkbox sit together; unrelated groups are separated by whitespace |
| Contrast | Text 4.5:1 or better, large text 3:1 or better (WCAG 2.2 AA); a script checks every color pair |
| Instagram as a case study | Simple icon vocabulary, strong visual hierarchy, instant feedback on a tap |

## Visual
- Base font 20 px, headings 28 px or larger, Plus Jakarta Sans (weights 600-800 for headings), no thin weights.
- Calm palette: soft blue and green with a warm red used only for alerts. No highly saturated colors.
- Light theme default, with a higher-contrast option.
- Status colors are never the only signal; each carries text ("All good", "Check on them", "Urgent").

## Interaction
- No sign-in for the senior. No forms in the senior view.
- Every action is undoable within a few seconds.
- Reminders repeat until the task is checked off.

## Accessibility checklist
- [ ] Contrast script passes for every color pair
- [ ] Every control reachable by keyboard with a visible focus ring
- [ ] Text scales with the browser's font setting
- [ ] Screen reader labels on every button
- [ ] Works at 390 px wide
