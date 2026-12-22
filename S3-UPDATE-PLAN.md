# S3 Update Plan

## December 22, 2026 · Plant Points

[Checkout handoff and tests](rewards/README.md) · Club preview 1030697 shows 10 points per check-in plus 30 on day seven. A full week earns the proposed cost of one bonus ticket. Purchase points remain separate. Live credits and redemptions are deferred.

## December 22, 2026 · Free Plant Drop performance

[Loading review and screenshots](FREE-PLANT-DROP-LOADING.md) · Preview only. Check the giveaway photo, preregistration and My Tickets on an installed phone before publishing.

## December 22, 2026 · Launch Pad performance

[Preview checks and screenshots](LOADING-REVIEW.md) · HousePlant Club preview 1028819 reserves card space, softens loading and reduces duplicate reads. Pending an installed-phone check and publication. [Earlier Jonny pass recap](JONNY-PASS.md).

## December 21, 2026 · Membership recovery

[Receipt and email verification](membership/MEMBERSHIP-RECOVERY.md) is live. See the [production checks for both apps](RELEASE-CHECK.md). The active Silver buyer still needs to verify the correct login. Confirm the native grant and CRM status without a repeat charge.

## December 21, 2026 · Connected launch

[Start with the pilot checklist](CONNECTED-LAUNCH.md). Resolve the existing Silver account and CRM evidence before promoting paid access. Free registration, drawing entry and marketing consent are separate actions.

## December 21, 2026 · Club visitor experience

[Public page preview and checks](CLUB-PUBLIC-PREVIEW.md) · Prioritize free Bronze for guests, then Silver and Gold. Platinum and Diamond remain purchasable with additional benefits tentatively scheduled for Q3–Q4 2027. This supersedes the earlier Gold and Diamond promotional emphasis.

## December 21, 2026 · Search and sharing previews

See the [original SEO builds](S3-SEO-Release.md) and [live results](RELEASE-CHECK.md). The Club preview includes 41 Club URLs and 47 Answers URLs across two maps. Free Plant Drop has two public URLs. The 40 old Facebook links, 33 old guide product links and the original article addresses remain usable. Check the older photo host, the live sharing defaults, and the platform’s handling of public and private pages at release. ClickFunnels stays deferred.

## December 21, 2026 · Site review implementation

