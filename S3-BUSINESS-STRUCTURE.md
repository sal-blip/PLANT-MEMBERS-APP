# S3 business structure and global website hierarchy

Working notes · December 18, 2026 · Sal and Jonny

**The public HousePlantClub page leads to the member app.** Visitors learn about the club on [www.houseplantclub.com](https://www.houseplantclub.com/) and follow its invitation to [app.houseplantclub.com](https://app.houseplantclub.com/) to join or sign in. FreePlantDrop has its own public entry point on Overskill. Joining the club is optional for entrants.

## Public sites and app domains

**December 21, 2026 · Planned display name changes.** Sal plans to rename both existing apps in Overskill. For future releases, match each project by its ID and production domain. Check scripts that match the old names exactly.

| Previous name | Planned name | Overskill ID | Production domain |
| --- | --- | --- | --- |
| S3 - HousePlantClub | HousePlant Club | `erBlBx` | `app.houseplantclub.com` |
| S3 - FreePlantDrop (S3 Plant Drop) | Free Plant Drop | `eRyBVr` | `app.freeplantdrop.com` |

| Site | Host | Purpose |
| --- | --- | --- |
| [www.jonnyponics.com](https://www.jonnyponics.com/) | ClickFunnels | Corporate home. Lead with business information, email and contact details. Give the club a brief introduction and a secondary link. |
| [www.houseplantclub.com](https://www.houseplantclub.com/) | ClickFunnels | Public membership page. Explain the benefits and direct visitors to the HousePlantClub app. |
| [www.houseplantanswers.com](https://www.houseplantanswers.com/) | ClickFunnels | Planned public funnel with selected previews linking to the canonical Answers pages. |
| [my.houseplantanswers.com/answers](https://my.houseplantanswers.com/answers) | Overskill | Public directory and full answers under `/answers/{slug}`. Shares the **S3 - HousePlantClub** project with the member app. |
| [app.houseplantclub.com](https://app.houseplantclub.com/) | Overskill | **S3 - HousePlantClub**. Member home for Launch Pad, Community, the Plant Care Library and member offers. |
| [app.freeplantdrop.com](https://app.freeplantdrop.com/) | Overskill | **S3 - FreePlantDrop**. Public starting point for the giveaway, featured plant, quiz, free entry and saved tickets. |

The [December 15 domain checks](HOUSE-PLANT-DOMAIN-CHECKS.md) confirm the public Answers directory and Club app. Verify the ClickFunnels pages, FreePlantDrop domain and earlier aliases separately.

## Visitor journeys

- **Corporate inquiry** — Visitors find Jonnyponics’ email and contact information on the corporate page. People interested in membership can follow the club link.
- **Plant care question** — Share the canonical link on `my.houseplantanswers.com/answers/{slug}`. Older Club links redirect there. The planned ClickFunnels preview page should link directly to the same article. The signup invitation follows the advice and opens the free Welcome Tour after signup.
- **Free drawing** — Facebook visitors go directly to the FreePlantDrop app, enter for free and return to My Collection for saved tickets. The [Q1 preview](Q1-RELEASE-PLAN.md) offers an optional link directly to the Club app at `/join?src=plant_drop`. The app checks its own session before opening Launch Pad. Verify shared sign-in before launch.
- **Returning member** — Launch Pad shows the featured plant and countdown. The drawing details page leads to the FreePlantDrop app, which holds the entry records.
- **Shopping** — The proposed affiliate pilot features one curated plant. Shoppers use a tracked member code at House Plant Shop, which handles checkout, shipping, returns and monthly sales reporting. Entry stays free and independent of purchases.

## Platform and publishing notes

- **House Plant Club memberships** use Overskill Native Payments for plan setup, checkout, renewals and billing management. Bronze is free.
- **Plant Care Library guides** stay on the existing Whop store. Buying an individual guide grants access to that guide only. See the [membership billing decision](membership/README.md#billing-decision).

- **Overskill** — Earlier notes refer to S3 - HousePlantClub as S3 Plant Academy and S3 - FreePlantDrop as S3 Plant Drop Ship. The member-facing name is **House Plant Club** throughout. Keep existing saved progress and URLs.
- **ClickFunnels** — Read access to funnels and domains was verified in the Houseplant & Indoor Plant Care workspace (`100161`). Keep the access token in environment secrets.
- **HousePlantClub** — ClickFunnels lists `www.houseplantclub.com` as connected and secured. Its Funnel Hub (`1016272`) is archived and contains a homepage review page. Keep the archived funnel intact. Use the active site homepage for the new design.
- **HousePlantAnswers** — Publish once in S3 Admin → Plant Answers. Open answer, Copy link and Copy Facebook reply use the publicly verified S3 record. Share the permanent public article slug after publication. Older published IDs still redirect. Updating an existing answer keeps its URL. The proposed ClickFunnels directory pulls up to 100 recently published answers on page load, with six editorial examples as fallback. Only previews appear in the directory. Full published records are already publicly readable from S3. Review privacy and permission for any text and photos before publishing.
- **Earlier FreePlantDrop domain** — ClickFunnels also lists `www.freeplantdrop.com`. Its future role is open. The current plan sends visitors directly to the Overskill app without requiring a separate landing page.

## Next decisions and checks

- [x] Corporate contacts are Info@Jonnyponics.com and Support@jonnyponics.com at 20 W Main Street, Suite 4, Beacon, NY 12508.
- [x] Approved the three HTML pages. Keep the archived Club funnel intact.
- [ ] Publish the three pages. Cloudflare denied ClickFunnels writes on December 14. The existing site and funnel entries are unchanged. The ClickFunnels teams API confirmed the workspace host is `plants.myclickfunnels.com`. The publisher now targets that host. The corrected .com secret was verified. Authenticated reads passed for all three domains. Cloudflare returned HTTP 403 for both full and small static page uploads on the workspace host. The owner approved full replacement of the three existing homepage designs. Keep page IDs 26172282 (Answers), 26172365 (Club) and 26172288 (Jonny Ponics) and their current routing. Cloudflare also denied a direct PUT and an SEO-only PATCH on Answers. Verified all three pages unchanged. Never clear a live page in advance. The Cloud browser requires ClickFunnels sign-in. Editor assets are in shared/ClickFunnels-Homepage-Editor.zip and shared/ClickFunnels-Homepage-Setup.html. Support draft prepared and unsent. First release House Plant Answers, verify the signed-out Rex Begonia share, then proceed to House Plant Club and Jonny Ponics. The earlier new-page publisher is superseded. See `shared/ClickFunnels-support.txt`.
- [x] The [Rex Begonia answer](https://my.houseplantanswers.com/answers/any-begonia-advice-keep-buying-this-type-of-begonia-and-i-really-would) opened signed out. The live directory now lists 41 published answers.
- [x] Production build `1004802` loads the shared membership offer on public articles. Publishing in Club works independently of ClickFunnels.
- [ ] Complete a real mobile signup and sign-in. Check referral attribution and the ClickFunnels directory separately.
- [ ] Verify the remaining website addresses, both `www.app` aliases, redirects and sign-in return links.
- [ ] Check that the public membership page takes new and returning users to the correct app screen. Decide how to credit signups to each referring site.
- [ ] Test one answer from publication through an edit and removal. Confirm only approved public content appears.
- [ ] Walk through both FreePlantDrop entry routes and confirm the same entrant sees the same tickets on return.
- [ ] Keep the affiliate pilot in staging until Andy confirms the terms and one tracked checkout appears in the referral report.

See the [S3 Update Plan](S3-UPDATE-PLAN.md) for product features, pilot terms and release checks.
