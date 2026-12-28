# Plant Helper

## December 28 · Whop packs and HousePlant Club home

See the [updated member home](../member-home/README.md) for the subsequent inline layout and naming correction.

This release supersedes the browser-only token packs and the previous one-use server restriction. Overskill project `erBlBx` contains the new managed handlers. The owner published production build 1053160 on December 28. The public app serves the same main bundle as verified preview 1053153. The three chargeable products already exist. No real transaction or AI diagnosis was submitted during preparation.

- [Plant Helper](https://app.houseplantclub.com/plant-helper) has one balance and a Buy Tokens control. Checkout runs on production only. The editor and preview can show the offer without taking payment. Unlimited members see their allowance instead of an upsell.
- [HousePlant Club](https://app.houseplantclub.com/dashboard) combines Launch Pad with the former member Club page. In the original release, expand Plant Care Library & activities for guides and progress. This defers loading the full library and course data. Limited preview keeps the library only. The former `/launch` and `/members/success-path` addresses still work. The latter opens the activities section. The public homepage and Free Plant Drop are unchanged.
- The [source patch](whop-and-home.patch) contains the frontend delta against the previous member logo release. Apply with `git apply --unidiff-zero` to that export only. Server code is managed in Overskill separately.

### Production products

| Extra diagnoses | One-time USD before tax | Whop product | Whop plan | Overskill product plan |
| --- | --- | --- | --- | --- |
| 5 | $1.99 | prod_pJnzJ7m41Wr40 | plan_6CdjXhyBeYGJI | 12864 |
| 15 | $4.99 | prod_NAd27rBOcV4FJ | plan_3hJd0hYdXBDRX | 12865 |
| 40 | $9.99 | prod_9IAKZeQSwqck7 | plan_zsnR8WQhk0r9j | 12866 |

A verified Silver plan includes 10 diagnoses per month, Gold 50 and Platinum 100. Diamond has unlimited diagnoses. Bronze gets one introductory diagnosis. A member’s unused introductory diagnosis is consumed before the monthly quota, then point redemptions and purchased extras are used in that order. Monthly allowances reset on the first of the month in America/New_York. Unused extras carry over. Follow-up questions on an existing diagnosis, failed responses and requests for a better photo should use no additional token.

### Delivery and limits

The managed build reports fresh entitlement checks in GET `/api/plant/cases` and POST `/api/plant/ask`. A Whop receipt is claimed against the signed-in account with the checkout intent. Only the server issues credit, keyed by a verified active Overskill membership ID and allowlisted plan. Reloading a receipt cannot create a second credit. Repeat sales of the same pack require distinct membership IDs. The browser waits for a new server grant for that plan before displaying success. A missing, revoked or refunded entitlement freezes unspent tokens when Overskill stops reporting active access. There is no independent refund webhook in this change.

The platform returns at most 50 grants. The app stops starting pack sales at 49, and verification fails closed at 50. Review this limit before broad sales to frequent purchasers. The handler report describes reservations with 15-minute recovery for interrupted requests. A private ledger and the second-purchase behavior still require live verification. Do not manually edit customer balances or sell another pack to repair a pending order.

### Release check

The three live checkout sessions matched the plan, product, USD price and Club return URL. Whop reported no renewal or trial. Signed-out case reads were rejected. Phone and desktop checks use simulated signed-in accounts and Whop responses. They cover the three packs, repeat orders, all tier displays, mismatch and price failures, a delayed grant, redirect recovery, a duplicate reload and the merged home. Real billing, repeat grant IDs, post-payment crediting and the AI debit remain owner tests. Lite used 99 credits to create products and 456 for the managed backend.

1. Refresh the installed app and confirm the new HousePlant Club home is visible.
2. Sign in as a Bronze test member. Record the free try and extra balance. Open Buy Tokens and choose the five-token pack. Confirm the one-time $1.99 USD price and any tax. Only proceed if willing to pay.
3. Verify exactly five extra tokens after checkout, after reload and after signing in again. On pending verification, use Check again and keep the receipt. Do not pay again.
4. Use a new diagnosis after any introductory and monthly allowance. Verify a single decrement. A follow-up must leave the count unchanged.
5. Verify a known paid member against the expected monthly or unlimited allowance. Only test another same-pack order intentionally after the first one is confirmed.

## Earlier development notes

The [points store preview](../rewards/commerce/README.md) supersedes the previous simulated pack purchase. The member can review a test exchange in Plant Helper or Rewards. The previous monthly allowance and staff controls remain proposals. The server still enforces the original free-use limit in production.

[Preview Plant Helper](https://preview-erblbx.overskill.app/plant-helper) · [Admin preview](https://preview-erblbx.overskill.app/members/admin?tab=plant-helper) · [Optional response diagnostics](https://preview-erblbx.overskill.app/plant-helper?start=photo&usage=1)

### Earlier layout changes

The full Club and limited preview both size the conversation to the remaining viewport below the member header. Only the thread scrolls. The composer uses the phone’s bottom safe area. The 48 px Back control closes open history, returns from a case or an unsuccessful suggested question to Plant Helper, and leads from the starter list to Launch Pad. Opening a question preserves a browser history step. The app no longer sends Back directly to Community.

### Earlier preview

Bronze can reach the preview from the menu or Launch Pad. The token dialog describes a proposed introductory diagnosis for each new member, then monthly allowances of 10 Silver, 50 Gold, 100 Platinum or unlimited Diamond. The demo offers 5 and 10 tokens to exercise review, cancel, purchase and consumption. Both sizes are examples. No price has been approved. The sample balance clears on close. There is no real checkout, purchase credit or Plant Points exchange.

Under Admin → Plant Helper, an admin can review a personal unlimited-use option, suggested questions, the introductory offer and monthly allowances. If the required settings service is unavailable, the form explicitly stays in draft and disables Save. A local draft cannot lift a real account limit. Do not promise these allowances until the managed handler enforces them.

## Server handoff

The app uses GET /api/plant/cases, GET /api/plant/cases/messages and POST /api/plant/ask. Keep all ownership checks on the server. The preview reads an optional member-bound v1 tokens object from the case list and sends a request_id with new requests. The optional usage view shows only allowlisted response fields. It never requests an extra diagnosis. The earlier blocked request and unchanged account totals cannot establish the cost or model. The builder's overskill-lite setting does not identify the diagnosis model.

1. Scope the next server changes to the Club preview. GET and PUT /api/admin/plant-helper must independently verify admin status, reject stale revisions, validate the settings contract in preview/src/lib/plantTokens.ts, and scope the unlimited switch to the authenticated admin. Verify that status again on each request. Do not grant admin permissions through a membership tier.
2. Use verified entitlements and prior scan records, never browser tier labels. Extend the cases response with the token balance and reserve a token before running a new diagnosis. Use server time in America/New_York. Only a completed saved report uses one token. Hold unresolved timeouts until the result can be reconciled. Return the existing result on duplicate requests. Treat confirmed follow-ups on that member’s saved diagnosis as free. Protect the endpoint against concurrent requests and abusive traffic even for unlimited accounts.
3. Capture actual model usage and charge data from the provider on an authorized staff test. Do not log prompts, photos or credentials. Measure the cost before choosing pack prices. Require a trusted settlement and refund integration with stable payment IDs and verified account ownership before any sale. Keep purchased units separate from monthly units and Plant Points. Never accept a simulated checkout or redirect as proof.
4. Run node --test plant-helper/ledger.test.mjs on Node 24. This SQLite reference handles reservations and verified order snapshots locally. It is not installed in the managed worker. The eight tests cover all tiers, month changes, retries, earlier usage, admin revocation and payment reversals. Test a real new diagnosis, free follow-up, exhaustion, refresh, duplicates, refund and tier change before enabling the feature.
