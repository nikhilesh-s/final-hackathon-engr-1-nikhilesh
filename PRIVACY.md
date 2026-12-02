# Privacy and data

Reach handles sensitive information (health, medication, location of a person who lives alone). This answers
the feedback to state exactly what is stored, where, and for how long.

## What is stored
| Data | Where | Retention today (built) | Retention target (planned, not yet built) |
|---|---|---|---|
| Check-in times and answers | Browser `localStorage` | Kept until the user clears the browser data or presses Reset | Auto-delete after 30 days |
| Medication names and times | Browser `localStorage` | Until the caretaker deletes them or presses Reset | Same |
| Meal log | Browser `localStorage` | Kept until browser data is cleared or Reset | Auto-delete after 30 days |
| Medication photo | Not implemented | No photos are captured or stored | Device only, never uploaded, deleted after 24 hours |

## What is not stored
- No accounts, passwords, email addresses, or phone numbers in the demo.
- No server database. No analytics. No advertising identifiers.
- No data is sent to an AI model or used to train one.

## Who can see what
- The senior sees their own tasks.
- The caretaker sees status, check-in times, medication and meal log. The caretaker does not see photos.
- The pairing code is random and is the only link between the two views.

## Known risks and honest limits
- `localStorage` is not encrypted and is cleared if the browser data is cleared.
- Anyone with the pairing code can view the caretaker dashboard, so the code must be shared privately.
- A real deployment would need a backend, encryption, consent, and compliance review (for example HIPAA)
  before handling real patients. The demo uses fictional data only.
- Users other than seniors (a nurse using the caretaker view for several clients) would need separate
  personas and stricter handling; this is listed as future work.
- The emergency escalation is a displayed alert. The demo never contacts real emergency services.
