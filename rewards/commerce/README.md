# Plant Points and Plant Helper · December 28

[Rewards](https://preview-erblbx.overskill.app/members/rewards) · [Plant Helper](https://preview-erblbx.overskill.app/plant-helper) · [Care Library](https://preview-erblbx.overskill.app/members/courses)

## Latest Rewards integration

See [production setup, signed-in checks and payment limitations](PRODUCTION.md). The latest Overskill build includes separate production records, 50-point Plant Helper redemption and a merchant payment verification path. The 100-point membership bonus needs private merchant settings and a verified transaction. The point pack and product catalogs are empty.

The Club editor now links to live Rewards and Plant Helper. Check the hostname before spending. The dedicated preview keeps its own ledger. The Club builder setting was changed from Overskill Max to Lite. No changes were made to the diagnosis model or Free Plant Drop.

### Publish status at 22:19 UTC

Overskill verified preview **1053060**. The final source comparison and bundle checks passed. The production deploy API rejected publication with HTTP 422, reporting a missing dist bundle. At handoff the public app still served the previous release. Use the [Club editor](https://overskill.com/account/apps/erBlBx/edit) to publish once, then confirm the production version before testing. The two larger jobs used 810 and 1,094 credits. The subsequent payment field correction used 456 on Lite.

### What was tested

Hosted bundle `index-lP1pLg9P.js` with `PointsStore-CXXrf8i_.js` passed phone and desktop tests with simulated identities and intercepted services. Coverage included the day-seven bonus and refund display, redemption retry after a lost response, checkout retries and failures, delayed settlement and member mismatch. Guide and pack tests used synthetic offers. One guide test timed out during a parallel run and passed on both screens when repeated. Editor links passed both with storage available and with storage denied. The signed-out preview rejected wallet reads, order registration, order sync, checkout and redemption. The repository's 23 offline tests passed.

These checks do not establish live member balances, payment settlement, refund handling, delivery of a guide or a successful diagnosis. Use a staff account for the first live check. No purchase or AI diagnosis was submitted by these tests.

## Earlier production handoff

Production release **1052605** on December 28 at 20:40 UTC serves `index-DHv7Sy5u.js` and `PointsStore-XpKZ50pi.js`. The previous 20:31 release restricted the interface to the preview host. The new interface checks the store on both published domains and keeps daily check-ins independent. A missing store shows a closed message. A malformed balance, invalid session or failed read cannot authorize a debit.

The API publish attempt returned HTTP 422 for a missing release bundle. Overskill then completed a separate production publish. The homepage, [Rewards](https://app.houseplantclub.com/members/rewards) and [Plant Helper](https://app.houseplantclub.com/plant-helper) served the same release. Production files passed mobile and desktop tests with **simulated** accounts including an unavailable store, rejection of preview balances, and retry after a lost response. Live signed-out wallet, store and case requests returned HTTP 401. No signed-in production redemption or AI request was performed.

The production interface expects a signed-in member match, the server's explicit `environment: "production"` and a valid `helper-1` quote. Production ignores preview responses, guide offers, point packs and payment links. Publishing the interface by itself cannot enable token delivery. The [managed server request](PRODUCTION.md) was subsequently submitted.

### Editor visibility

Overskill verified editor build 1052625. The dashboard, Rewards and Plant Helper served `index-B9Nz8wj9.js`. The embedded editor has a dedicated link to the test wallet. If browser storage is denied in the editor, these routes offer a standalone sign-in path. These editor-only changes do not enable production spending. The two patch files record changes to main.tsx and Dashboard.tsx relative to the immediate prior Overskill source. Browser tests with simulated sessions passed on phone and desktop with and without embedded storage. The owner’s actual login remains unverified.

## What's connected

| Capability | Status |
| --- | --- |
| Check-ins | The existing Rewards v2 service awards 10 points per Eastern day, plus 30 on every seventh consecutive day. The preview and production use separate records. |
| Points to diagnoses | The managed preview implements one extra diagnosis for 50 **test** points. This is a trial price. Five daily check-ins cover one token, seven consecutive days cover two. The managed production code also quotes 50 points, pending a signed-in test. |
| Plant Helper | The updated server uses the existing free allowance first. Overskill reports reserving an extra token before the AI call and consuming it on a saved diagnosis. Confirm this with a signed-in account before rollout. Monthly plan refills remain outside this change. |
| Paid orders | The new handlers target +100 for a verified first purchase of a paid Founders plan. The Whop payment-read secret and delivery verification are still required. Free orders, point packs and point redemptions should earn no purchase bonus. |
| Buy points | Pack list empty. No new Whop variants, checkout sessions, prices or charges. The preview checkout handler rejects unsupported requests. |
| Guides and other products | Only server-quoted items with a verified delivery adapter may appear. No active product offers. Existing cash checkout and ownership sync continue separately. A third-party shop link does not grant Club fulfillment authority. |
| Giveaways | Purchased and purchase-earned points never count toward tickets. No ticket redemption or drawing change. |

## Managed preview contract

The server owns all balances, prices and member IDs. Preview handlers are restricted to the Club preview host. The following route descriptions reflect Overskill's build report. The private worker source is managed separately.

- `GET /api/rewards/store` returns the signed-in member, wallet totals, extra tokens, offers, packs and order status. The only initial offer is `helper-1`.
- `POST /api/rewards/redeem` accepts `sku`, `request_id`, `expected_points` and `expected_balance`. A single conditional write spends purchase points first, then free activity points. A repeated member/request pair replays the receipt. Stale prices, stale balances, unknown SKUs and insufficient funds fail closed.
- `GET /api/rewards`, `POST /api/rewards/check-in` and `POST /api/rewards/seen` use the same preview deductions. Check the negative history entry and free activity subtotal.
- `POST /api/plant/ask` should consume one reserved token per completed diagnosis. Follow-ups and clearer-photo requests should not incur another debit.
- `POST /api/rewards/checkout` accepts a quoted pack SKU, request ID and expected cents. Requires a merchant-bound sandbox checkout before enabling any pack. A browser redirect never credits a wallet.

The six UI source copies are in [Rewards preview](../preview/) and [Plant Helper preview](../../plant-helper/preview/src/). The Rewards page and PlantCareLibrary belong under `src/pages` and `src/components` respectively. PointsStore belongs in `src/components` and pointsStore.ts in `src/lib`.

## Preview verification · December 28

Overskill marked preview **1052521** verified. The homepage, Rewards and Plant Helper served `index-PVR5LKvr.js` with `PointsStore-5n_lx-7G.js`. All six uploaded files matched the tested source on readback.

- Signed-out preview requests to Rewards, store, redeem, checkout and Plant Helper cases returned HTTP 401. A signed-in managed-server redemption and a completed diagnosis still need the acceptance checks below.
- Browser tests ran against the downloaded preview with simulated accounts and intercepted payment and member APIs. Phone and desktop checks passed for cancellation, retry after a lost response, one debit, reload, switching to Plant Helper, invalid balances, account mismatch and service outages. The token-only view also passed at 320 and 390 pixels.
- Simulated guide ownership refreshed after delivery. Simulated pack checkout credited nothing on return until a verified balance refresh. Ticket eligibility stayed unchanged. All 23 offline tests passed. No real point pack, paid order, guide fulfillment or AI diagnosis was exercised.
- A separate production release was recorded at 20:26 UTC before the store UI upload. The public site continued to serve `index-p6aepeZt.js`. Production returned 401 to signed-out requests for Rewards, store and Plant Helper cases. Signed-in production gating remains unverified. Publishing the UI alone will not enable point purchases.

## Signed-in preview acceptance

1. Start with a test member who has at least 50 preview points. Record the balance, free subtotal, purchase subtotal, token count and history. Cancel a review and confirm that nothing changes.
2. Redeem once. Reload Rewards and open Plant Helper on another device. Expect one 50-point deduction and one extra token. Verify that a stale second tab cannot overdraw the balance. A different member must not see the token.
3. Once the initial allowance has been used, verify a failed request or an unclear photo, one successful saved diagnosis and a follow-up. Expect exactly one token consumed across that sequence. A real AI call can incur provider costs.
4. Confirm both balances after refresh and verify the published site still has no points checkout. Do not promote token purchases on the strength of simulated receipts.

## Off-platform work still required

The local modules here are contracts and tests, **not installed payment handlers**. Run `node --test rewards/*.test.mjs rewards/commerce/*.test.mjs plant-helper/*.test.mjs` on Node 24.

- Agree on pack sizes, prices, which ordinary purchases earn points, refunds after spending, and whether a guide's monthly free limit also applies to points purchases. Check real diagnosis cost before fixing rates.
- Configure an isolated Whop sandbox merchant and one-time point variants. Use a private server intent per member, pack and request. Persist the configuration before releasing the checkout link. The request format in whopSandbox.mjs follows @whop/sdk 2.8.1.
- Verify signed payment and reversal notifications, re-fetch current payment state, map an immutable member link and normalize the provider data for paymentSource.mjs. Supply a trusted monotonic revision. Reconcile missed notifications. A refund after spending needs a hold or debt rule that cannot convert purchase credits into ticket eligibility. Do not use an email match or checkout return.
- Validate payment matching against a confirmed order and validate reversals before promoting purchase rewards. The managed server uses its own private journal alongside the wallet.
- Configure SKU-level point costs, fulfillment permissions, ownership, stock, shipping and tax rules. Use the delivery protocol in fulfillment.mjs for supported integrations. Reserve atomically, require proof of delivery, finalize once or release on verified failure. A pending invitation, generated coupon or outbound affiliate link is not delivery. Unsupported products remain unavailable for points.