[Open the Founders preview](https://preview-erblbx.overskill.app/founders) · [Preview results and remaining release checks](SITE-PREVIEW.md)

The Club and Free Plant Drop previews include the first round of URL, navigation, discovery and offer repairs. Keep the managed server work, external image tests and real-account checks open. Previous publish instructions below are historical. Production was unchanged during this pass.

## December 19, 2026 · Installed Club checkout and updates

**Verified preview `1017805`** · Production `1017692` still needs the editor Publish step. The deploy API rejected the verified preview with a missing bundle error.

- The new sales layout reached production in build `1017692`. A member using the original Overskill installation could see updated tier cards and still get “Payment for this plan is unavailable.” The checkout host check excluded that installation.
- The fix adds the exact HTTPS address `plantcare-members-community.overskill.app` alongside `app.houseplantclub.com`. Login, embedded payment and the status check stay on the same origin. No token transfer, billing change, new plans or domain migration.
- An installed app running the new code prompts on a detected service worker replacement, including shortly after startup. The browser tab refresh guard remains. First install stays quiet. A closed app can open directly on a new build. A previous build still controls its own first update.
- All four original-host checkout sessions returned the expected native plan, price and same-origin return URL without submitting payment. Browser simulations covered both addresses, mobile payment return, desktop, plan activation, invalid prices, existing pass and subscription, unavailable checks, rejected foreign returns, unrelated hosts and update behavior. No real purchase or physical phone test.
- For a release check, confirm the published service worker and page reference the tested bundle on both addresses. On an existing installation open Membership as Bronze and review Silver. Stop before payment. Confirm an existing subscriber sees billing controls. Tax verification and real fulfillment testing remain open.

## December 18, 2026 · Club memberships live, Q1 navigation in preview

[Rollout and plan connections](Q1-RELEASE-PLAN.md) · [Club member view](https://preview-erblbx.overskill.app/dashboard?view=early) · [Free Plant Drop](https://preview-erybvr.overskill.app/)

See the [Q1 rollout notes](Q1-RELEASE-PLAN.md) for the latest preview builds and test limits. The shared payment catalog now contains all four paid Founders offers. The Q1 scope below takes precedence over the full Club backlog for the initial launch.

- [Try the sample drawing](https://preview-erybvr.overskill.app/?entryTest=1). Each activity can earn its own free ticket. The current test offers five. A Club visit is a proposed additional way to earn once the two apps can verify the same visitor. Launch Pad points and drawing tickets are separate.

- Free Plant Drop leads into the limited Club Launch Pad. Keep saved tickets in Plant Drop. The welcome tour, Plant Answers, Rewards, Library, Shop Discounts, settings and Founders comparison are in preview. The full experience stays available to authorized staff.
- Before release, prove the same account works in both apps. Enforce access in managed server endpoints and table policies, test revoked sessions and direct links, and provision the tester role only after approval. Preview routing alone cannot protect the data.
- [Membership preparation](membership/README.md) records benefits, locked Founders annual rates, plan verification and the member ID design. All Club plans have equal Plant Drop access. The Club website and preview accept real payments for all four Founders offers. Standard pricing stays closed.
- Keep Founder eligibility, staff roles and plan IDs separate. Reconcile the roster before any grants. No payment was submitted. Real awards, live entries and emails were untouched. Remember ClickFunnels onboarding for both signup sources.

### Sales experience

[Sales experience and rollout plan](S3-MARKETING-PLAN.md) · Club preview `1017060` contains the Membership comparison, checkout review and account-aware Launch Pad changes. The editor published these changes in production `1017692`. Billing is real in preview. Confirm tax settings and delivery before broader promotion.

### Membership reviews and checkout

**Decision** — Use Overskill Native Payments for all paid Club memberships, including Diamond lifetime. Keep standalone Plant Care Library purchases on the existing Whop store. [Billing setup](membership/README.md#billing-decision)

[Club membership preview](https://preview-erblbx.overskill.app/members/membership) · [Billing handoff](membership/README.md#founders-checkout--december-18-2026)

Overskill verified preview `1016975`. Overskill deployed [Membership](https://app.houseplantclub.com/members/membership) in production build `1016982` after the API reported a missing dist bundle. The editor release supersedes that error. All four production checkout sessions returned the expected plan, USD amount and Club return URL. No payment was submitted. The Q1 menu stays limited to preview. Free Plant Drop was untouched.

A verified free account shows **Bronze · Free member** and **Upgrade to Silver · $7/year**. The page checks the signed-in account automatically, refreshes on focus and checks again before checkout. Each paid card keeps an action visible. Verified free members can proceed to checkout. Current members see billing or a link to request a change. Account IDs are compared as strings. Failed membership checks offer a retry. Existing pass holders, active subscribers and members awaiting verification are protected against another purchase.

Mobile and desktop simulations covered payment return, membership status and retry. No tiers or roles were assigned manually. The live provider check stopped before payment.

### Whop payment review

**One successful charge across 148 records.** The connected Whop account returned 148 one-time hosted checkout records created from December 4, 2026 at 21:00 UTC through December 18, 2026 at 21:00 UTC. None matched the four new Club membership products. The activity predates the membership rollout.

| Outcome | Plant Mail Trial | Digital guides | Total |
| --- | ---: | ---: | ---: |
| Blocked by Whop for high fraud risk | 106 | 0 | 106 |
| Failed | 23 | 0 | 23 |
| Incomplete | 13 | 0 | 13 |
| Successful, $0 | 0 | 5 | 5 |
| Successful, positive charge | 1 | 0 | 1 |
| **All records** | **143** | **5** | **148** |

The December 6 Plant Mail Trial charge was **$5.27** including $0.30 tax. Whop reported $4.25 after fees and no refund or dispute at review time. Payout settlement was not verified.

The pattern is consistent with automated card testing. Whop scored 105 of the 106 blocked attempts at 92 and one at 100. The 143 trial records used 143 distinct email addresses and 143 IP addresses, with only six user-agent strings. These signals cannot establish who made an attempt or whether the successful charge was fraudulent.

Whop recorded its own hosted checkout and no referral metadata. No trial email matched the nine distinct addresses available in Club profiles. The Club’s funnel order table was empty. Plant Mail Trial appeared in the older catalog but was absent from both current Club feeds at review time. The original traffic source remains unknown.

### Next session

- [ ] Check whether Plant Mail Trial is still promoted. Consider pausing the offer if unused. Review fraud controls with Whop and monitor the December 6 charge for a refund or dispute. No settings changed and no support message was sent.
- [ ] Resolve the tax verification flags on all four products. Verify the first real payment, receipt, correct account access and benefit delivery. Test cancellation, refunds and simultaneous purchase attempts across devices.
- [ ] Confirm Diamond coverage, verify the editor with a real signed-in account and define paid-to-paid changes. Support currently handles plan switches.
- [ ] Resume shared sign-in and server-side access checks before enabling the broader Q1 rollout. The Club-visit ticket and ClickFunnels welcome emails remain deferred.

## December 15, 2026 · End of day

**Live.** Overskill recorded production deployment `1004802` at 20:45 UTC after verified preview `1004787`. All 41 [public answers](https://my.houseplantanswers.com/answers) include the Club invitation script once. All 40 older Club article links we checked redirected to the correct answer with the Facebook referral intact. [Verification details](HOUSE-PLANT-DOMAIN-CHECKS.md) · [Website roles](S3-BUSINESS-STRUCTURE.md)

**Visitor flow.** Read the full answer → see the free House Plant Club invitation → explore an optional guide or Library shelf → browse related questions. Joining takes guests to registration and the Welcome Tour. Returning signed-in members go to Launch Pad. The shared template applies to future publications. Keep the fallback HTML intact. Routine offer design changes can use `public/answer-offer.js` while the template keeps loading it.

### Next session

1. On a real phone, follow a Facebook link through free signup, confirm the recorded signup source, finish the tour and return as an existing member. Check the guide-specific sign-in path separately.
2. Verify account settings on two real devices and two accounts. Test independent shortcut edits, reloads and account switching. Then check the Community reply and follow-up flow with both accounts.
3. With isolated test data, publish, edit, withdraw and restore an answer. Check its URL, photo, guide fallback, related links and sitemap. Review the eight guide selections and missing photos. [Publishing checklist](HOUSE-PLANT-ANSWERS-DOMAIN-PLAN.md#automatic-publishing-and-release-checks)
4. Keep the 7-Day Check-In in testing and the affiliate pilot in staging. Keep Plantigotchi migration, public guide prices and private in-app guide storage deferred. Resume Whop ownership testing with the existing Amaryllis purchase before expanding embedded checkout.

## Account preferences · House Plant Club

The December 15 production build includes account preferences. The Q1 preview adds its own tour completion state. Real cross-device behavior still needs verification.

- Save signed-in preferences automatically in the member’s private database record. Keep this behavior consistent across the app with no sync switch. Every admin has five personal shortcut slots. Save and confirm the one slot edited, refresh other tabs, and reload on return to the app.
- Use the same account record for theme, Plant Weather location and Indoor/Patio choice, Welcome Tour completion, Plant Drop minimization for the current drawing, dismissed notices, activity counts, viewed Sprouts, learning activity, and the latest plant report reference. Resume the Gnat Care Plan from its existing protocol record.
- Import member-specific settings when the original browser next opens the feature while signed in. A different domain cannot read that browser’s old data. Shared browser settings without an owner, such as theme and grow space, start from defaults until the member chooses again.
- Keep device permissions, installation prompts, sign-in sessions and the 7-Day rehearsal device-specific. Defer Plantigotchi. An empty private table exists, with no game connection or imported saves.
- Browser tests used simulated accounts and storage. For the live check, save different pins on two accounts, reopen each on a second device, and confirm both isolation and recovery with real Overskill authentication. Check weather, theme, and tour completion on both devices. The preview and live app share the database.

## Membership, Welcome Tour, and Roadmap

- Add **Membership** to the main menu. Link to it from the public homepage, Roadmap, and Founders Preview. Show the signed-in member’s verified plan, existing pass, and billing management where supported. Compare all five tiers and distinguish available benefits from planned benefits.
- Bronze is free. Silver, Gold and Platinum Founders pay $7, $27 and $47 respectively once every year. They keep those annual rates indefinitely. After launch, only new members choose standard monthly or annual plans at $7/$70, $27/$270 and $47/$470 respectively. Diamond costs $297 once for Founders and $1,497 once for later buyers. Only Founders offers are available. Show cost and effective date before changes. Apply upgrades after confirmed payment and downgrades at the end of the paid term.
- Replace the first-visit photo check with a Welcome Tour after sign-in. Introduce Community, learning tools and Launch Pad, then point to the first challenge when available. Include daily Rewards when the feature is active. The tour uses zero Overskill AI calls.
- Use Roadmap for member progress and quarterly milestones. Move the pricing comparison to Membership. Add a countdown when the next deliverable and its date are confirmed.
- Keep Plant Weather first. Show current conditions, temperature, and the Indoor/Patio selector and care tip on the main card. Put the detailed humidity, wind, and air quality graphics in More, with overnight low, rain window, and gust forecast.

## Community and learning

- Put slim My Posts and Saved Posts filters side by side below Sprouts and above the Feed settings. Use a mint profile icon and a gold bookmark. Filter across accessible posts, including older posts. Return to the full Feed from the same controls. Move Saved Posts out of More and retain a working path from old bookmarks links.
- Carry the plant or symptom into the composer when a member asks from a zero-result Answers search or from a published answer. Suggest a Whop guide to editors by plant and symptom. Editors can keep, replace, or clear it. Members can preview it in S3, buy through Whop, or open it if owned. Show “No related guide yet” and “Browse Plant Care Library” when unmatched.
- Rename Topic Guides to Collections. Show “Curated Community posts, grouped by topic” inside the page. Let members suggest a topic with an optional Feed thread. Admins review suggestions in private and curate the Collections. Keep Messages and Guidelines in More. Catch Up / Field Notes placement remains open.
- Keep the Fungus Gnat Care Plan and Whop Plant Care Library. Work toward three S3-exclusive care experiences. Verify which experiences are available before listing all three as an included benefit.

## Shop, Plant Drop, and Rewards

- Start with one manually curated sample, Golden Pothos, in Shop Discounts and Launch Pad. Keep the remaining physical plant candidates for later. Only House Plant Shop will accept retail orders.
- Keep the free drawing separate. The December 12 handoff supersedes the earlier voucher and ten-product demo proposals. See the pilot below.
- Use [S3 – FreePlantDrop](https://app.freeplantdrop.com/) as the intended public site for the existing `dropline-remix-copy-hzdh` project. Verify the custom domain before changing referral links. Facebook visitors can open it directly. The animated Launch Pad card opens the drawing details in S3, then **Visit Plant Drop** opens the standalone homepage. Entry is free and joining House Plant Club is optional.
- Add Rewards at the top left of the global menu with a gold medal. Use Plant Points as the working name. Award one point on the first signed-in visit each day. Add awards for helpful replies, verified course or class completion, and verified purchases. Reverse purchase awards on refunds. Show balance, earning history, and available rewards.
- Add a tiny gold badge to the flower menu icon. Show points earned since the last Rewards visit or a dot for an outstanding action. Briefly shimmer for a new award or action and respect reduced motion. Show the first earned point and the menu location in the Welcome Tour.

## Release checks and deferred decisions

Test mobile signup through the Welcome Tour, Launch Pad and challenge links, Founder receipt access, membership states, Feed pagination, reduced motion, and duplicate prevention for tickets and awards. Use the Overskill managed source and preview workflow.

Confirm the first deliverable date, paid benefit availability, billing setup, the tracked retail code, and future points-for-tickets rules before enabling those features.

## Earlier preview checkpoint · December 8, 2026

- The first S3 preview pass contains Membership, the Welcome Tour, Roadmap, Plant Weather, the two Feed filters, Collections, the Answers handoff and guide picker, and the original ten-product Shop preview. The December 12 pilot reduced shopping to one hand-picked product. The 7-Day Plant Check-In is still a draft, so the Welcome Tour offers Plant Academy until the course is published.
- Collection suggestions are stored privately in the user-scoped `collection_suggestion` entity. Review them in the Overskill data table. An in-app admin queue still needs a server-side staff read.
- Shop retail prices, product photos, and checkout links need supplier verification. Use the existing Golden Pothos illustration for the preview.
- In S3 preview, the Launch Pad card and public `/plant-drop` overview read the remix’s public plant-drop records. They refresh every minute and when a member returns to the tab. A recorded opening time drives the next-drop countdown. The overview shows the prize, description, photo, and Eastern entry times. My Entries opens My Collection in the remix. The floating card uses a transparent prize image if the record has one.
- The Rewards page and badge are staged. Keep `VITE_REWARDS_ENABLED` off until S3 has an authoritative rewards service. The client expects `GET /api/rewards`, `POST /api/rewards/check-in`, and `POST /api/rewards/seen`. The service needs an idempotent daily award and verified earning events.
- Use the S3 preview for rollout checks. On December 8, Overskill reported a subsequent production deployment (`954623`). The Cloud network blocked direct access to the live domain, so live behavior still needs a phone smoke test.

## Next delivery sequence

### House Plant Answers publishing

- The initial preview broke 23 of 40 addresses. The corrective pass restored all 40. Use the [latest checks](HOUSE-PLANT-DOMAIN-CHECKS.md) for current counts.
- Admins can preview Google and Facebook snippets privately above Publish. Keep global indexing rules. The per-answer Google toggle remains deferred.
- Exclude hidden Whop products and their images. Review the existing Ficus answer paired with a Philodendron guide. Where no suitable public product exists, show the general Plant Care Library preview.

### Guide handoff and delivery

- Preserve the selected guide when a visitor signs in or joins from its preview. If sign-in is cancelled, return to the public guide. Include an explicit guide ID in the managed header link in the next template update so it also works with referrer information disabled.
- My Library should show saved previews and verified purchases. A saved guide that becomes a purchase gets one Owned entry. A bookmark alone grants no paid access. Check the existing Amaryllis purchase against the signed-in account before calling the payment flow complete. The team will run real-world tests.
- **Deferred** — store guide files privately in House Plant Club with a database record for each asset and enforce access before opening the in-app reader. For now, verified owners use the existing Whop link.
- **Publishing rule** — keep the original Facebook link when editing a published answer. On withdrawal, hide the article from public links, related answers, directory and sitemap. Show a generic 404 with “This answer is no longer available” and a Browse Answers button. Keep the record available privately. The Delete draft action is reserved for drafts that have never been published.
- **Related answers** — retain up to three public matches below the Club invitation. Rank shared plant and symptom first, omit the section when nothing matches and remove withdrawn links.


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
- Test that Founders renew at the original annual price after the launch closes. Define what happens to the locked rate on a requested tier change or rejoining after cancellation. Keep standard enrollment paused until checkout, access, an upgrade and an end-of-term downgrade have been verified. Preserve legacy passes and receipts.
- Validate the single manual product before considering expansion. Obtain the exact supplier variant, approved photo, regular retail price, retail product URL, and proof of how the member discount applies. Check the full handoff as a member.

#### Earlier hosted Whop checkout test

- Pilot one published answer, **How to transition outdoor plants indoors for winter**, and the **Tropical Plant Care Kit**. The Whop API confirmed a $17 one-time checkout at the time of testing. The association is available through the [explicit preview link](https://preview-erblbx.overskill.app/members/community/answers/c87ef391-46f9-4c0b-8f60-5e6b69bf9a27?test-guide=1).
- Preview in S3, open Whop checkout, then return to the library tab. S3 checks Whop on return and offers **Check my purchase**. Only the authenticated access ledger determines ownership. Verified purchases appear in **My Library**, where members can open the content on Whop.
- Mobile automation covered cancellation, failed reconciliation, return, reload, and refund using simulated checkout and access responses. The Whop API verified the Tropical Plant Care Kit plan. An earlier production diagnostic reported a missing `WHOP_ACCOUNT_ID`. The current signed-in production access sync still needs verification.
- Whop can also bill paid subscriptions if the team selects it for new memberships. Confirm each plan and its S3 entitlements before enrollment. Supplier checkout remains the plan for physical Shop items.

#### Revised guide purchase flow

**Target behavior.** The embedded checkout pilot remains limited to one guide. The membership offer release did not enable automatic embedded checkout across the catalog. Keep price discovery in checkout for now. Of 34 products, 23 had verified positive prices in Whop, but the public feed returned blank price fields. Do not substitute guessed prices.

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

#### December 12 staging handoff

[Team handoff](https://docs.google.com/document/d/1kLe_5-mPvbGXtXWicmALbCVAO-fNaPgVi_gaipBlNso/edit?usp=drivesdk) · Scope based on Sal’s pasted summary and Andy’s prior reply. Keep production unchanged until Andy confirms terms and one tracked retail checkout passes.

- **Free giveaway.** Facebook → [Plant Drop preview](https://preview-erybvr.overskill.app/) → sign in to Plant Drop and enter with a phone number → My Collection. House Plant Club signup is optional. For Club members, Launch Pad → [drawing details](https://preview-erblbx.overskill.app/plant-drop) → Plant Drop. The preview environments link to each other. The remix remains the ticket authority. Jonny’s earlier Daily Plant Drop app has separate records.
- **Entry rules updated December 18.** The original shared fourth slot remains in the live system. In the test drawing, members get one initial ticket, two timed returns six hours apart, one for completing the quiz and one for sharing. All share channels count together. The number follows the available activities. No voucher or purchase is required. Verify sign-in, cross-device results and simultaneous claims before replacing the live rules.
- **Proposed trial.** Four weekly drawings over 30 days. S3 runs the drawings. Confirm House Plant Shop’s prize supply and shipping commitment, participating plants, dates and winner handoff with Andy. In [Plant Drop admin](https://preview-erybvr.overskill.app/admin) expand Weekly pilot to check a possible starting date. This calculator never creates drawings. Check existing daily jobs, reminders and winner reveal settings before scheduling. No trial was activated.
- **Artwork.** Use a transparent PNG photo for the weekly floating plant. If Overskill supplies a separate cutout_image_url column, the admin editor offers a second URL. A regular photo can appear in details while the card uses its fallback illustration.
- **Shopping.** [Shop Discounts](https://preview-erblbx.overskill.app/members/shop-discounts) features one manual sample, Golden Pothos. The quiz adds two recommendations for learning. Keep a separate free entry form. The retailer handles payment, shipping, returns and monthly reporting. No S3 cart, wholesale order submission, payment setup or voucher.
- **Commercial terms.** Jonny proposed 15% off for members and 25% commission to S3. Both are unconfirmed. The $200 tracked-sales benchmark is for trial review. Andy described code-based credit, free shipping and exclusion of refunds and replacements. Confirm commission base, payout timing and method, qualifying items and stock, and any pilot-specific conditions in writing.
- **Before release.** Verify one exact retail variant, approved price, image, active dates, inventory, product URL and member code. Validate the discount at House Plant Shop and match one authorized transaction to the S3 referral report. Keep the offer unset until ready for a supervised test. No checkout or payment has been initiated by this work.
- **Technical verification.** Confirm the public schedule from the Club origin, opening and closing times in Eastern time, and the saved drawing ID on the server. The preview rechecks selection before claiming and checks the returned profile. Server enforcement and real cross-device consistency still need a test.

#### Plant Drop quiz preview

- **Find the quiz in the test drawing.** “Which plant is for me?” asks about light, care routine, available space and pets. [Try it after signing in](https://preview-erybvr.overskill.app/?entryTest=1#plant-match). The regular public quiz can also recommend plants without an entry.
- **Show three sample plants.** Results feature a sample Plant of the Day and two distinct recommendations with reasons. Only the hand-picked featured product can receive an approved retail link in this pilot. The free prize uses the existing winner flow.
- **Keep the quiz separate from sharing.** Complete the quiz after entering to request the quiz ticket. Pick a sharing option and claim the sharing ticket separately. Repeating either activity cannot earn a second ticket for it. The sample quiz keeps answers in memory. Check My Collection for server-confirmed test tickets.
- **Verify the pilot before publishing.** Simulated mobile and desktop checks covered both ways to claim, retries, and sign-in. Verify the claim against a real preview drawing and reflect the quiz bonus in the published drawing rules. After retail links are active, compare tracked sales with Andy’s report.

### 4. Close the Rewards loop

- Start with one daily point in a server-authoritative ledger. Verify that refreshing, signing in on another device, or retrying a slow request awards only one point for the same day. Verify that the badge leads to Rewards and the Welcome Tour shows the real award.
- Set the earning rules for helpful Community replies, eligible learning completions, and verified purchases. Use verified events and reverse refunded purchases.
- Decide redemption limits and available perks after the earning flow is reliable. Keep the Plant Drop drawing free and keep purchase-earned points out of drawing entries under the proposed design.

The first beta should prove the free member loop end to end, then one verified purchase. Shop catalog research and Plant Drop publication preparation can run alongside that work.
