# HousePlant Club · Production redemption

## December 28 · Wallet and checkout

Use [Rewards](https://app.houseplantclub.com/members/rewards) and [Plant Helper](https://app.houseplantclub.com/plant-helper) on the published Club domain. The editor's **Open live Rewards** is an ordinary link to the production site. It sends no session tokens. The separate hosted preview uses its own records. Avoid using preview balances for live tests.

### First signed-in check

1. Sign in on the published site with a staff-owned account. Confirm the daily visit earns 10 points once per Eastern day. Reload and check for no extra award. Day seven adds another 30 for 100 in a complete week.
2. With at least 50 available points, review one Plant Helper token. Cancel once and check the unchanged balance. Then confirm one redemption. Verify one negative activity row, a 50-point decrease and one extra token after reload. With fewer than 50 points the page should show the shortfall.
3. Plant Helper uses the free diagnosis first. A completed new diagnosis after that should consume exactly one extra token. An unclear photo, a failed scan or a follow-up should leave it intact. A real diagnosis uses AI resources. No monthly plan refills are part of this change.
4. Keep purchases out of giveaway eligibility. Check that a second signed-in account cannot see or use the first account's balance.

### Whop connection

The order bridge registers a member-bound intent before opening the Club's native payment form. If the rewards service fails, the normal membership purchase can still proceed but the bonus is not guaranteed. After a successful native receipt claim the client submits only the payment ID. It retries a pending verification twice. Registration, a browser redirect and an email address alone cannot award points.

The target is +100 per verified initial paid Founders purchase made through this flow. Silver, Gold, Platinum and Diamond are eligible. Free plans, earlier receipts, direct shop purchases, renewals and point packs are excluded. The server binding expires after 30 minutes. Review late checkouts separately.

- Use [Dashboard → Env Vars](https://www.overskill.com/help/articles/connecting-an-outside-api-to-your-app). Mark both entries secret. Never store credentials in Git, browser code or chat. The private payment-read credential goes in `WHOP_REWARDS_API_KEY`. Its presence can enable rewards in production. Verify permission and the correct merchant before activation.
- Configure the merchant's signed notifications for `https://app.houseplantclub.com/api/webhooks/whop-rewards`. Put the signing secret in `WHOP_REWARDS_WEBHOOK_SECRET`. Confirm the event list and signature checks before relying on delivery. Leave the existing storefront integration unchanged.
- Whop SDK 2.8.1 defines `account_id`, `product_id`, `variant_id`, and a major-unit decimal `subtotal.amount`. A read-only check confirmed those field names on the merchant's payment endpoint. Payment success uses `payment.succeeded`, refunds use `refund.created` and `refund.updated`, and disputes use `dispute.created` and `dispute.updated`.
- Verify one award per receipt and intent, duplicate delivery, wrong-member rejection, refund, dispute and a reversal after spend. Check that a delayed refund cannot create a spendable balance. Confirm the benefit itself separately from points.
- Purchasable point packs and guide redemptions still require approved prices, Whop variants or product IDs, authorized fulfillment and a verified transaction. Do not launch a generic pay-with-points option for outside sellers.

### Client source

The current wallet sources are under [preview](../preview/), including `orderRewards.ts` for the app's `src/lib`. [Membership checkout](membership-orders.patch) and [editor navigation](live-editor-links.patch) are incremental patches against the preceding saved app files. Apply with `git apply --unidiff-zero` only to matching baselines. The managed handlers remain in Overskill.

## Original managed backend request · submitted

Apply this in the HousePlant Club managed server only. Preserve the UI and the separate preview store. Do not publish, change billing, register webhooks, send email, run a live AI request or edit real users.

Extend the private preview token flow to the production runtime for app.houseplantclub.com and plantcare-members-community.overskill.app. Use trusted deployment and host checks. Require authenticated server identity. Bind both live domains to the same existing production v2 Rewards records and separate private production spends and token tables. Never import preview data or accept a member ID, host or credit grant from a browser.

- Return the existing GET /api/rewards/store shape with environment set to "production" only in production. Keep packs empty, orders_enabled false and checkout closed. Enable only helper-1 for staff testing at 50 points per diagnosis. Gate by server-verified staff rights, including POST. For other members leave redemption closed until owner rollout. Return 404 while unavailable. Do not offer tokens if the AI service cannot run.
- POST /api/rewards/redeem must check the server quote and current balance, allow only the existing request fields, prevent overdraw with concurrent requests and return the same receipt on repeat request IDs. Deduct and grant in one transaction. Include spends in the balance and activity on all Rewards v2 endpoints. Daily and streak rules stay intact. Keep purchased points separate from drawing eligibility.
- After the free use, /api/plant/ask must reserve exactly one available production token and consume it only for a successfully saved diagnosis. Reuse request IDs and prevent duplicate cases. Release on failure or a clearer-photo request. Follow-ups are free. Safely reconcile abandoned reservations. Never consume a token when AI credits are unavailable.
- Exercise rollback, lost replies, simultaneous requests, wrong users, inactive offers, nonstaff, preview isolation, case replay and separate live balances in isolated fixtures. Report supported routes, deployment requirements and tests. Keep Whop cash packs, purchase awards, guide and shop redemption, drawings, admin grants and monthly refills unchanged.
