# S3 Update Plan

## Membership, Welcome Tour, and Roadmap

- Add **Membership** to the main menu. Link to it from the public homepage, Roadmap, and Founders Preview. Show the signed-in member’s verified plan, existing pass, and billing management where supported. Compare all five tiers and distinguish available benefits from planned benefits.
- Bronze is free. Founders pricing covers the first full year at $7 for Silver, $27 for Gold, and $47 for Platinum. Diamond is $297 lifetime. From the start of Year 2, monthly and annual prices are $7/$70, $27/$270, and $47/$470 respectively. Diamond is $1,497 lifetime. Keep new paid enrollment paused while benefits and billing are configured. When paid plan changes are ready, show the cost and effective date before confirmation. Apply upgrades after confirmed payment and downgrades when the current paid term ends.
- Replace the first-visit photo check with a Welcome Tour after sign-in. Introduce Community, Plant Academy, and Launch Pad, then point to the first challenge when available. Include daily Rewards when the feature is active. The tour uses zero Overskill AI calls.
- Use Roadmap for member progress and quarterly milestones. Move the pricing comparison to Membership. Add a countdown when the next deliverable and its date are confirmed.
- Keep Plant Weather first. Show current conditions, temperature, and the Indoor/Patio selector and care tip on the main card. Put the detailed humidity, wind, and air quality graphics in More, with overnight low, rain window, and gust forecast.

## Community and Plant Academy

- Put slim My Posts and Saved Posts filters side by side below Sprouts and above the Feed settings. Use a mint profile icon and a gold bookmark. Filter across accessible posts, including older posts. Return to the full Feed from the same controls. Move Saved Posts out of More and retain a working path from old bookmarks links.
- Carry the plant or symptom into the composer when a member asks from a zero-result Answers search or from a published answer. Suggest a Whop guide to editors by plant and symptom. Editors can keep, replace, or clear it. Members can preview it in S3, buy through Whop, or open it if owned. Show “No related guide yet” and “Browse Plant Care Library” when unmatched.
- Rename Topic Guides to Collections. Show “Curated Community posts, grouped by topic” inside the page. Let members suggest a topic with an optional Feed thread. Admins review suggestions in private and curate the Collections. Keep Messages and Guidelines in More. Catch Up / Field Notes placement remains open.
- Keep the Fungus Gnat Care Plan and Whop Plant Care Library. Work toward three S3-exclusive care experiences. Verify which experiences are available before listing all three as an included benefit.

## Shop, Plant Drop, and Rewards

- Use the supplier’s ten 4-inch candidates for a local Shop demo. Verify exact variants, recent demand, retail prices, approved photos, and product links. Show the regular price crossed out and the 20% preview member price beneath it. The supplier handles checkout.
- Initial candidates are Monstera deliciosa, Golden Pothos, Laurentii Snake Plant, ZZ Plant, Bonnie Spider Plant, Braided Money Tree, Ficus Tineke, Philodendron Brasil, Pink Princess, and Thai Constellation. Feature Monstera, Golden Pothos, and Laurentii on Launch Pad. The December 8 supplier snapshot lists wholesale costs, not customer retail prices. Recheck Thai Constellation stock first.
- Preserve Plant Drop as a distinct public experience. Use S3’s `/plant-drop` page as its eventual Facebook destination, with one sign-in and one ticket ledger after existing entries can be carried over safely. Entry is free and joining the broader S3 community is optional. Launch Pad links to the page through a floating plant card, with shared entry times and status when the feed is connected. Let members minimize it per drop.
- Add Rewards at the top left of the global menu with a gold medal. Use Plant Points as the working name. Award one point on the first signed-in visit each day. Add awards for helpful replies, verified course or class completion, and verified purchases. Reverse purchase awards on refunds. Show balance, earning history, and available rewards.
- Add a tiny gold badge to the flower menu icon. Show points earned since the last Rewards visit or a dot for an outstanding action. Briefly shimmer for a new award or action and respect reduced motion. Show the first earned point and the menu location in the Welcome Tour.

## Release checks and deferred decisions

Test mobile signup through the Welcome Tour, Launch Pad and challenge links, Founder receipt access, membership states, Feed pagination, reduced motion, and duplicate prevention for tickets and awards. Use the Overskill managed source and preview workflow.

Confirm the first deliverable date, paid benefit availability, billing setup, the standalone Buy it now button, and future points-for-tickets rules before enabling those features.

## Preview implementation checkpoint

