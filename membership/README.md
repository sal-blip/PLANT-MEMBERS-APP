# Q1 memberships and pricing

**All four paid Founders offers are live in Overskill Payments.** Review the [test limits](#founders-checkout--december-18-2026) before proceeding.

[Membership recovery](MEMBERSHIP-RECOVERY.md) covers missing Silver access, receipt verification and new purchases on the published Club site.

## Member experience

All ordinary Free Plant Drop entrants use the same free experience regardless of Club tier. No Club purchase is required. No membership level adds tickets. Existing staff keep their administrative powers.

| Club tier | Planned benefits | Founders | New members after launch |
| --- | --- | --- | --- |
| Bronze | Q1 Launch Pad, Plant Answers, guide previews, Rewards, Shop Discounts and the link back to Plant Drop | Free | Free |
| Silver | Bronze plus Plant Answers PDF, Gnat Resource Kit Plus and eligible guide discounts | $7 every year | $70/year or $7/month |
| Gold | Everything in Silver plus live sessions with Jonny and Antonio, monthly expert-led plant care videos and Gnat Assassin software access | $27 every year | $270/year or $27/month |
| Platinum | Gold plus more frequent expert videos and expanded software | $47 every year | $470/year or $47/month |
| Diamond | Lifetime membership. Exact coverage pending | $297 once | $1,497 once for later buyers |

Silver, Gold and Platinum Founders keep their original annual rate on every renewal. They pay once a year and never monthly. This saves $63, $243 and $423 per year respectively compared with the corresponding standard annual price. Only new members who join after the Founders launch choose between standard monthly and annual prices.

For benefit delivery, confirm delivery of both Silver resources, eligible discounts, the Gold schedule and software access, the distinct Platinum package and Diamond coverage. Do not assume lifetime access includes every future paid product. Guides remain separate purchases unless specifically included.

## Roles and identity

- Every Club tier starts with ordinary member permissions. An active account without an explicit role gets the same Q1 view. No extra role is assigned by this draft. Keep existing staff roles, the future tester role, pricing and purchase records independent. A paid tier never promotes a user to staff or opens the development app.
- Keep one opaque S3 member ID with one verified identity and at most one local account per app. For example, S3 member A can have Drop ID 47 and Club ID 97. Club ID 47 can safely belong to someone else. Preserve the original Drop ID with its tickets. The Club can find it through the shared member ID.
- [Account link schema](accounts.sql) is an offline example for a private service. Use only server-verified issuer and subject values. Confirm both apps expose the same stable identity before linking. If either user is revoked, the identity is missing or records conflict, stop and reconcile. Never merge people by email or expose links to other members.
- The sample database enforces uniqueness. It does not sign anyone in. Shared authentication, managed server restrictions and the Club visit ticket remain separate work.

## Billing setup

### Billing decision

Use **Overskill Native Payments** for every paid House Plant Club membership. Set up Silver, Gold and Platinum subscriptions and Diamond lifetime purchases in the Club app’s Payments catalog. Bronze stays free. Members start checkout inside the Club and manage their subscription through Overskill’s billing controls.

Overskill can use Whop to process a payment behind the scenes. The Club server must verify the native plan and member entitlement before granting tier benefits. Keep the existing direct Whop integration for individual Plant Care Library guides. Never create duplicate membership offers in that store or use guide receipts to assign membership.

[Overskill’s explanation of app access and product sales](https://www.overskill.com/help/articles/selling-access-to-your-app-vs-selling-products-through-your-app)

### Native access checks

The server adapter [native.mjs](native.mjs) is ready for preview integration. It uses Overskill's [current entitlements](https://www.overskill.com/help/articles/checking-paid-access-in-your-app-s-server-code) for the signed request. Overskill manages subscription events. No separate list of paying members is needed. Keep the current access check separate from purchase history.

- The trusted catalog adapter sets `billingSystem: "overskill-native"` only on rows verified through the Club's native Payments catalog. A provider value of `whop` alone is insufficient. Ignore client-supplied catalog metadata.
- Run `requireNativeMembership(request, runtime, feature, handler)` inside the existing server endpoint after account, ownership and release checks. Supply verified `principal`, `readCatalog`, `getEntitlements`, the worker environment, approved bindings and a server-owned map from feature key to allowed tier names. The feature must come from the endpoint. Missing features are denied. No new paid benefits were enabled.
- Keep retired Founders IDs in the lookup for continuing subscribers. A scheduled cancellation preserves access until period end. Resolving two active plans, partial ID matches or a potentially incomplete 50-grant list requires reconciliation before checkout. The UI offers no new sale in that state.
- The Club preview and this adapter use the same plan check in [nativeAccess.ts](nativeAccess.ts). Only the server can authorize protected work. The adapter and checkout handler have passed offline tests and still need installation on the managed worker. No native product IDs have been bound.
- Run `node membership/native.test.mjs` on Node 24. Tests use simulated entitlements and no network.

### Provisioning checklist

1. Start with [setup.json](setup.json). The offline template contains 11 separate paid prices in USD cents and zero live bindings. Silver, Gold and Platinum each have a dedicated Founders annual price and two standard prices. Diamond has two distinct lifetime prices. Bronze requires no billing plan.
2. Verify the correct Overskill team and Club app. Inspect existing products and reuse exact matches only. Preserve old passes and all guide purchases separately. Use the Payments dashboard or [authenticated connector](https://www.overskill.com/SKILL.md) to set up products and plans after authorization. Confirm whether inactive staging is available before writing anything.
3. Use dedicated recurring annual plans at $7, $27 and $47 for Founders. Verify that the initial and renewal amounts match indefinitely. Never implement these prices with a temporary discount. When launch ends, close new enrollment on these IDs while retaining existing subscriptions at the original prices. Open the standard monthly, annual and lifetime plans only to new buyers after launch.
4. Show the initial cost, billing interval, renewal amount and date before payment. Keep Founder status through renewals. Never move a Founder to standard pricing automatically. Confirm the policy for voluntary tier changes or returning after cancellation before allowing either path to change a locked rate. Both Diamond offers are single payments without renewal.
5. Bind each approved Club product plan ID and provider plan ID on the server with [mapping.mjs](mapping.mjs) using a trusted normalized catalogue. Validate the verified purchase against the signed-in account and app. Require an active, unexpired grant of the right kind and interval. Preserve paid access through scheduled cancellation. Reconcile conflicting grants and fail closed if verification is unavailable. Confirm upgrades after payment and schedule downgrades at term end.
6. Test a guide-only purchase, incorrect amount or currency, wrong app, duplicate events, refunds, failed payment, expiry and account switching. Check renewals and lifetime grants with the provider before launch. Server enforcement is still pending.

Run `node membership/verify.mjs` from the repo root with Node 24 for offline checks. This command uses an in-memory SQLite database and test plan IDs. It sends no network requests.

## Checkout preview and activation checklist

### Founders checkout · December 18, 2026

Overskill deployed [Membership](https://app.houseplantclub.com/members/membership) in production build `1016982` after the API reported a missing dist bundle. The editor release supersedes that error. All four production checkout sessions returned the expected plan, USD amount and Club return URL. No payment was submitted.

[Open Membership in preview](https://preview-erblbx.overskill.app/members/membership). These are real billing plans. A signed-in free member sees **Bronze · Free member**, a Silver upgrade and a button on each paid card. Review the terms before continuing. Never submit a payment during a dry run. New members can start signup on a public card and return to their chosen plan.

| Account state | Action |
| --- | --- |
| Verified Bronze | Select any paid tier, review the cost and continue to payment. |
| Editor sandbox | Verify the signed-in account in place using the native service. Block payment on unverifiable responses and allow retry. |
| Existing subscriber | Show the current plan and billing options. Plan changes can be requested through support. |
| Legacy pass | View pass or ask support about switching. |
| Verification pending or failed | Review status or retry verification. Do not open another checkout. |

A support request starts an email draft. Automatic paid-to-paid changes and prorated credits are still pending. Tests used simulated member and staff sessions, including an admin with a numeric ID. The in-frame simulation with an available session opened all four checkout forms without another tab. A separate cross-site iframe with storage blocked failed before sign-in. The editor depends on the host authentication session. Verify the real editor session separately.

- Silver, Gold and Platinum renew every 365 days at $7, $27 and $47 respectively. Diamond costs $297 once without renewal. Future Diamond benefits are still being defined. Applicable tax is separate. Standard prices remain comparisons.
- [Founders mapping](founders-preview.json) supersedes the [original Silver example](silver-preview.json). Do not create these offers again. The billing environment is live. The mapping uses the preview contract and expected entitlement shape. Verify actual grants before relying on them for benefits.
- Provider reads confirmed initial prices and renewal terms. Four non-charging requests to `POST /api/whop/checkout-session` returned HTTP 201, the expected currency, price, app, product, numeric plan, provider plan, checkout intent and return host. Managed checkout and `/api/me/entitlements` supply the transaction and access state. The custom worker adapters remain local.
- The frontend recognizes the signed-in member and existing pass. Neither the redirect nor browser state grants membership. Simulated accounts exercised numeric and string IDs, all four purchases, return, expiry handling and retry after unavailable checks. Multiple devices can still race. Confirm atomic reservation, first real entitlement, cancellation, receipts, benefit delivery and refund behavior. No payment was submitted during these tests.
- The updated shop and library UI exclude memberships even though the generic shop API includes them. The Q1 limited menu remains preview-only.
- The three additional products used one 176-credit job, leaving 1,357. All four products returned a tax verification flag. Review Overskill Payments before relying on tax collection. The native app identity is `erBlBx`. Free Plant Drop has no billing integration.

The [December Whop activity review](../S3-UPDATE-PLAN.md#whop-payment-review) found no transactions tied to these four offers.

### Club sales preview

[Preview `1017060`](../S3-MARKETING-PLAN.md) updates the member decision, checkout review and Launch Pad. The editor published that preview in production `1017692`. See the [installed app checkout fix](../S3-UPDATE-PLAN.md) for the latest verification status. The four live price bindings and the seven closed future prices are unchanged.

### Remaining platform work

1. Confirm the connected team and Club app `erBlBx` using `whoami` and `list_apps`. Inspect Payments and `list_app_products`. Check whether writes can safely stage inactive products, whether an initial product automatically creates a price, and whether one product supports two lifetime prices. Do not add an accidental one-time price to a subscription. Keep guides, historical passes and Free Plant Drop untouched.
2. Use [prices.csv](prices.csv) to distinguish the four live Founders offers from the seven future prices. Use `create_app_product` and `create_app_plan` only for missing, supported prices in an isolated setup. If Diamond requires separate products, verify lifetime access for each. Only approved Founders offers should open at launch. Keep standard offers closed until the later sales window. Confirm benefits, especially Diamond, before taking payment.
3. Record both IDs from trusted sources. On the server run the validator on a normalized catalog. Each row needs the fields read by [mapping.mjs](mapping.mjs) plus provider, kind, access and active state. Supply separate operator-approved bindings containing key, planId and productPlanId. Never accept the catalog from the browser. Run `node membership/catalog.mjs /path/to/verified.json` on a JSON object with catalog and bindings arrays to generate the display mapping and VITE variable names with enrollment closed. Running it without a path prints the worksheet.
4. Mount the server check in [checkout.mjs](checkout.mjs) at `POST /api/club/checkout` on the preview worker. It requires the authenticated active Club principal, a private price list, approved offers, and a complete billing lookup including legacy passes and pending payments. No such handler is deployed yet. Apply the same checks inside the managed checkout session mint and reserve one active attempt per member atomically. A separate preflight alone cannot prevent simultaneous or direct provider requests. Block mismatched accounts, amounts, terms, destinations and duplicates. Keep general enrollment closed until enforcement is verified.
5. The app has a guarded Elements checkout and a same-tab return to Membership. The browser marker is for navigation only. A signed-in buyer waits for the matching active server entitlement. Only a verified billing link opens billing management. Verify webhook delivery, paid feature checks, receipts, refunds, signed-out recovery, stale tabs, cancellation, revocation, overlapping plans and real account changes. Do not route a paid tier through the legacy Founder pass flow.
6. Use [Overskill's test checkout](https://www.overskill.com/help/articles/test-your-checkout-without-paying) only after checking the selected account and first eligible price. The editor test can grant access, and a normal preview checkout can charge real money. The editor simulation cannot prove annual renewal. Keep broad enrollment closed until the managed checks, benefits and real integration are accepted.

### Tests and limits

Run `node membership/checkout.test.mjs` with Node 24. The local contract exercises all eleven prices, incompatible sales windows, guide ownership, duplicate or existing purchases and invalid catalog/account data. The separate browser simulation uses a synthetic Silver plan and simulated Whop Elements. It verifies that a different account cannot start checkout and that a return waits for an entitlement before displaying Silver, a scheduled end date and billing management. Simulations also checked all seven standard price choices, the old $7 pass and a forged success URL. No provider checkout, subscription creation, auto-renewal or protected benefit was tested against a real member.
