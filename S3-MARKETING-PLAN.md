# S3 sales experience and rollout plan

**December 21, 2026 · Full Launch Pad.** Keep the Founders card and the eligible upgrade list. Put Shop Discounts and the dismissible community invitation between them. Leave the early-access layout separate. See the [navigation and release notes](ICONS-AND-MENU.md).

**December 21 update** · [Reviewed public pages](CLUB-PUBLIC-PREVIEW.md). Lead with useful free care advice. Position Silver and Gold as the primary paid offers. Disclose that Platinum and Diamond bill at purchase and extra benefits are expected in Q3–Q4 2027, subject to change.

**Preview pass 1 · December 18, 2026.** Membership, checkout review and both Launch Pad layouts are in verified Club preview `1017060`. The editor subsequently published this layout in production `1017692`. See the [installed app follow-up](S3-UPDATE-PLAN.md). [Open Membership](https://preview-erblbx.overskill.app/members/membership) · [Open Q1 Launch Pad](https://preview-erblbx.overskill.app/dashboard?view=early)

**Preview checkout uses real billing.** Stop before submitting payment. This pass changed Club presentation and account checks. It created no plans and changed no prices, processor settings, server grants or drawing rules.

### What changed

- Membership shows a verified Bronze member the locked annual rate and a comparison against future annual pricing. Silver is the default when no tier was selected. The sign-in path preserves a selected offer. Bronze stays free. Planned PDFs, discounts, videos and software are separated from available Plant Answers and guide previews.
- The Club review dialog shows the amount, payment frequency, renewal or lifetime terms, tax notice and the cancellation path for new subscriptions. Billing support handles changes between paid plans. Receipt help goes through Club support. A pending payment offers a status check. A confirmed plan links to Plant Answers.
- The same Launch Pad card appears in the early and full layouts. An eligible Bronze member can compare plans. A paid member gets a Plant Answers shortcut. Existing pass holders and people with pending or failed checks get account guidance. Free Plant Drop, public answer pages, guide checkout and welcome emails were left unchanged.

### Verification and open work

- TypeScript and the local build passed. Browser simulations used the served preview assets, intercepted API calls and simulated accounts and payment forms. Covered 320, 375 and 1152 pixel views, four offers, menu handoff, selected-tier return, keyboard focus, wrong price or app, existing passes, duplicate protection, failed verification and delayed grants.
- An editor simulation with an available session kept checkout in the frame. With cross-site storage denied, the existing sign-in flow failed before checkout. Verify the real editor and a direct signed-in browser separately.
- Tax verification, provider totals, real receipts, benefit delivery, cancellation, cross-device concurrency and Diamond scope still need confirmation. No paid transaction was submitted. The price lock is the verified offer. Keep tier-specific promises marked as planned until tested.
- No new analytics were added. The conversion measurement section below is a proposal. Verify real delivery before expanding promotion or publishing this pass.


**Goal.** Help a grower solve the problem that brought them here, then make the most useful next step easy to understand and buy. Measure success by customers who receive and use what they bought.

## The standard for every offer

Use the same questions when writing a page, reviewing a checkout or adding a product. Adapt the ClickFunnels hook, story, offer and value ladder principles to the member's immediate task.

1. **Hook.** Name the problem in the grower's words. “Why are gnats still coming back after I changed the soil?”
2. **Story.** Show the situation, a useful insight and one action they can take now. Use a real demonstration or an approved example. Give the complete free answer before the invitation.
3. **Offer.** Explain who will benefit, what they can use today and what it helps them do. Show a real sample or app screen. Group included benefits by outcome. List planned benefits separately and leave them out of the purchase promise.
4. **Decision.** Address the biggest hesitation beside the button. Explain price, access, renewal, cancellation or where the item opens. Give each decision one prominent action. Keep comparison, back, free and support options easy to find.
5. **Delivery.** Confirm the purchase, show the receipt path and take the member to the promised benefit. Wait until they have access before suggesting another purchase.

Use the Club's existing colors, typography, mobile cards and plain, encouraging voice. Use real testimonials only with permission. Only display a deadline or availability limit when the business has approved it and the system enforces it. Avoid invented list values, resetting countdowns, fake popularity and preselected extras.

## Two journeys through the same Club

- **A grower wants help.** Facebook or Google → full Plant Answer → free Club invitation → return to the relevant resource → choose a guide if it solves the problem. A guide shopper can buy that guide without upgrading.
- **A member wants ongoing support.** Free Plant Drop or direct sign-in → Launch Pad → see what free membership includes → compare Founders benefits → review one tier → native checkout → verified access → first useful action. Keep the return to Plant Drop visible and preserve the drawing reference.

The visitor's chosen task takes priority. A guide selection survives sign-in. A member arriving to check tickets can go straight back to their drawing. Free entry never requires a purchase, and paid tiers never improve the odds.

## Rollout order

### 1. Membership and checkout

Start with the [live membership flow](membership/README.md#founders-checkout--december-18-2026). Use Silver as the first copy and layout example, then review all four tiers together in preview. Keep the existing account checks, plan identifiers and checkout controls.

| Decision | Proposed experience | Main action |
| --- | --- | --- |
| Guest comparing tiers | Show the free option and what each tier adds. Preserve a chosen tier through signup. | Join free or continue with the selected tier |
| Verified Bronze member | Lead with “You're a free Bronze member.” Show what they can already do. Give each paid card one clear reason to choose it, one verified benefit and its billing term. | Review Silver, Gold, Platinum or Diamond |
| Existing subscriber or pass holder | Show current coverage and how to use it. Explain that support handles switching. | Manage billing, view pass or request a change |
| Membership check fails | Explain why payment is paused and retain the selection. | Retry membership check |
| Reviewing one eligible offer | Repeat the selected tier, what is included now, what costs extra and the renewal or lifetime terms. Keep the payment step free of competing offers. | Continue to secure checkout |
| Payment pending | Explain that access is being confirmed. Handle a refresh or delayed grant without asking for another payment. | Check status |
| Verified purchase | Show the tier, receipt or billing path and first usable benefit. If delivery is missing, offer support. | Open the confirmed benefit |

**Example Silver copy for review**

> **Keep your $7 annual rate as a Silver Founder.**<br>
> Pay $7 today, plus applicable tax. Your membership renews automatically at $7 every 365 days until you cancel. There are no monthly charges.<br>
> **Review Silver · $7/year**

Before this example goes into preview, add one sentence about a verified Silver benefit and show a sample. For example, if the Gnat Resource Kit Plus is available and tested, show an actual step from the kit and explain when to use it. If delivery is unverified, keep that benefit in the planned section.

- Use the [pricing worksheet](membership/prices.csv) for review and the verified catalog for checkout. Silver, Gold and Platinum renew at $7, $27 and $47 annually. Diamond is $297 once with no renewal. Bronze remains free.
- Label future rates **For new members after the Founders launch**. Compare annual with annual. For Silver, $70/year or $7/month applies to future new members. Never imply a Founder moves to that rate. Keep the seven future offers closed.
- On the final payment screen, show the actual total including applicable tax and the cancellation path for subscriptions. If the provider controls that screen, verify the wording and record any gaps. Keep the Club review screen consistent with it.
- Before promoting benefits, confirm Silver resource delivery and discount eligibility, Gold media and software availability, Platinum's additional benefits and Diamond's lifetime scope. Confirm tax settings, receipts and first real access delivery before expanding promotion.

Review in the Club source at `src/pages/Membership.tsx`, `src/components/ClubPlanReview.tsx` and `src/hooks/useClubPlan.ts`. Ensure promotional copy cannot override entitlement checks.

### 2. Launch Pad, Plant Answers and Plant Care Library

| Surface | Proposed change | Success condition |
| --- | --- | --- |
| Q1 Launch Pad | Use the existing welcome and one contextual card. Explain free benefits first. Let interested Bronze members compare tiers. Give paid members a shortcut to a benefit they own. | Returning members can resume their task without repeating the pitch. |
| Public Plant Answers | Keep the complete answer and practical steps first. Test a plant-specific invitation against “Never grow alone again.” Keep the existing free button, relevant optional guide and related answers. | Free signup returns the reader to useful content. Existing links, canonical tags, public access and mobile reading stay intact. |
| Guide preview | Show a visible, relevant title, cover, sample and who it helps. Explain where the guide opens. Use a general Library invitation when there is no suitable public guide. | Hidden products never appear. An explicit guide choice survives sign-in. |
| Guide payment and return | Show the provider price before confirmation. Label external Whop handoffs accurately while embedded checkout remains a pilot. Verify access before showing ownership. | Owners see **View in My Library**, saved-only items remain distinct, and unverified payments get a status check instead of a repeat offer. |
| Shop Discounts and future offers | Identify the seller, any affiliate relationship, valid member terms and where checkout or support happens. | A shopper knows who charges and fulfills the order. Partner offers stay staged until approved and tested. |

Review `src/components/EarlyClub.tsx`, `public/answer-offer.js`, `src/components/AnswerGuide.tsx` and `src/components/PlantCareLibrary.tsx`. Keep the [public answer publishing rules](HOUSE-PLANT-ANSWERS-DOMAIN-PLAN.md) intact. Verify the existing Amaryllis purchase before expanding guide promotion. Preserve the [Q1 access limits](Q1-RELEASE-PLAN.md).

### 3. Test and measure

1. **Establish a baseline.** Check which events already exist. Record eligible offer views, plan reviews, checkout starts, verified purchases and first benefit opens. Separate memberships, guides and affiliate referrals. Keep production, preview and staff tests separate. Use aggregate reporting without names, emails, plant questions or payment details.
2. **Test the first change.** Compare the current Bronze-to-Silver card with a version showing one verified outcome and the locked annual rate. Hold price, product and checkout constant. Review verified Silver purchases per unique eligible Bronze viewer and first benefit opens per verified purchaser. With low traffic, use observed usability sessions and report counts. Avoid declaring a winner from a few sales.
3. **Protect trust.** Track failed verification, duplicate charges, missing access, refunds and support requests. Count verified purchases once per transaction. Exclude blocked attempts, incomplete checkouts and unrelated Whop products from sales. Stop a rollout if the wrong amount, duplicate purchase or missing entitlement appears.
4. **Preview before release.** On mobile and desktop test a guest, a Bronze member, paid members, an older pass, an owned guide and unavailable verification. Check the back button, refresh, sign-in return, readable terms, keyboard navigation and screen reader labels. Use simulations for payment outcomes. Preview uses live billing, so stop before payment in dry runs.
5. **Review before publishing.** Record the screenshots, tested account states and unresolved risks. Confirm benefit delivery, approval for any real transaction and a rollback path. Keep the previous copy available. Publish only after review. Check production against the approved screens.

## Reuse for the next product

For each new offer, document the customer question, available benefit and evidence, exact offer and seller, audience exclusions, one primary action, delivery destination, success measure and fallback if verification fails. Review these against the current billing and access rules before drafting copy.

**Deferred.** ClickFunnels welcome emails, automated paid-tier switching, shared sign-in, the Club-visit ticket, full in-app guide hosting and broader Q1 access enforcement remain separate projects. This plan creates no new dependencies on paid AI tools.
