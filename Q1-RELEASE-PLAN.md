# Free Plant Drop and House Plant Club · Q1 rollout

December 19, 2026 · Q1 navigation in preview · Membership live · [Club preview `1017805`](S3-UPDATE-PLAN.md) · Free Plant Drop `1016353`

Free Plant Drop opens first. House Plant Club has one member app with a smaller Q1 experience. The wider Club opens later, with Q2 as a target. Release access and pricing are independent.

## Try the two previews

- [Free Plant Drop](https://preview-erybvr.overskill.app/) → **Open House Plant Club** → [Club handoff](https://preview-erblbx.overskill.app/join?src=plant_drop). Guests go through Club sign-in and return to Launch Pad. Signed-in Club members go straight there. The link carries attribution only. It cannot grant access or create an entry.
- [Review Launch Pad as a Q1 member](https://preview-erblbx.overskill.app/dashboard?view=early). Authorized staff can choose **Exit member preview**. A normal member cannot elevate their access by changing the URL. The review tour does not mark the staff member’s tour complete. Use test accounts because the two environments share member data.
- First visit includes a four-step welcome specific to Q1. Finishing or skipping it saves the preference independently of the main tour. Members can replay it.
- Main menu includes Launch Pad, Plant Answers and Rewards. Membership, settings, theme and sign-out sit below. Launch Pad links to the Plant Care Library, Shop Discounts, the gear guide, membership comparison and the existing drawing and entries. Community posting, games, challenges and full classes stay outside the limited member routes.
- The [test drawing](https://preview-erybvr.overskill.app/?entryTest=1) is available without an open giveaway. Sign in with a test account. **My Collection** in the sample shows test tickets separately from drawing history. Nothing from the test counts toward prizes.
- The Club invitation carries the drawing reference through sign-in. Use **Return to Plant Drop** to get back to the sample. The Club visit does not issue a ticket yet.

## What earns an entry

The old four-ticket rule came from the original set of activities. Each enabled activity now counts independently in preview. The current test offers five.

| Activity | When it counts |
| --- | --- |
| Enter | Once at the start. The sample skips the phone field. |
| First return | Claim six hours or more after entry. |
| Second return | Claim six hours or more after the first return. |
| Plant quiz | Complete all four questions after entry. |
| Share | Choose Facebook, text, email or copy, then claim. All channels share one ticket. This records intent only. External delivery cannot be verified. |
| Visit the Club | Pending. The invitation works independently of the drawing. |

**Preview storage.** Free Plant Drop uses GET and POST `/api/preview/entries` with a separate test table keyed by team, member, drawing and activity. The sample ID is `preview-sample`. The server reports the same six method names for now. The screens exclude the unavailable Club claim and derive the total from available activities. Per-drawing method selection in Admin is still open. Test claims never enter the winner pool.

**Club verification.** Overskill blocks a handler from calling another Overskill app host. The preview server rejects Club claims. An offline prototype signs a short-lived receipt bound to the verified platform account, drawing and time. Plant Drop verifies it locally with a public key and records the visit once. Before connecting it, confirm both apps provide the same stable platform identifier, that the managed runtime supports signing and private key storage, and that key rotation and membership checks work. Never trust a return link alone.

**Before live use.** Start the new rules with a fresh drawing. Earlier quiz and share awards used the same field and cannot be distinguished reliably. Preserve existing awards and finish active drawings under their posted rules. The preview treats a previous combined award as a share when overlaying an open draw for testing. Do not use that assumption to migrate real tickets. Verify a claim race, two accounts, two devices, closure during a claim, a changed draw ID, published rules, totals and the winner selection process in isolation before changing live behavior.

**Verification limits.** Simulated Facebook, text, email and copy actions requested a single sharing ticket each in independent test sessions. No messages were sent. Simulated 375 px and 1152 px browser tests earned all five tickets, reloaded, followed the menu to My Collection, made a Club round trip, rejected mismatched data and handled a reduced activity list. Local SQLite tests covered duplicate entries, wrong accounts, closed drawings and expired visit receipts. Overskill’s checks only cover the served preview HTML. This workspace could not reach the hosted Drop domain directly. A signed-in hosted test remains open.

## Club rewards test

[December 22 preview and integration handoff](rewards/README.md) · Preview 1030697 displays the revised points schedule. The v1 test service described below still records a single unit per daily visit.

- For a regular signed-in Q1 member, the Club checks `GET /api/rewards` before requesting a daily point from `POST /api/rewards/check-in`. The Eastern calendar day determines eligibility. The Rewards screen advances the member’s own read marker through `POST /api/rewards/seen`. Staff reviewing the member experience skip automatic check-ins. These points have no cash value and do not convert into tickets.
- Preview records are separate from member data. The builder reports a single conditional insert for the daily award. It could not add a database uniqueness constraint. Verify simultaneous check-ins across tabs and devices with a signed-in test account. Confirm one new point per Eastern day, no duplicate history, correct badge clearing and account isolation. Add a unique constraint before relying on real awards.
- The preview also contains unused visit proof routes. The UI makes no proof requests. Plant Drop cannot call the verifier from its server. The signed receipt alternative has only run locally. Confirm the server supplies a verified platform identity in both apps before proceeding.
- Signed-out requests to the Club balance, check-in, read marker and proof issuance returned 401. The hosted results do not prove a signed-in award. The deployed Club bundle preserved the drawing reference through the sign-in redirect in a simulated guest test. The local browser test confirmed one daily request across a reload. No emails, user changes or production release were requested from the builder.

### Proposed Plant Point redemptions

[Club Rewards preview](https://preview-erblbx.overskill.app/members/rewards) · [Free Plant Drop](https://app.freeplantdrop.com/) · [Winner Wall](https://app.freeplantdrop.com/winners)

One daily check-in earns **10 Plant Points**, plus **30 extra points every seventh consecutive Eastern calendar day**. Day seven earns 40, bringing a full week to 100. A missed day restarts the streak and leaves the balance intact. The working assumption is repeating seven-day blocks. Four complete weeks yield 400 points. Thirty consecutive days yield 420 points.

**One bonus Free Plant Drop ticket costs 100 points from free activities.** The other initial reward is one eligible plant care guide per month at no additional charge. Its point cost remains open. Printable checklists, premium guide discounts and membership credit are later ideas. Spending is disabled and existing drawings remain unchanged.

#### Purchase rewards and service connections

The proposed purchase award is **100 points per verified paid order** in the app or on the Whop store. Keep these points available only for guides and perks. No paid activity should improve drawing odds. Confirm treatment of automatic renewals, partial refunds, disputes, past orders, guide eligibility, calendar boundaries and drawing limits before launch.

- The preview reads signed-in server check-ins from Overskill. The original v1 service records one test unit per Eastern day. The app projects 10/30 from a complete v1 test history. It keeps the original test balance if history is incomplete, duplicated or inconsistent. The server may limit history to 50 rows. Before going live, calculate awards and spending on the server using the full ledger with enforced uniqueness. Never authorize spending from the displayed balance.
- Overskill manages Club membership plans. Whop processes checkout. Guides may sell directly on Whop. The built-in AI credit wallet is separate. The Overskill workspace webhook list and the Whop account webhook list for the Amaryllis Gift Kit were empty at review. This does not rule out internal platform listeners. The available Overskill reference lists app and access events. Access alone does not verify payment.
- A private Overskill service should verify payment and refund notifications with the processor and recheck missed events. Resolve the verified order to a single Club member before credit. Hold unlinked purchases for verified account recovery. Use a single payment key across direct and in-app reports, with no double award from reopening a receipt. Keep earning language in checkout marked as future until verified end to end.
- [Offline examples](rewards/) cover timing, duplicates, reversals and separate purchase credits. Run `node --test rewards/*.test.mjs` with Node 24. The local ledger expects normalized, already verified server snapshots. It cannot receive webhooks, change live points or grant tickets.

#### Drawing behavior and safeguards

The published entry screen offers the first ticket on entry with a phone number, two more manually claimed at least six hours after the preceding timed claim, and one shared quiz-or-share bonus. The bonus unlocks after entry. Preregistration gives no ticket. The five independent preview opportunities described above are separate.

The admin screen sends the selected drop ID to the server when an admin clicks **Draw winners**. The client documents ticket-weighted selection from phone-eligible entrants, one plant winner and up to five distinct bonus winners depending on configured prizes. A redraw asks for confirmation. The screen reports the eligible ticket and member counts and an 8 a.m. Eastern public reveal. The server implementation, automatic scheduling, actual weighting and notification delivery remain unverified. No draw was run.

Before enabling redemption, verify the same member in both apps and publish the rules for a new drawing. Only points from free activities may affect entries. Keep paid activity and preview points out of the pool. Verify an open draw, eligibility, available balance and duplicate prevention server-side. A failed exchange must leave the balance intact. Test retries, closure during redemption and matching totals between My Tickets and the draw. For the guide, enforce one per member per month, skip already-owned titles and confirm library access before finalizing the debit.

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

## Overskill configuration

- **Roles.** Manage existing assignments under Users. The Club has admin, moderator and member roles. Drop has admin. Confirm a dedicated tester role and its permissions in the builder before granting it. Check the active server session with `getAuthContext`. Never use a profile label as authority.
- **Plans.** The [hosted Overskill connector](https://www.overskill.com/SKILL.md) documents `list_app_products`, `create_app_product` and `create_app_plan`. These require a connected workspace with the relevant permissions. The current API key’s file tools do not expose those operations. The four Founders offers were created through Overskill Native Payments. Reuse the [recorded identifiers](membership/founders-preview.json). The seven standard prices remain inactive. No staff roles were changed.
- **Founders renewal.** Preserve the original annual price on every renewal. Each Founders subscription requires its own annual plan ID. End sales to new members without repricing existing subscriptions.

## Membership and pricing

[Membership setup and tests](membership/README.md) · [Compare plans in Club preview](https://preview-erblbx.overskill.app/members/membership)

Plant Drop entrants share one free experience. Club members share ordinary permissions across all tiers. Each app retains its local user ID. A shared member ID can link the two only after verifying the same account. The offline schema and tests do not change actual accounts or enable shared sign-in.

Verified the deployed Launch Pad link and comparison at 375, 1024 and 1152 px with a simulated member. The comparison uses `src/lib/clubMembership.ts`. The draft contains three locked Founders annual prices, six standard subscription prices for new members after launch and two one-time Diamond prices. The four Founders offers are connected in the Club. The offline service template keeps enrollment disabled.

### Club checkout

Overskill deployed [Membership](https://app.houseplantclub.com/members/membership) in production build `1016982` after the API reported a missing dist bundle. The editor release supersedes that error. All four production checkout sessions returned the expected plan, USD amount and Club return URL. No payment was submitted.

- Sign in as a free member and open [Membership](https://preview-erblbx.overskill.app/members/membership). Review the amount, recurrence and proposed benefits on each paid tier. Returning to the plan list does not start a transaction.
- **All four Founders offers can charge real money in production and preview.** The checkout uses Overskill Native Payments. It shows the offer and any applicable tax and requires a matching active entitlement on return. All other new offers stay closed.
- [Payment setup and testing](membership/README.md) records verified IDs, shared catalog visibility, simulated tests and outstanding server work. No payment was submitted. Confirm tax status, benefit delivery, duplicate protection and a real grant before public enrollment.

## Club pricing

Provision the remaining paid prices through **Overskill Native Payments** in House Plant Club. The existing Whop guide store stays independent. A guide purchase cannot change the member’s Club tier.

| Club tier | Founders | New members after launch |
| --- | --- | --- |
| Bronze | Free | Free |
| Silver | $7 every year | $7 monthly or $70 annually |
| Gold | $27 every year | $27 monthly or $270 annually |
| Platinum | $47 every year | $47 monthly or $470 annually |
| Diamond | $297 once | $1,497 once for new buyers |

Only Founders offers are enabled in production and preview. Silver, Gold and Platinum Founders are billed once annually at the original rate, never monthly. No later increase applies to these subscriptions. Diamond never renews.

- **Provisioning.** Record each approved Club offer in a server-owned mapping keyed by app, environment, Overskill product plan ID and provider plan ID. Store tier, Founders or standard offer, term, currency, price in cents, benefits and renewal terms. Use a free membership record for Bronze. Keep existing passes separately until their benefit mapping is approved.
- **Reading.** The Club reads the Overskill SDK entitlement list and checks the existing pass through `/api/funnel/sync-tier`. The display mapping in `src/lib/clubRelease.ts` contains the verified identifiers for Silver, Gold, Platinum and Diamond Founders. Match both `product_plan_id` and `plan_id`. Require active access, valid term and unexpired period for subscriptions. Preserve access through the end of a paid period after scheduled cancellation. Pause new checkout and flag overlapping grants for reconciliation. Never infer a plan from a price, guide purchase or badge.
- **Purchasing.** Resolve the offer on the server for the signed-in member. Show the exact total, renewal and effective date before checkout. After a verified payment, reconcile the provider record and Overskill membership. Process each event once and re-read current state on delayed, duplicate or reversed events. The client’s success screen cannot grant access. Re-check access on every paid operation.
- **Changes.** Confirm upgrades only after successful payment. Schedule downgrades at term end. Test cancellation, refunds, payment failures, duplicate events, guide purchases, existing passes and account switching with isolated test data. Paid-to-paid changes currently go through support. Automated switching is pending.

## Developer handoff

The Free Plant Drop invitation is in `src/components/PlantAcademyOffer.tsx`. It switches by hostname. The Club handles that link in `src/components/GuideHandoff.tsx`. The new route selection in `src/components/ClubRelease.tsx` checks the Overskill session and `/api/members/config` on entry and window focus. The Q1 screens live in `src/components/EarlyClub.tsx`. The app records one Q1 welcome visit in the existing private activity journal. It leaves the full tour’s `tour_done` flag untouched.

Use `src/hooks/useClubPlan.ts` for display. Keep the source of the approved plan mapping and access decisions on the server. The exported `src/worker.js` identifies itself as a scaffold. Overskill generates the actual API worker separately. Normal app-file uploads did not change its permissions. To add enforcement, first identify and test a preview-isolated method of editing the managed endpoints. Obtain approval before using paid generation or changing any shared policy.

### Checks completed with simulated accounts

- Both projects passed TypeScript and Vite builds. Confirmed the changed files by reading them back from Overskill.
- Verified the mobile invitation locally. Overskill verified the Free Plant Drop deployment. The development network refused the hosted Drop URL, so a real browser trip across both hosted apps remains open.
- Tested the Club’s mobile and desktop navigation, direct routes, optional staff review, no-role users, moderators and tester behavior. Tested the tour with previous completion, no previous completion, skip and replay. Checked the link back to entries and enrollment messaging.
- Tested the plan matcher with absent, duplicate, expired, paused, mismatched and valid grants. Checked the lifetime and annual terms separately. No payment, signup, role change or ticket was required.

### Platform references

[Roles and permissions](https://www.overskill.com/help/articles/roles-and-permissions-in-your-app) · [Server authentication context](https://www.overskill.com/help/articles/using-getauthcontext-in-a-custom-endpoint) · [App signup](https://www.overskill.com/help/articles/how-your-app-s-users-sign-up) · [Prices and subscriptions](https://www.overskill.com/help/articles/setting-prices-and-subscriptions)
