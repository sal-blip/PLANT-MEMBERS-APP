# Who gets access in HousePlant Club and Free Plant Drop?

December 28, 2026 · Read-only review of Overskill's account and profile records, app source and local simulations. No account, role, subscription or billing changes.

## What connects a member to a purchase

A signed-in user has an app-specific account ID. In this snapshot, Club profiles refer to the **app user row ID** through `author_id`. Drop profiles refer to the equivalent Drop row through `overskill_user_id`. The platform's underlying `user_id` is separate. Eighteen distinct nonempty platform IDs appear in both app rosters. That overlap provides a reconciliation check. It cannot establish that a browser signed in on one domain has a working session on the other.

| Source | Snapshot | Meaning |
| --- | --- | --- |
| Club app users | 34 active rows, all marked free | Platform access label. Native orders need a separate check. |
| Club member profiles | 47 rows across 35 author IDs | All 34 current accounts have a match. Twelve IDs appear twice. One profile ID is outside the current roster. |
| Club legacy funnel | 33 profiles, all free, each linked to a current account. Zero legacy order rows | One registered account lacks this profile. Actual native paid subscriber count remains unverified. |
| Community roles | Zero explicit rows | Authority can still come from ownership or platform and server grants. |
| Drop | 24 active app users marked free, 24 matched profiles | One profile per registered app account. Club purchases carry no extra drawing rights. |

The [membership screen](https://app.houseplantclub.com/founders/membership) checks native grants from the authenticated session and the legacy Founders pass returned by the server. The native resolver checks both plan IDs, paid access, active state, term and expiry. It recognizes four Founders products and six upgrade paths. Refunded, revoked and expired base grants are ignored. A guide order grants no membership. Unknown payment state, conflicting base grants and pending claims must be resolved before selling again. The [receipt recovery flow](../MEMBERSHIP-RECOVERY.md) remains the path for a missing purchase. Never assign someone a paid tier based solely on email, a return URL, job title or staff role.

## What people can see

| Membership or control | Effect |
| --- | --- |
| Bronze · free | Browse answers and guide previews, save favorites and explore offers. A free account does not grant every paid guide. |
| Silver · $7 yearly | Founders pricing. Printable answers, Gnat Resource Kit Plus and eligible discounts are described as planned. Verify fulfillment before advertising availability. |
| Gold · $27 yearly | Silver plus planned live classes, monthly expert videos and Gnat Assassin. |
| Platinum · $47 yearly | Additional videos and software targeted for later in 2027. |
| Diamond · $297 once | Lifetime membership. Additional inclusions are still being defined. Check the upgrade issue below before promoting it. |
| Ordinary account or moderator | Limited Club preview by default. Community moderators receive server-authorized moderation actions. Moderator status alone cannot open the full preview or the Plant Answers editor. |
| Community owner or community admin | Community administration and the Plant Answers admin check. The main Club admin panel separately reads the server's members configuration. |
| Verified Club admin, creator, team seat, app admin or `q2_tester` | Full preview navigation. The tester flag grants no additional authority by itself. Provisioning of that custom role was not verified. |
| Free Plant Drop admin | Drop checks its own admin role for drawing management. The two apps have independent access rules. |

The reduced Club navigation is selected only on the Club preview hostname. Production uses the regular member shell. Hiding a link, restricting a preview or applying search exclusions cannot enforce a backend permission. Verify each protected request separately, including direct navigation.

## Priorities before promoting paid upgrades

1. **Protect lifetime upgrades.** In simulation, standalone Diamond survives without a subscription. A Diamond *upgrade* currently relies on the earlier base plan. My Plan can stop the earlier annual renewal, so when that base expires the resolver can lose the lifetime tier if the service supplies only the add-on. Confirm what the server grants at upgrade and after expiry. Persist the verified lifetime grant independently of the base. Test refund, cancellation and expiry before changing real billing.
2. **Resolve multiple upgrades deterministically.** With Silver plus valid Silver-to-Gold and Silver-to-Diamond upgrades, the first matching add-on won in the sample. Validate both upgrade identifiers and billing terms server-side and flag inconsistent chains for review. Test both input orders.
3. **Unify the benefit check.** My Plan and Launch Pad use `useClubPlan`. Some benefit tiles, badges, the BTI page and Roadmap still use `useFounderTier` and older tier names. The old software grid also describes passes as one-time. Align these with the server's current effective membership and the yearly Silver, Gold and Platinum terms. The older Plant Doctor Live tile requires the legacy Platinum level. Confirm whether that event differs from the promised Gold live sessions.
4. **Reconcile profiles before enforcing uniqueness.** Review the duplicate pairs, unmatched author and missing legacy profile using verified app IDs. Preserve history. Check app-admin and community-admin permissions independently using authorized test accounts. Recheck session changes, cancellations, revocations and direct links. No member records were merged during this review.

Run `node membership/review/access.mjs` with Node 24 from the repository root. The [resolver snapshot](clubRelease.ts) matches the app source used in this review. The checks use synthetic grants, exercise four base tiers, six upgrades, expiry, refunds, conflicts and preview roles, then print the two problematic outcomes. These tests cannot establish real subscriber access.