- The first S3 preview pass contains Membership, the Welcome Tour, Roadmap, Plant Weather, the two Feed filters, Collections, the Answers handoff and guide picker, and the ten-product Shop preview. The 7-Day Plant Check-In is still a draft, so the Welcome Tour offers Plant Academy until the course is published.
- Collection suggestions are stored privately in the user-scoped `collection_suggestion` entity. Review them in the Overskill data table. An in-app admin queue still needs a server-side staff read.
- Shop retail prices, product photos, and checkout links need supplier verification. The first three cards can show the existing illustrations.
- S3 has a public `/plant-drop` page and a Launch Pad card that stays visible between drops. The card links to the S3 page and uses a floating transparent PNG with a moving gold border. Set `VITE_PLANT_DROP_FEED_URL` to show a scheduled plant, countdown, or recent results. Add `cutout_image_url` to a drop’s feed record to replace the default Monstera with a transparent image of the featured plant. The page links to the existing Daily Plant Drop drawing and My Entries during the transition. The shared sign-in and ticket migration still need backend work.
- The Rewards page and badge are staged. Keep `VITE_REWARDS_ENABLED` off until S3 has an authoritative rewards service. The client expects `GET /api/rewards`, `POST /api/rewards/check-in`, and `POST /api/rewards/seen`. The service needs an idempotent daily award and verified earning events.
- Use the S3 preview for rollout checks. On December 8, Overskill reported a subsequent production deployment (`954623`). The Cloud network blocked direct access to the live domain, so live behavior still needs a phone smoke test.

## Next delivery sequence

### 1. Close the free member loop

- Start from a public share link on a real phone. Join, finish the Welcome Tour, and land on Launch Pad. Compare sign-in and return behavior against the preview fixtures.
- Review the existing Day 1 and Day 7 Plant Check-In draft. Recommended first deliverable is the free check-in loop. Use one plant, record an observation, and reopen the same check-in a week later. Until the lesson is approved, keep the tour’s Plant Academy fallback. Add the Roadmap countdown only when the deliverable date is confirmed.
- Use two beta accounts to test the help loop. Search Answers, carry the search into a question, post a reply from the second account, then reopen the original thread from the alert or Launch Pad and add an update. Verify older posts and bookmarks in the Feed filters. Reuse the existing check-in milestones to measure starts and returns.
- Add a staff-only Collections suggestion queue if the team needs to review inside S3. The Overskill data table can serve as the review inbox during the pilot. Leave final Catch Up / Field Notes placement open while testing how members find updates.

#### Free member beta checkpoint · December 8, 2026

- Reviewed the two draft lessons and verified that the three existing Plant Answers they reference are published. The member takes a reference photo or note, records the first check-in, then compares the same plant seven days later. Sharing the comparison in Community is optional.
- Launch Pad now checks course availability before offering the challenge. Once a member starts, it shows when the follow-up opens and links to the saved lesson. While the course is a draft, the Welcome Tour and Launch Pad point to Plant Academy. Catch Up links to the public challenge overview.
- Launch Pad and the global bell open the exact reply, even after a reload or on a busy thread. The inbox refreshes when the member returns to the app.
- Mobile Chromium tests passed with simulated auth, progress, and two member accounts. The checks covered the welcome flow, failed-save recovery, week-later completion, and Answers search through a Community reply and follow-up. Live sign-in, notification delivery, and real-device behavior still need the two-account preview check. After that, publish the pilot lesson and verify the date before assigning the Roadmap countdown.

#### 7-Day Plant Check-In release plan

