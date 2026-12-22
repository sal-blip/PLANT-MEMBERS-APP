# Plant Points checkout handoff

[HousePlant Club Rewards preview](https://preview-erblbx.overskill.app/members/rewards) · [Q1 rules and drawing safeguards](../Q1-RELEASE-PLAN.md#proposed-plant-point-redemptions)

**Paused before connecting payments.** Overskill verified preview `1030697` for Club app `erBlBx`. The site displays a proposed earning schedule. No production deployment, webhook registration, real award, debit or giveaway entry was made in this pass.

| Activity | Planned points | Status |
| --- | ---: | --- |
| Daily visit | +10 | One per Eastern calendar day |
| Every seven consecutive visits on separate days | +30 | Day seven earns 40, making 100 for the week. A missed day resets the streak only. |
| Verified paid Club or Whop order | +100 | Coming soon. Per order, eligible for guides and perks only. |
| Bonus Plant Drop ticket | −100 | Coming soon. Only free activity points qualify. |
| One eligible guide per month | Undecided | Coming soon. No extra charge when redeemed. |

## Where to resume

1. Check the Club editor for a native loyalty setting before commissioning any custom backend work. Its availability remains unconfirmed. The current built-in AI credit wallet is separate. Use one authoritative rewards ledger and avoid running two award systems.
2. Keep the existing Overskill membership checkout and Whop guide checkout. Establish which processor accounts and payment identifiers cover each. At review, the workspace webhook list and the Whop webhook list for the Amaryllis Gift Kit account were empty. Internal integrations and coverage of other accounts remain unverified.
3. Build and test a private Overskill receiver in isolation. Verify signed notifications and retrieve the authoritative payment state. Require the correct merchant, eligible product, positive settled amount and verified link to one Club member. Hold unmatched payments for account recovery. A redirect, browser payload, email match or access grant alone cannot issue points.
4. Deduplicate both channels by one stable payment key and record event IDs. Use an authoritative revision or re-fetch current state so delayed events cannot reverse newer decisions. Reconcile missed events. Apply refunds once against purchase points. Retain an audit trail and keep free activity credits separate.
5. Move check-in and bonus calculations to the server with a unique member and Eastern date constraint. Return the available balance, ticket-eligible balance, streak and history to Rewards and Launch Pad. Keep test data isolated. Refresh after verification even when the buyer closes checkout early.
6. Test in isolation before displaying a checkout promise. Verify one award for an in-app purchase and one for a direct store order. Replay the same order across channels, close the browser, retry delivery, simulate a refund and verify account isolation. Confirm that purchase points never raise ticket eligibility. Only then consider showing “Earn 100 Plant Points with this order” on eligible checkouts.
7. Enable redemption separately. Require a verified cross-app member link, open drawing and approved entry rules. A retry must produce one debit and one ticket or guide. Reconcile failed delivery without losing points. Leave existing drawings under their published rules.

**Decisions still open** include renewals, refunds after points are spent, partial refunds, disputes, retroactive orders, guide cost and eligible titles, monthly reset time, and ticket limits per drawing.

## What was tested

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
