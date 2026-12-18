# Q1 memberships and pricing

This is a draft for setup. Enrollment stays closed. The Club preview shows the comparison. No provider plans, coupons, roles, account links or charges have been created.

## Member experience

All ordinary Free Plant Drop entrants use the same free experience regardless of Club tier. No Club purchase is required. No membership level adds tickets. Existing staff keep their administrative powers.

| Club tier | Planned benefits | Founders | Standard |
| --- | --- | --- | --- |
| Bronze | Q1 Launch Pad, Plant Answers, guide previews, Rewards, Shop Discounts and the link back to Plant Drop | Free | Free |
| Silver | Bronze plus Plant Answers PDF, Gnat Resource Kit Plus and eligible guide discounts | $7 for year one | $70/year or $7/month |
| Gold | Silver plus monthly expert videos and Gnat Assassin | $27 for year one | $270/year or $27/month |
| Platinum | Gold plus more frequent expert videos and expanded software | $47 for year one | $470/year or $47/month |
| Diamond | Lifetime membership. Exact coverage pending | $297 once | $1,497 once for later buyers |

Before enrollment, confirm delivery of both Silver resources, eligible discounts, the Gold schedule and software access, the distinct Platinum package and Diamond coverage. Do not assume lifetime access includes every future paid product. Guides remain separate purchases unless specifically included.

## Roles and identity

- Every Club tier starts with ordinary member permissions. An active account without an explicit role gets the same Q1 view. No extra role is assigned by this draft. Keep existing staff roles, the future tester role, pricing and purchase records independent. A paid tier never promotes a user to staff or opens the development app.
- Keep one opaque S3 member ID with one verified identity and at most one local account per app. For example, S3 member A can have Drop ID 47 and Club ID 97. Club ID 47 can safely belong to someone else. Preserve the original Drop ID with its tickets. The Club can find it through the shared member ID.
- [Account link schema](accounts.sql) is an offline example for a private service. Use only server-verified issuer and subject values. Confirm both apps expose the same stable identity before linking. If either user is revoked, the identity is missing or records conflict, stop and reconcile. Never merge people by email or expose links to other members.
- The sample database enforces uniqueness. It does not sign anyone in. Shared authentication, managed server restrictions and the Club visit ticket remain separate work.

## Billing setup

1. Start with [setup.json](setup.json). It contains the Club preview catalogue, eight proposed paid prices in USD cents, a separate free account policy and zero live bindings. Use six recurring prices plus two distinct lifetime prices. Keep the standard Diamond price unavailable during the launch offer.
2. Verify the correct Overskill team and Club app. Inspect existing products and reuse exact matches only. Preserve old passes and all guide purchases separately. Use the Payments dashboard or [authenticated connector](https://www.overskill.com/SKILL.md) to set up products and plans after authorization. Confirm whether inactive staging is available before writing anything.
3. Proposed renewal setup for Silver, Gold and Platinum is the standard annual plan with a 90% [one-time discount](https://www.overskill.com/help/articles/setting-up-vat-inclusive-pricing-discount-codes-for-your-paid-app) restricted to those annual plans and eligible Founders. Confirm eligibility, one redemption per member, expiry, tax handling, renewal date and exact first and second charges before activating it. If the provider cannot enforce these conditions, keep the offer disabled. Never create a permanently recurring $7, $27 or $47 annual subscription.
4. Show initial cost and renewal terms before payment. Obtain approval for annual renewal as the default before configuring checkout. A later move to monthly requires the member’s choice. Diamond has no renewal. Preserve eligibility separately from paid status and confirm the first-invoice discount from the seller record. An annual plan ID alone does not prove Founder status.
5. Bind each approved Club product plan ID and provider plan ID on the server with [mapping.mjs](mapping.mjs) using a trusted normalized catalogue. Validate the verified purchase against the signed-in account and app. Require an active, unexpired grant of the right kind and interval. Preserve paid access through scheduled cancellation. Reconcile conflicting grants and fail closed if verification is unavailable. Confirm upgrades after payment and schedule downgrades at term end.
6. Test a guide-only purchase, incorrect amount or currency, wrong app, duplicate events, refunds, failed payment, expiry and account switching. Check renewals and lifetime grants with the provider before launch. Server enforcement is still pending.

Run `node membership/verify.mjs` from the repo root with Node 24 for offline checks. This command uses an in-memory SQLite database and test plan IDs. It sends no network requests.
