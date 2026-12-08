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
- Keep the standalone Plant Drop page as the public Facebook destination. Entry is free and joining S3 is optional. Add a Launch Pad card with the featured plant’s gentle float, shared entry times, status, and a link to the dedicated page. Show upcoming, active, and fresh results states. Let members minimize it per drop. Recognize a visitor’s existing ticket after S3 signup only after verifying ownership. Prevent duplicate entries.
- Add Rewards at the top left of the global menu with a gold medal. Use Plant Points as the working name. Award one point on the first signed-in visit each day. Add awards for helpful replies, verified course or class completion, and verified purchases. Reverse purchase awards on refunds. Show balance, earning history, and available rewards.
- Add a tiny gold badge to the flower menu icon. Show points earned since the last Rewards visit or a dot for an outstanding action. Briefly shimmer for a new award or action and respect reduced motion. Show the first earned point and the menu location in the Welcome Tour.

## Release checks and deferred decisions

Test mobile signup through the Welcome Tour, Launch Pad and challenge links, Founder receipt access, membership states, Feed pagination, reduced motion, and duplicate prevention for tickets and awards. Use the Overskill managed source and preview workflow.

Confirm the first deliverable date, paid benefit availability, billing setup, the standalone Buy it now button, and future points-for-tickets rules before enabling those features.

## Preview implementation checkpoint

- The first S3 preview pass contains Membership, the Welcome Tour, Roadmap, Plant Weather, the two Feed filters, Collections, the Answers handoff and guide picker, and the ten-product Shop preview. The 7-Day Plant Check-In is still a draft, so the Welcome Tour offers Plant Academy until the course is published.
- Collection suggestions are stored privately in the user-scoped `collection_suggestion` entity. Review them in the Overskill data table. An in-app admin queue still needs a server-side staff read.
- Shop retail prices, product photos, and checkout links need supplier verification. The first three cards can show the existing illustrations.
- The Plant Drop card reads a published JSON feed when `VITE_PLANT_DROP_FEED_URL` and `VITE_PLANT_DROP_PUBLIC_URL` are configured. The standalone project has a preview URL but no published URL. Ticket carryover still needs verified account linking.
- The Rewards page and badge are staged. Keep `VITE_REWARDS_ENABLED` off until S3 has an authoritative rewards service. The client expects `GET /api/rewards`, `POST /api/rewards/check-in`, and `POST /api/rewards/seen`. The service needs an idempotent daily award and verified earning events.
- Use the S3 preview for rollout checks. Existing production membership and checkout remain on their published version until a separate publish.
