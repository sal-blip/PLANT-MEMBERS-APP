# Free Plant Drop loading review

[Overskill preview](https://preview-erybvr.overskill.app/) · [My Tickets](https://preview-erybvr.overskill.app/tickets) · [Winners](https://preview-erybvr.overskill.app/winners)

**Preview 1028868** deployed and passed Overskill verification. The eight updated source files matched the local copies. Production was left unchanged.

## What changed

- The giveaway reserves space for the description and photo while it checks the schedule. The details fade in over 200 milliseconds and the photo appears independently when it loads. A failed photo leaves a sprout in the same frame. The animation respects reduced motion and does not repeat with the countdown.
- Between drawings the signup panel uses the space otherwise reserved for the photo. Preregistration remains separate from drawing entry.
- Signing in preserves the public schedule while resetting private form state for the member. Overlapping display requests can share a session lookup. The app discards completed reads. Drawing claims and access checks stay separate.
- My Tickets fetches history, profile and wins in parallel. A slow wins response leaves tickets usable. A failed refresh keeps the last loaded history with a retry. An initial failure has its own error state.
- Winners reserves room for results. An unavailable entrant count or wins lookup no longer implies that the count is zero.
- Admin, notification management and CRM tools load on their respective routes. The initial scripts and styles referenced by the local builds went from 722 KB to 662 KB before compression. The service worker may still fetch extra files for offline use.

## Test results

Chromium simulations used local builds from the previous Overskill source and the revised source. The tests added 530 ms to the schedule response, 220 ms to session reads and 360 ms to other API responses. The scores sum browser layout shifts without recent user input during each test. Lower means less movement. These numbers measure visual stability and do not predict real-device load times.

| Screen | Phone 375 px, before → after | Desktop 1152 px, before → after |
| --- | ---: | ---: |
| Open drawing, guest | 0.3964 → 0.0018 | 0.0699 → 0 |
| Open drawing, member | 0.3964 → 0.0018 | 0.0686 → 0 |
| Between drawings | 0.3507 → 0.1371 | 0.2226 → 0 |
| My Tickets | 0 → 0 | 0 → 0 |
| Winners | 0.2947 → 0 | 0.095 → 0 |

The between-drawings phone view still changes height when the signup form replaces the image space. Signed-in schedule reads fell from two to one on both Home and My Tickets. Session reads fell from six to two on Home and six to four on My Tickets.

| Waiting for a schedule | Between drawings |
| --- | --- |
| <img src="loading-review/drop-waiting.png" width="285" alt="Schedule placeholders on a phone"> | <img src="loading-review/drop-signup.png" width="285" alt="Free preregistration and care tip once the schedule is known"> |

## Verification boundaries

Local type checks and builds passed. Tests covered guest signup, the signed-in return, sample drawing isolation, broken images, unavailable schedule, failed history and winner requests, reduced motion and a successful retry with saved ticket history. All member actions were simulated. No drawing entries, winner selections, CRM messages, production changes or paid AI builds were made.

The live app returned its initial files with long-lived caching on versioned assets. Production served a different build from the starting preview. The workspace network returned 403 for the preview host and the three supplier photo requests. Check an installed phone with real photos and a populated account before release.
