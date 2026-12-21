# HousePlant Club and Free Plant Drop pilot

December 21, 2026 · Both apps are [published](RELEASE-CHECK.md). The pilot checks below include simulated exercises. Hold paid promotion until receipt, account, access and contact status agree. The published Drop page showed an open drawing during verification. Confirm its status before promotion.

## Two ways to join

- **Free path.** Facebook and Plant Room Reset visitors go to [Free Plant Drop](https://app.freeplantdrop.com/?src=plant_room_reset). Between drawings, pre-registration means creating a free account. The app confirms the session and gives a care tip. Return during an open drawing and enter separately. Check My Tickets for proof. No purchase is necessary. Paying never improves the odds. A free account does not authorize marketing.
- **Membership path.** A visitor can read [Plant Answers](https://my.houseplantanswers.com/), try care samples and join [HousePlant Club](https://app.houseplantclub.com/) free. Bronze includes answer access, saving guides and browsing offers. Individual guides may cost extra. A Club visit is distinct from a paid upgrade or a drawing entry. Cross-app sign-in still needs a real two-domain test.
- **Returning members.** [Launch Pad](https://app.houseplantclub.com/dashboard) offers a voluntary Plant Pager with an immediate care tip, rotating weekly by Eastern weekday. Pause at any time. The practice Plant Answers Bingo board saves with the account and offers an optional result to copy. No push alerts, tickets, prizes, sales messages or live Bingo schedule. The independent live event needs its own approved link, host and rules.

## Paid offer

[Compare plans](https://app.houseplantclub.com/membership) or [review Gold](https://app.houseplantclub.com/founders?offer=gold#order-review). Annual Founders rates stay locked during continuous enrollment. Payment begins at purchase. Show free resources separately from planned paid resources. Keep guide purchases outside the membership catalog.

| Plan | Price in USD | What the buyer should understand |
| --- | --- | --- |
| Bronze | Free | Use the free resources and enter open drawings without paying. |
| Silver | $7 a year | Plant Answers PDFs, Gnat Resource Kit Plus and eligible discounts are planned. Confirm delivery before promoting them as ready. |
| Gold | $27 a year | Everything in Silver plus live sessions with Jonny and Antonio, monthly expert-led plant care videos and Gnat Assassin software access. These additions are planned. Session dates and software availability remain unconfirmed. |
| Platinum | $47 a year | Additional experiences are tentatively expected in Q3–Q4 2027. |
| Diamond | $297 once | Lifetime membership with no renewal. Additional experiences tentatively expected in Q3–Q4 2027. Confirm exact coverage before promising it. |

[Silver recovery follow-up](membership/MEMBERSHIP-RECOVERY.md) adds a verified checkout claim and a signed-in recovery flow in production. Verify the real buyer before closing the first two checks below.

## Release checks

| Surface | Evidence | Next proof required before rollout |
| --- | --- | --- |
| [Live account](https://app.houseplantclub.com/founders/membership) | Read-only check found a Dec 19 paid Silver transaction with exact Club and plan identifiers, $7 charged, $0 refunded, active provider subscription, $7 renewal every 365 days. | Trace the **existing** signed checkout intent through the Overskill app user to the current server grant. Check access from that buyer's authenticated session and a second device. No repeat charge. |
| Club and ClickFunnels | Ten of 17 profile rows had comparable email addresses. None matched the payer. One matching ClickFunnels contact had no visible Silver or Founders tag. Email alone cannot prove account ownership. | Verify the account mapping and expected tag names. If missing, reconcile from verified provider records with a single idempotent update. Do not merge accounts, grant manually by email or replay welcome automation. Verify ability to remove stale access on expiry and refunds. |
| Billing lifecycle | Phone and desktop simulations exercised all four choices. Generic return pages no longer assert a charge from a URL. A valid grant and matching signed-in account are required for the membership confirmation. | Use test transactions for duplicates, delayed settlement, upgrades, failed renewals, cancellation through period end, expiry and refund. Check tax status, receipt and at least one deliverable per promoted tier. Verify API restrictions with a free account. |
| [Refund requests](https://app.houseplantclub.com/founders/membership#refund) | Published policy offers a full refund within 90 days. Submitting a request is distinct from receiving money or canceling a renewal. | In rehearsal, submit a synthetic reference twice, confirm one case reaches support, match the receipt, verify provider refund and entitlement changes, then close the case. No live refund was issued. |
| [Sample drawing](https://preview-erybvr.overskill.app/?entryTest=1) | Simulated phone and desktop tests covered the first entry, quiz, sharing, timed returns and changing available methods. These are test mechanics. | Approve rules, free methods, eligibility, geography, prize stock, weather, shipping and replacements. Rehearse with a private drawing and test identities. Verify close time, duplicate prevention, winner audit, private claim, minimum address data, tracking and documented redraw or replacement. No real winner selected. |
| Email | Preview Club contact sync is disabled. Production entitlement notifications use the existing server deduplication check. No campaigns edited. | Use an isolated list and internal inboxes. Test one welcome for a new account, no duplicate on a second app visit, correct tier, separate deals opt-in, unsubscribe suppression, bounced mail and refund/cancellation updates. Transactional receipts and winner notices remain separate. Leave Dec 24, 26, 28, 30 and 31 broadcasts unchanged. |

## Pilot schedule

1. Days 1–2. Resolve the Silver evidence gap. Verify signed-out mobile registration, existing sign-in and the return from Club. Record time, environment, expected and observed state without customer details.
2. Days 3–4. Run a private drawing through mock fulfillment. Exercise the billing lifecycle in a test environment. Keep real public entries closed until rules and supply are approved.
3. Days 5–6. Test intake and suppression with a private email audience. Record Launch Pad tip opens, practice activity and pauses with pilot members only.
4. Day 7. Review failed steps, repeat visitors and unanswered support requests. Measure seven-day retention only for members with a complete seven-day window. Stop rollout on unresolved access, consent or fulfillment errors.
5. Day 30. Compare verified captured membership payments less refunds with the count of paid accounts that received correct access. Report attribution only where a trusted identity link exists. Exclude guide sales, repeat callbacks and incomplete checkouts.

HousePlant Club remains the member home. Free Plant Drop and HousePlant Answers attract visitors. JonNYponics and Plantonio provide education. Gnat Assassin is a future Gold resource. Grow Show and sponsored live Bingo need separate decisions. Keep gifts, Plant Letters, Plant Fortunes, physical pager and other experiments parked.

See the [pilot report instructions](pilot/README.md) and [billing safeguards](membership/README.md).

## Verification record · December 21, 2026

| Preview | Checks passed | Limits |
| --- | --- | --- |
| HousePlant Club · erBlBx · 1028258 | Overskill verification, source comparison and direct public phone/desktop walkthrough of home, Membership, four order reviews and Founders. Tested the hosted bundle with simulated accounts for the Pager, result copy, Bingo persistence, pause, four checkout options and plan activation. A simulated refund form rejected a non-test reference and mismatched response, then recognized a repeated case. | No real identity, processor, support queue, refund or benefit delivery was exercised by these simulations. A first intermediate build failed during upload. The final build consolidated an import and reformatted the shared Gold description. |
| Free Plant Drop · eRyBVr · 1028242 | Overskill verification and source comparison. Local phone/desktop tests covered guest signup links, account confirmation, five simulated ticket methods, a Club round trip, reload and variable method counts. | This workspace received a network 403 for the hosted preview. Check it directly on a phone. No real entries or prizes were created. |
| Pilot checks | Four offline tests covered deduplication, Eastern calendar dates, consent, missing evidence, wrong accounts, guide exclusion and refund review. Existing billing policy tests passed. | Validate ingestion, reconcile real member IDs and use a controlled test inbox before enabling automation. |

**Team handoff.** The free signup path and combined Gold offer are live. Use the existing Silver receipt for the next access check. Resolve the identity and tag gap first, agree on the first deliverable and drawing rules, then test a private drawing and isolated email audience. The five holiday broadcasts stay as scheduled. No public signup campaign, paid promotion or launch date is implied by this build.
