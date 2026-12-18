# Free Plant Drop and House Plant Club · Q1 rollout

December 18, 2026 · Engineering preview only · Club `1016279` · Free Plant Drop `1016262`

Free Plant Drop opens first. House Plant Club has one member app with a smaller Q1 experience. The wider Club opens later, with Q2 as a target. Release access and pricing are independent.

## Try the two previews

- [Free Plant Drop](https://preview-erybvr.overskill.app/) → **Open House Plant Club** → [Club handoff](https://preview-erblbx.overskill.app/join?src=plant_drop). Guests go through Club sign-in and return to Launch Pad. Signed-in Club members go straight there. The link carries attribution only. It cannot grant access or create an entry.
- [Review Launch Pad as a Q1 member](https://preview-erblbx.overskill.app/dashboard?view=early). Authorized staff can choose **Exit member preview**. A normal member cannot elevate their access by changing the URL. The review tour does not mark the staff member’s tour complete. Use test accounts because the two environments share member data.
- First visit includes a four-step welcome specific to Q1. Finishing or skipping it saves the preference independently of the main tour. Members can replay it.
- Main menu includes Launch Pad, Plant Answers and Rewards. Membership, settings, theme and sign-out sit below. Launch Pad links to the Plant Care Library, Shop Discounts, the gear guide, membership comparison and the existing drawing and entries. Community posting, games, challenges and full classes stay outside the limited member routes.
- Rewards shows the existing balance if available and a planned state otherwise. The visit does not award points or tickets. Keep the current quiz or share rule for the same fourth ticket. Decide whether a future Club visit replaces an action or earns a separate reward before implementing it.

## Who sees what

| Verified Club context | Q1 preview | Permission boundary |
| --- | --- | --- |
| Guest | Public areas and sign-in | No private member data |
| Active member with no assigned role, member or space moderator | Limited | Moderation is separate from development access |
| Active admin, creator or team member recognized by the app | Full navigation with optional Q1 review | Existing admin checks still apply |
| Proposed `q2_tester` role | Full navigation once provisioned | No staff permissions conferred |
| Revoked or invalid session | Require denial by the managed server | No automatic reactivation through Plant Drop |

These are presentation rules in the Club preview. **Do not publish as an access boundary.** The new routing is enabled only on the preview host. The existing app supports admin, moderator and member roles. The tester role has not been created or assigned. Community titles, paid tiers, Founder pricing and release access do different jobs.

## Before opening Q1 to members

1. **Prove shared identity.** Use the same Overskill account in both apps on a phone. Check a new signup, an existing account, a signed-out browser, a revoked account and a second device. Record whether the Club asks for sign-in again. Confirm a single verified platform identity maps to each app’s own user ID. Never join accounts on display name, matching local numeric IDs or unverified email. No tickets, addresses or authentication tokens travel in the link. If native sign-in cannot deliver this, design a server-verified, short-lived, single-use handoff.
2. **Enforce permissions at the server.** Inspect the managed endpoints and entity policies in an isolated preview. Validate the app and current active user from the trusted request context. Allow Q1 reads for published answers, guides, offers and member-owned resources. Allow only appropriate account operations. Retain ownership checks and deny drafts, other members’ data and unfinished read/write operations, including direct API calls. Staff operations require their own permissions even for testers. Verify revocation on existing sessions. Never change shared production policies as part of a preview test.
3. **Reconcile accounts.** The review found eight registrations including one revoked account and thirteen profiles across nine user IDs. Re-check the current roster before granting anything. Identify duplicates, staff and test accounts. Preserve ticket ownership, saved Library items and legacy passes. Record the approved early cohort’s Founder eligibility separately from billing. No automatic upgrades or deletions.
4. **Verify and release.** Try each row in the table with real test accounts. Confirm the public answer URLs and guide links still work. Only after the server tests pass, enable the production Club host for Q1 and review the release before publishing. Keep the full experience available to authorized testers. Retire the limited welcome and sales emphasis when the wider launch is approved.
5. **Remember ClickFunnels.** Later, send one welcome sequence per verified identity regardless of which app they joined first. Decide the brand, consent rules and timing before enabling email. The in-app tour is separate.

## Connect real pricing later

| Club tier | Founders launch | Standard offer |
| --- | --- | --- |
| Bronze | Free | Free |
| Silver | $7 for year one | $7 monthly or $70 annually |
| Gold | $27 for year one | $27 monthly or $270 annually |
| Platinum | $47 for year one | $47 monthly or $470 annually |
| Diamond | $297 once | $1,497 once for new buyers |

Paid enrollment remains closed. Diamond never renews. The three annual offers transition at the start of year two. Decide the renewal cadence and confirm that the provider supports the introductory term and disclosed renewal price before selling. Never assume an annual plan at the introductory price will increase automatically.

- **Provisioning.** Record each approved Club offer in a server-owned mapping keyed by app, environment, Overskill product plan ID and provider plan ID. Store tier, Founders or standard offer, term, currency, price in cents, benefits and renewal terms. Use a free membership record for Bronze. Keep existing passes separately until their benefit mapping is approved.
- **Reading.** The preview reads the Overskill SDK entitlement list and checks the existing pass through `/api/funnel/sync-tier`. The display mapping in `src/lib/clubRelease.ts` is intentionally empty until real IDs are approved. Match both `product_plan_id` and `plan_id`. Require active access, valid term and unexpired period for subscriptions. Preserve access through the end of a paid period after scheduled cancellation. Resolve overlapping valid plans to the highest tier for display and flag overlaps for reconciliation. Never infer a plan from a price, guide purchase or badge.
- **Purchasing.** Resolve the offer on the server for the signed-in member. Show the exact total, renewal and effective date before checkout. After a verified payment, reconcile the provider record and Overskill membership. Process each event once and re-read current state on delayed, duplicate or reversed events. The client’s success screen cannot grant access. Re-check access on every paid operation.
- **Changes.** Confirm upgrades only after successful payment. Schedule downgrades at term end. Test cancellation, refunds, payment failures, duplicate events, guide purchases, existing passes and account switching with isolated test data. Keep automated plan grants and payments off until approved.

## Developer handoff

The Free Plant Drop invitation is in `src/components/PlantAcademyOffer.tsx`. It switches by hostname. The Club handles that link in `src/components/GuideHandoff.tsx`. The new route selection in `src/components/ClubRelease.tsx` checks the Overskill session and `/api/members/config` on entry and window focus. The Q1 screens live in `src/components/EarlyClub.tsx`. The app records one Q1 welcome visit in the existing private activity journal. It leaves the full tour’s `tour_done` flag untouched.

Use `src/hooks/useClubPlan.ts` for display. Keep the source of the approved plan mapping and access decisions on the server. The exported `src/worker.js` identifies itself as a scaffold. Overskill generates the actual API worker separately. Normal app-file uploads did not change its permissions. To add enforcement, first identify and test a preview-isolated method of editing the managed endpoints. Obtain approval before using paid generation or changing any shared policy.

### Checks completed with simulated accounts

- Both projects passed TypeScript and Vite builds. Confirmed the changed files by reading them back from Overskill.
- Verified the mobile invitation locally. Overskill verified the Free Plant Drop deployment. The development network refused the hosted Drop URL, so a real browser trip across both hosted apps remains open.
- Tested the Club’s mobile and desktop navigation, direct routes, optional staff review, no-role users, moderators and tester behavior. Tested the tour with previous completion, no previous completion, skip and replay. Checked the link back to entries and closed enrollment text.
- Tested the plan matcher with absent, duplicate, expired, paused, mismatched and valid grants. Checked the lifetime and annual terms separately. No payment, signup, role change or ticket was required.

### Platform references

[Roles and permissions](https://www.overskill.com/help/articles/roles-and-permissions-in-your-app) · [Server authentication context](https://www.overskill.com/help/articles/using-getauthcontext-in-a-custom-endpoint) · [App signup](https://www.overskill.com/help/articles/how-your-app-s-users-sign-up) · [Prices and subscriptions](https://www.overskill.com/help/articles/setting-prices-and-subscriptions)
