# Recover a paid Club membership

December 21, 2026 · HousePlant Club · [Published and checked](../RELEASE-CHECK.md)

**Status of the December 19 Silver purchase.** The provider shows a successful $7 transaction with $0 refunded and an active subscription at $7 every 365 days. The provider product, variant, native plan and Club app identifiers match. The checkout email did not match any of the 12 registered Club logins, the 11 funnel profiles or the comparable member profile emails. A matching ClickFunnels billing contact had no visible Silver or Founders tag. The Club sync ledger did not identify this buyer. This leaves the buyer's signed-in Club access **unconfirmed**. A different checkout email is possible. An unrelated account should never be upgraded on a timing or name match.

## Buyer path

1. Use [the production membership page](https://app.houseplantclub.com/founders/membership#recover) in the original Club account. The member can also open My Plan and select **Already paid? Find my membership**.
2. If the Club already displays the correct Silver pass, skip recovery. Otherwise confirm the displayed login, enter the checkout email from the receipt and request a one-time code. The buyer enters it in the Club. Do not send codes, login links, payment credentials or checkout tokens to support.
3. The platform decides whether it can verify the purchase. Wait for a current Silver subscription and annual renewal details. Check again on a second device. Do not buy again. If another login owns the receipt, or access remains pending, contact support for an ownership review.

## Technical handoff

- A new verified checkout return with the same member, an unexpired Club attempt, a successful payment callback, a receipt and the original checkout intent calls the platform's authenticated purchase claim. The editor keeps the callback on its own origin. Retry a transient failure once. Denied claims stay denied. A recognized purchase refusal no longer sends the member back through login.
- The claim response cannot unlock a tier. Access still depends on the signed-in account's active server grants and verified membership checks. A query string, marketing tag or paid guide never grants Silver. Membership recovery is separate from paying, renewing or refunding.
- Members who no longer have the checkout tab can initiate the platform's email verification flow. No automatic code sends. The recovery request body is excluded from the fetch interceptor's diagnostic payload.
- On the production Club domain, the verified membership view asks the existing contact sync to recompute current facts from the authenticated account with signature deduplication. The app does not supply a tier, arbitrary contact email or force flag. Preview skips the sync. Check the verified **login contact** for the native club-silver tag and club_tier value. A separate billing contact may legitimately have neither. The legacy Founders tier and native Club plan are separate. Do not backfill legacy records to make them appear equivalent.

## Release checks

Verify in a controlled buyer session. The recovery button can request an actual transactional verification email, and checkout is connected to real plans. Confirm the platform supports delivery and redemption on this app. Verify one active Silver pass, current renewal details, no additional charge, expected contact status and no duplicate marketing. If a discrepancy persists, trace the original checkout intent through Overskill support using its private transaction view. Do not transfer ownership or manually edit tiers without verified account evidence.

## Verification record

Overskill verified preview 1028324. The deployed app files matched the four changed source files. Mobile and desktop tests against the hosted JavaScript bundle used simulated accounts, payments, email challenges and access records. They covered correct and incorrect codes, successful claim, transient retry, receipt denial, a successful response without an entitlement, account mismatch and all four plan reviews. The production hostname test also used mocked services. Those preview tests sent no buyer email, payment, account change or live contact update. The owner subsequently published. Tests on the production code still used simulated accounts and payment responses.
