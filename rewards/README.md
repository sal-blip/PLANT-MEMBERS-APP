# Plant Points checkout handoff

## December 28 · Points store

See [points and tokens](commerce/README.md) for the current delivery status and signed-in checks. The sections below describe earlier stages. The earlier publication recommendation covers the daily check-in only. The latest managed build separates the live and test ledgers. Confirm the published version and signed-in behavior before announcing availability.

[HousePlant Club Rewards preview](https://preview-erblbx.overskill.app/members/rewards) · [Q1 rules and drawing safeguards](../Q1-RELEASE-PLAN.md#proposed-plant-point-redemptions)

## Rewards v2 release check

**Ready for owner publication.** Overskill verified preview 1030767 on December 22, 2026. The hosted app bundle index-BptxnG1a.js passed browser tests with simulated member and admin accounts. All 12 saved frontend files matched the app. No production publish or real member transaction was performed by Codex. The two Rewards builds used 279 and 217 credits, leaving 7,833 at verification.

Overskill reports the published Club domains will use separate private production storage. The managed routes are GET /api/rewards, POST /api/rewards/check-in and POST /api/rewards/seen. Signed-out requests to each preview route returned 401. Version 2 computes over the full history and displays the latest 50 events. The preview-only POST /api/rewards/reconcile-payment returned 503 with no test source. No live order connection was activated.

The downloaded preview was exercised under both the preview and branded host names, with protected calls intercepted locally. Browser checks covered the weekly bonus, a simulated refund, the unread marker, a mismatched account, inconsistent totals, the old response format and the Launch Pad shortcut. The managed worker's first real authenticated check-in and repeat visit still require verification after publication.

HousePlant Club only. The member app reads the server's Rewards summary and checks in when the server reports eligibility. Launch Pad shows the balance and streak. The Rewards page shows history and separates free activity points from purchase points. A preview-only fallback for the older version 1 response is never used on the live domains.

The revised daily rule is 10 per Eastern calendar day and 30 extra on each seventh consecutive day. On day seven the member earns 40 for a weekly total of 100. A missed day resets the streak. Earlier points stay in the balance. A member needs no checkout for this test.

### Owner publish and signed-in test

1. Publish HousePlant Club from the Overskill editor when the preview is verified. Leave Free Plant Drop unchanged.
2. With a signed-in account, open [Launch Pad](https://app.houseplantclub.com/dashboard) and [Rewards](https://app.houseplantclub.com/members/rewards). Expect 10 points on a fresh first day, a one-day streak and one history entry. Preview activity must not carry over.
3. Refresh and repeat in another tab or device for the same account. Expect the same balance. Dismiss the unread marker and confirm it stays cleared. Check account isolation and the next Eastern day on a subsequent visit.
4. If a check fails, capture which screen, approximate time and whether the issue followed an update or account change. Do not share login credentials or authentication tokens. Verify the deployed version and the authenticated summary before changing any balances.

### Boundaries

The preview payment receiver lacks an isolated processor test source and trusted payment-to-Club member links. An unsigned request returned HTTP 503 with no payment configured. No live purchase or refund is connected. Do not use real money to test Rewards. There is no ticket redemption, guide delivery or paid increase to drawing odds. See the earlier checklist below for the remaining integration steps.

## Earlier v1 preview

**Paused before connecting payments.** Overskill verified preview `1030697` for Club app `erBlBx`. The site displays a proposed earning schedule. No production deployment, webhook registration, real award, debit or giveaway entry was made in this pass.

| Activity | Planned points | Status |
| --- | ---: | --- |
| Daily visit | +10 | One per Eastern calendar day |
| Every seven consecutive visits on separate days | +30 | Day seven earns 40, making 100 for the week. A missed day resets the streak only. |
| Verified paid Club or Whop order | +100 | Coming soon. Per order, eligible for guides and perks only. |
| Bonus Plant Drop ticket | −100 | Coming soon. Only free activity points qualify. |
| One eligible guide per month | Undecided | Coming soon. No extra charge when redeemed. |

## Earlier integration checklist

1. Check the Club editor for a native loyalty setting before commissioning any custom backend work. Its availability remains unconfirmed. The current built-in AI credit wallet is separate. Use one authoritative rewards ledger and avoid running two award systems.
2. Keep the existing Overskill membership checkout and Whop guide checkout. Establish which processor accounts and payment identifiers cover each. At review, the workspace webhook list and the Whop webhook list for the Amaryllis Gift Kit account were empty. Internal integrations and coverage of other accounts remain unverified.
3. Build and test a private Overskill receiver in isolation. Verify signed notifications and retrieve the authoritative payment state. Require the correct merchant, eligible product, positive settled amount and verified link to one Club member. Hold unmatched payments for account recovery. A redirect, browser payload, email match or access grant alone cannot issue points.
4. Deduplicate both channels by one stable payment key and record event IDs. Use an authoritative revision or re-fetch current state so delayed events cannot reverse newer decisions. Reconcile missed events. Apply refunds once against purchase points. Retain an audit trail and keep free activity credits separate.
5. Move check-in and bonus calculations to the server with a unique member and Eastern date constraint. Return the available balance, ticket-eligible balance, streak and history to Rewards and Launch Pad. Keep test data isolated. Refresh after verification even when the buyer closes checkout early.
6. Test in isolation before displaying a checkout promise. Verify one award for an in-app purchase and one for a direct store order. Replay the same order across channels, close the browser, retry delivery, simulate a refund and verify account isolation. Confirm that purchase points never raise ticket eligibility. Only then consider showing “Earn 100 Plant Points with this order” on eligible checkouts.
7. Enable redemption separately. Require a verified cross-app member link, open drawing and approved entry rules. A retry must produce one debit and one ticket or guide. Reconcile failed delivery without losing points. Leave existing drawings under their published rules.

**Decisions still open** include renewals, refunds after points are spent, partial refunds, disputes, retroactive orders, guide cost and eligible titles, monthly reset time, and ticket limits per drawing.

## Earlier v1 test results

The three saved UI sources matched the Overskill project. Phone and desktop simulations at 375 and 1152 pixels used the served preview bundle `index-BFJCdAuf.js` with simulated accounts and services. They checked the seven-day total, history, error recovery on mobile, navigation and inactive redemption. The production-host simulation confirmed the inactive state. No real order or real-account test was performed.

| Repository file | Overskill location or purpose |
| --- | --- |
| [Rewards.tsx](preview/Rewards.tsx) | `src/pages/Rewards.tsx` |
| [useRewards.tsx](preview/useRewards.tsx) | `src/hooks/useRewards.tsx` |
| [rewardRules.ts](rewardRules.ts) | `src/lib/rewardRules.ts` and shared offline math |
| [checkInLedger.mjs](checkInLedger.mjs) | Offline SQLite example using full server history |
| [purchaseLedger.mjs](purchaseLedger.mjs) | Offline SQLite example for already verified order snapshots |

The v1 preview server records one test unit per check-in. The UI projects the new scale from complete records only. When history is incomplete or inconsistent it retains the original test balance. A page of 50 recent entries is insufficient for a lifetime balance. Do not migrate preview balances or use them to authorize spending.

Run `node --test rewards/*.test.mjs` from the repository root with Node 24. All six tests passed, including duplicate days, missed days, Eastern time boundaries, long histories, account isolation, duplicate orders and refunds arriving before payment events. The examples use in-memory databases and synthetic identities. They do not implement provider verification or production storage.
