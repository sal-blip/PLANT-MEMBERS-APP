# Q1 memberships and pricing

This is a draft for setup. Enrollment stays closed. The Club preview shows the comparison. No provider plans, coupons, roles, account links or charges have been created.

## Member experience

All ordinary Free Plant Drop entrants use the same free experience regardless of Club tier. No Club purchase is required. No membership level adds tickets. Existing staff keep their administrative powers.

| Club tier | Planned benefits | Founders | New members after launch |
| --- | --- | --- | --- |
| Bronze | Q1 Launch Pad, Plant Answers, guide previews, Rewards, Shop Discounts and the link back to Plant Drop | Free | Free |
| Silver | Bronze plus Plant Answers PDF, Gnat Resource Kit Plus and eligible guide discounts | $7 every year | $70/year or $7/month |
| Gold | Silver plus monthly expert videos and Gnat Assassin | $27 every year | $270/year or $27/month |
| Platinum | Gold plus more frequent expert videos and expanded software | $47 every year | $470/year or $47/month |
| Diamond | Lifetime membership. Exact coverage pending | $297 once | $1,497 once for later buyers |

Silver, Gold and Platinum Founders keep their original annual rate on every renewal. They pay once a year and never monthly. This saves $63, $243 and $423 per year respectively compared with the corresponding standard annual price. Only new members who join after the Founders launch choose between standard monthly and annual prices.

Before enrollment, confirm delivery of both Silver resources, eligible discounts, the Gold schedule and software access, the distinct Platinum package and Diamond coverage. Do not assume lifetime access includes every future paid product. Guides remain separate purchases unless specifically included.

## Roles and identity

- Every Club tier starts with ordinary member permissions. An active account without an explicit role gets the same Q1 view. No extra role is assigned by this draft. Keep existing staff roles, the future tester role, pricing and purchase records independent. A paid tier never promotes a user to staff or opens the development app.
- Keep one opaque S3 member ID with one verified identity and at most one local account per app. For example, S3 member A can have Drop ID 47 and Club ID 97. Club ID 47 can safely belong to someone else. Preserve the original Drop ID with its tickets. The Club can find it through the shared member ID.
- [Account link schema](accounts.sql) is an offline example for a private service. Use only server-verified issuer and subject values. Confirm both apps expose the same stable identity before linking. If either user is revoked, the identity is missing or records conflict, stop and reconcile. Never merge people by email or expose links to other members.
- The sample database enforces uniqueness. It does not sign anyone in. Shared authentication, managed server restrictions and the Club visit ticket remain separate work.

## Billing setup

1. Start with [setup.json](setup.json). The preview draft contains 11 separate paid prices in USD cents and zero live bindings. Silver, Gold and Platinum each have a dedicated Founders annual price and two standard prices. Diamond has two distinct lifetime prices. Bronze requires no billing plan.
2. Verify the correct Overskill team and Club app. Inspect existing products and reuse exact matches only. Preserve old passes and all guide purchases separately. Use the Payments dashboard or [authenticated connector](https://www.overskill.com/SKILL.md) to set up products and plans after authorization. Confirm whether inactive staging is available before writing anything.
3. Use dedicated recurring annual plans at $7, $27 and $47 for Founders. Verify that the initial and renewal amounts match indefinitely. Never implement these prices with a temporary discount. When launch ends, close new enrollment on these IDs while retaining existing subscriptions at the original prices. Open the standard monthly, annual and lifetime plans only to new buyers after launch.
4. Show the initial cost, billing interval, renewal amount and date before payment. Keep Founder status through renewals. Never move a Founder to standard pricing automatically. Confirm the policy for voluntary tier changes or returning after cancellation before allowing either path to change a locked rate. Both Diamond offers are single payments without renewal.
5. Bind each approved Club product plan ID and provider plan ID on the server with [mapping.mjs](mapping.mjs) using a trusted normalized catalogue. Validate the verified purchase against the signed-in account and app. Require an active, unexpired grant of the right kind and interval. Preserve paid access through scheduled cancellation. Reconcile conflicting grants and fail closed if verification is unavailable. Confirm upgrades after payment and schedule downgrades at term end.
6. Test a guide-only purchase, incorrect amount or currency, wrong app, duplicate events, refunds, failed payment, expiry and account switching. Check renewals and lifetime grants with the provider before launch. Server enforcement is still pending.

Run `node membership/verify.mjs` from the repo root with Node 24 for offline checks. This command uses an in-memory SQLite database and test plan IDs. It sends no network requests.