- Staff can open the real draft lessons in the Overskill preview from [Admin Tools → Courses](https://preview-erblbx.overskill.app/members/admin?tab=courses&rehearse=plant-check-in). Save Day 1, check that Day 7 is locked, use **Simulate seven days**, then save Day 7. Test progress stays in that browser tab.
- The first pilot uses two checkpoints. On Day 1, choose one plant and keep a reference photo or note. Seven days after saving, reopen the exercise from Launch Pad and compare the same detail. Members can choose to share what changed in Community. S3 saves completion dates. Members keep the observation or photo themselves for this pilot.
- To open the member pilot, publish the draft course and activate its staged Launch Pad step once the release is approved. Verify a regular member can save Day 1, sign back in on another device, and save Day 7 after the actual interval. Use a second account to check progress isolation. Confirm real persistence, the return link, and optional sharing before promoting it more broadly.
- Launch Pad provides the return cue today. A timed email or push reminder would need a scheduled send tied to the saved Day 1 date and notification preferences.

### 2. Close a purchase loop and validate the first paid tier

- Use one published Plant Answer and one matching guide for the future checkout test. Verify that the member can preview it, pay through Whop in an S3 pop-up, and reopen the owned guide after signing back in. Check canceled and failed payments and the ownership state after a refund.
- Define and finish one instantly usable Silver benefit. Start by checking what already exists for the Plant Answers PDF and Gnat Resource Kit Plus. Confirm recurring Silver savings, Gold’s software and monthly expert schedule, Platinum’s distinct benefit, and the scope of Diamond lifetime coverage.
- Confirm how existing Founders transition to Year 2 prices, including renewal consent and effective dates. Keep new enrollment paused until checkout, access, an upgrade, and an end-of-term downgrade have been verified. Preserve legacy passes and receipts.
- Validate one physical Shop listing before filling all ten product cards. Obtain the exact supplier variant, approved photo, regular retail price, dealer checkout URL, and proof of how the member discount applies. Check the full handoff as a member.

#### Earlier hosted Whop checkout test

- Pilot one published answer, **How to transition outdoor plants indoors for winter**, and the **Tropical Plant Care Kit**. The Whop API confirmed a $17 one-time checkout at the time of testing. The association is available through the [explicit preview link](https://preview-erblbx.overskill.app/members/community/answers/c87ef391-46f9-4c0b-8f60-5e6b69bf9a27?test-guide=1).
- Preview in S3, open Whop checkout, then return to the library tab. S3 checks Whop on return and offers **Check my purchase**. Only the authenticated access ledger determines ownership. Verified purchases appear in **My Library**, where members can open the content on Whop.
- Mobile automation covered cancellation, failed reconciliation, return, reload, and refund using simulated checkout and access responses. The Whop API verified the Tropical Plant Care Kit plan. An earlier production diagnostic reported a missing `WHOP_ACCOUNT_ID`. The current signed-in production access sync still needs verification.
- Whop can also bill paid subscriptions if the team selects it for new memberships. Confirm each plan and its S3 entitlements before enrollment. Supplier checkout remains the plan for physical Shop items.

#### Revised guide purchase flow

- The buyer test required a second account and showed the broader Whop store. Several distinct guide products, including three Amaryllis listings, share one Synthesise experience. Store visibility and access to individual guide files still need separate verification.
- The required payment flow uses one S3 account. A Plant Answer opens the guide preview, and Buy opens an embedded payment pop-up inside the current S3 page. Whop processes the payment. The member completes checkout without a Whop storefront visit or separate Whop sign-in, sees the receipt in S3 Purchase History, and opens the purchased guide in S3 My Library. Keep saved previews distinct from verified purchases.
- Use a server-confirmed paid event and the S3 buyer ID from the checkout session to record the order and unlock its exact guide. A refund must update the purchase history and access. Member and guide authorization stays on the server, including access to downloads. Keep a verified migration path for existing Whop purchasers.
- The **Tropical Plant Care Kit** is the direct checkout preview. The separate Overskill-managed payment endpoint returned `plan_unavailable` for that Whop plan. For the next delivery test, use the existing **Amaryllis Gift Care Kit** purchase on the published app.
- Acceptance covers a signed-in checkout, one product unlocked, a receipt and guide available on another device, and correct behavior after cancel, retry, an unrelated account, and refund. Confirm the test with a purchase before publishing the new flow.

#### Direct Whop checkout preview

- Whop issued a checkout configuration for the pilot guide under the existing Houseplant & Indoor Plant Care merchant account. The [S3 preview pilot](https://preview-erblbx.overskill.app/members/community/answers/c87ef391-46f9-4c0b-8f60-5e6b69bf9a27?test-guide=1) uses Whop's embedded form inside the guide dialog.
- Overskill’s editor reports that its managed checkout upgrade needs support.
- On a payment completion, S3 now sends the buyer to the guide in My Library. The pilot checkout configuration uses that S3 destination for Whop’s return as well. S3 shows ownership only after the authenticated ledger confirms the exact product, and the check can resume after refreshing.
- Simulated mobile browser tests covered returning to the right guide, cancellation, a declined payment, and server-confirmed ownership. A live test of the corrected return and a checkout by someone signed out of Whop remain open. Purchase History and hosting the full guide in S3 are still pending.

#### Published Amaryllis purchase and in-app delivery

- **Status: Paused.** Resume with the existing Whop and Synthesise setup. Jonny chose Synthesise because it made ready-to-sell products that worked with Whop checkout.
- On December 8, 2026, the Android test used the published S3 app. Whop recorded a successful $0 **Amaryllis Gift Care Kit** purchase at 6:12 p.m. Eastern and confirmed the buyer’s access. The payment record identified Whop-hosted checkout. After purchase, the buyer landed in the Whop workspace. S3 showed no purchase in My Library and still offered **Get it on Whop**. The seller account’s Whop API listed no registered webhooks. The production access sync failure still needs a signed-in trace.
- Keep Whop for processing payments and keep the member’s library and reading experience in S3. After server verification, automatically add the exact product to **My Library**. The buyer should have no Save step. On the Plant Answer and guide preview, show **View in My Library** once ownership is verified. While the check is pending, avoid prompting the member to pay again. Keep the receipt in S3 Purchase History.
- The Amaryllis product grants access to a Synthesise experience. Whop’s API returned no native course for that experience. Whop exposes purchase and access data and can read native course lessons and their attachments. Synthesise content needs an approved export or authorized content API. A live Synthesise connection is optional if we can import the source. [Whop API specification](https://api.whop.com/openapi.json)
- Resume with one approved Amaryllis source file. Serve the guide through a private reader in S3 and use the Plant Academy lesson player for courses. Check the member’s product access server-side before serving paid content. Reconcile the existing Amaryllis purchase, then prove it appears automatically and opens in S3 without another payment. Also test embedded checkout with a buyer who starts signed out of Whop.

#### Plan B — Coassemble (deferred)

- Revisit Coassemble if the Synthesise guides cannot be exported or served in S3, or if Jonny needs an embedded course builder. Overskill’s connector documents read actions. Coassemble’s separate API supports an embedded builder and player with signed learner links. Whop would still handle checkout, and S3 would verify purchase access before opening the course in My Library. [Overskill connector](https://www.overskill.com/integrations/coassemble/docs) · [Coassemble embed starter](https://github.com/coassemble/embed-starter)
- A paid plan with API and authoring access is required for embedded authoring. The starter’s simulated tests passed. Independent customer reviews, pricing and learner limits, and a live S3 mobile checkout-to-course test remain open. [Coassemble plan requirements](https://github.com/coassemble/moodle-mod_coassemble#requirements)

### 3. Close the Plant Drop acquisition loop

- Preserve Jonny’s [original Daily Plant Drop](https://daily-plant-drop.overskill.app) funnel. Visitors follow the Facebook link to the standalone site, sign in to a free Plant Drop account, and complete the Plant Passport with their name, email, and mailing address before claiming their first entry. The site confirms the claim on screen and records it in My Entries. Members return to the same Plant Drop address and use the same account to see their entries.
- Keep up to four free entries per drop. Members can claim the first entry, return at six-hour intervals for up to two more while the drop is open, and earn one share bonus. Keep prize eligibility, winner review, and the 60-day featured-prize cooldown from the original rules. Email and SMS marketing consent stays optional. [Original giveaway rules](https://daily-plant-drop.overskill.app/rules)
- The original Daily Plant Drop preview offers free S3 membership on the public landing page and after the first confirmed ticket claim. **Explore S3 Plant Academy** opens the public S3 welcome page with `src=plant_drop`. Members can return to the drawing from the confirmation. [Daily Plant Drop preview](https://preview-nmwnzj.overskill.app) · [S3 welcome page](https://plantcare-members-community.overskill.app/?src=plant_drop)
- Keep the original public drawing as the ticket authority until S3 supports protected claims and the original eligibility and winner rules. Use the same drop ID, image, and entry times for the S3 public page and the Launch Pad card.
- Confirm the standalone physical-plant Buy it now decision. Keep the free drawing and optional S3 signup clear.
- Verify the person behind each existing Plant Drop account before mapping it to S3. Preserve original ticket IDs, timestamps, and ownership. Run a read-only migration comparison, then switch claims to the shared ledger at a drop boundary. Test from a Facebook link through a free entry, optional S3 signup, and the same ticket on a second device. Repeating the claim or changing accounts must not issue an extra ticket or expose someone else’s entry.

### 4. Close the Rewards loop

- Start with one daily point in a server-authoritative ledger. Verify that refreshing, signing in on another device, or retrying a slow request awards only one point for the same day. Verify that the badge leads to Rewards and the Welcome Tour shows the real award.
- Set the earning rules for helpful Community replies, eligible learning completions, and verified purchases. Use verified events and reverse refunded purchases.
- Decide redemption limits and available perks after the earning flow is reliable. Keep the Plant Drop drawing free and keep purchase-earned points out of drawing entries under the proposed design.

The first beta should prove the free member loop end to end, then one verified purchase. Shop catalog research and Plant Drop publication preparation can run alongside that work.
