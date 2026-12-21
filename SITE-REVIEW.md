# House Plant Club and Free Plant Drop URL review

[December 21 server SEO results and publication checks](S3-SEO-Release.md) supersede the original repair status below.

December 20, 2026 UTC · Read-only production review · [Page inventory and proposed names](SITE-MAP.csv)

**Fix search visibility and visitor links first.** Give members short menu labels now. Keep working article URLs, account routes and payment returns stable. The production inventory below is the December 20 baseline. [December 21 preview results](SITE-PREVIEW.md) cover the new links and remaining server work.

[Open the Founders preview](https://preview-erblbx.overskill.app/founders) · [08 — Member navigation](#08--member-navigation)

## What visitors should see

| Destination | Preferred address | Decision |
| --- | --- | --- |
| House Plant Club | [www.houseplantclub.com](https://www.houseplantclub.com/) | Public brand and free signup invitation. Restore indexing after checking this is the intended homepage. |
| Join Free | [app.houseplantclub.com/join](https://app.houseplantclub.com/join) | Keep the signup handoff and its tracking parameters. Add a direct CTA from the Club website. |
| Membership and Founders | [Membership](https://app.houseplantclub.com/membership) · [Founders](https://app.houseplantclub.com/founders) | Use Membership for evergreen plan comparisons and Founders for campaigns. Keep the post-purchase account page separate. |
| Launch Pad and My Plan | [Launch Pad](https://app.houseplantclub.com/dashboard) · [My Plan](https://app.houseplantclub.com/members/membership) | Change labels first. Approved short entry links are `/launch` and `/my-plan`. |
| Plant Care Library | [Public guides](https://app.houseplantclub.com/plant-care-library) · [My Library](https://app.houseplantclub.com/members/courses?view=mine) | Consider `/guides` and `/guides/amaryllis-gift-kit` for public discovery. Keep saved items and purchases tied to the original IDs. |
| Free Plant Drop | [Today's drawing](https://app.freeplantdrop.com/) · [Winners](https://app.freeplantdrop.com/winners) | Use the same address each week. Keep [entry](https://app.freeplantdrop.com/#enter-section) and [quiz](https://app.freeplantdrop.com/#plant-match) as sections. |
| My Tickets | [app.freeplantdrop.com/dashboard](https://app.freeplantdrop.com/dashboard) | Replace “My Entries” and “My collection” with one label. Keep the collection wall inside. Add `/tickets` as a short link. |
| House Plant Answers | [Directory](https://my.houseplantanswers.com/answers) | One canonical public article per question. Use the www site for discovery and link directly to those articles. |

## Fix first

1. **Free Plant Drop metadata.** All three sitemap URLs use “S3 - FreePlantDrop” and describe a fictional streetwear hoodie release in the HTML, Open Graph and Twitter descriptions. Use **Free Plant Drop | Enter a Free Houseplant Giveaway** and “See the featured houseplant, check when entries open and enter the free drawing. No purchase required.” Give Winners its own title and a plant image. Remove `/buy` from XML. It already navigates to the quiz in JavaScript. Keep old links working.
2. **Club homepage.** The ClickFunnels homepage is in XML and sends `noindex`. Its main buttons scroll within the page. The HTML contains no direct link to the Club app. Add Join Free and Sign In. Set a self-canonical, turn indexing on for the approved public home, and give the page one clear main heading. Use **House Plant Club | Plant Care Help & Community**. Keep the app homepage focused on joining or signing in.
3. **One address for drawing visitors.** The Club's production code uses `dropline-remix-copy-hzdh.overskill.app` for links, images and the feed. Sharing uses `app.freeplantdrop.com`. The ClickFunnels site sends visitors to `www.freeplantdrop.com`. Point visitor links to the branded app after comparing ticket history with an existing account on both origins. Separate the feed base from navigation. Verify images, CORS, login and saved entries before changing the feed. Preserve the optional `/join?src=plant_drop` return path. Leave installed app start URLs and authentication callbacks alone.
4. **Crawler boundaries.** Login, private, admin, checkout, refund and callback routes should stay out of XML. Many return a generic 200 app shell without an initial noindex. Require server authorization independently, then serve noindex where appropriate. A crawler blocked by robots.txt cannot read a noindex on the same path. Both app hosts served 200 shells for a deliberately missing page. Return a genuine 404 for unmatched routes while preserving valid dynamic paths. Missing answer and guide checks already passed with 404 and noindex.

## Search and sharing

- **House Plant Club app** — The five main sitemap pages share a title and description. Use separate initial metadata for Home, Membership, Shop, Gear and Roadmap. Founders returned only an app shell with generic metadata. Its client title is set later. Serve the campaign headline, description and social image before JavaScript. Keep the account and refund URLs out of search. Review the public shop's “Buy once, keep forever” language alongside recurring products. The shop's initial HTML contained 16 outbound Whop links.
- **ClickFunnels** — The 13 Club sitemap responses lacked HTML canonical links. Review theme paths, the uncategorized blog and six collection pages for distinct useful content. Seven additional review copies have SEO enabled. Inspect traffic before excluding or consolidating them. Four old customer templates link to missing paths at `/home`, `/home-page`, `/store` and `/my-example-page`. Fix those source links, without sending unrelated missing pages to Home. The two ClickFunnels sitemaps had 70 image elements without alt attributes across their HTML responses. Give decorative images empty alt text and describe meaningful photos.
- **Answers** — The www root redirects temporarily to `/houseplant-answers-preview`, and both appear in XML. Serve the approved introduction directly at the root before redirecting the preview path back to it. Remove stale “in development” copy. Link six answer cards directly to the canonical articles. The my-host root serves Club metadata before JavaScript. Prefer a server redirect to `/answers` if hosting permits. Preserve every published article slug even when correcting its heading. For future articles use plant plus symptom, for example `/answers/snake-plant-yellow-edges`. Store it once and reject collisions.
- **Photos** — 18 article social images use the Answers host under `/api/`, which its crawler file blocks. Another 17 reference a legacy image host. Ten use the shared brand image. Test crawlers with a dedicated public image URL for approved photos. Keep private API paths restricted. Of 78 unique social images across the sitemap pages, 20 returned image content and 58 were blocked by this network. Blocked images are unverified.
- **Guides** — All 34 guide paths use Whop IDs. Separate the readable URL from the immutable product ID. Two Bromeliad Care Pro products have different IDs and very similar copy. Use the approved free listing for Club discovery. Keep the paid Whop record intact. The Product markup lacks offers, reviews and aggregate ratings. Only add accurate, visible data when available. Never infer a price or rating.

## 08 — Member navigation

**Approved for repair · Labels only** · Matches item 08 on the workbook’s Start tab.

| Where | Proposed wording | What opens |
| --- | --- | --- |
| Free Plant Drop | **My Tickets** replaces “My Entries” and “My collection” | [Tickets, past drawings and collection wall](https://app.freeplantdrop.com/dashboard) |
| House Plant Club, signed in | **My Plan** | [Current membership and upgrade options](https://app.houseplantclub.com/members/membership) |
| House Plant Club, public | **Membership** | [Compare all plans](https://app.houseplantclub.com/membership) |
| House Plant Club, member home | **Launch Pad** | [Member home](https://app.houseplantclub.com/dashboard) |

This decision covers the menu and button labels. Keep existing URLs, saved links and sign-in destinations working. See item 09 for approved short links.

## 09 — Short URLs

**Approved for repair** · Add all three short links. Keep existing bookmarks and shared links working. Test signed-in and signed-out visits, query parameters and payment returns before rollout.

| Short link | Existing destination |
| --- | --- |
| `app.houseplantclub.com/launch` | `/dashboard` |
| `app.houseplantclub.com/my-plan` | `/members/membership` |
| `app.freeplantdrop.com/tickets` | `/dashboard` |

## Repair decisions

These are the approved repair decisions. The preview changes have not been published to production.

- **Repair for January** — Free Plant Drop search and sharing metadata, current branded app links, private page indexing controls, and distinct titles, descriptions and share images for Club pages.
- **Founders redesign** — Work on the message first, then the joining path, then visuals. Lead with the free drawing opportunity and deals for Facebook visitors. Explain free Bronze signup, Plant Answers and the library. Highlight Gold and Diamond while keeping all tiers comparable. Keep entry free and independent of paid upgrades. Test each offer, checkout, upsell and return path.
- **Shop and guides** — Separate Club memberships from digital guides, clarify billing and keep checkout embedded where supported. Use readable public guide links for current and future products. Keep product IDs internally. Bromeliad Care Pro is approved as a free guide. Feature only the free product `prod_UKo1HVu8lTwtE` in the Club. Exclude the $9.97 listing `prod_sfs8nTU6hU27m` from discovery, recommendations and XML. Preserve both Whop records. Verify free access and old links before release.
- **Plant Answers** — Improve existing titles and snippets without breaking shared links. Generate short permanent slugs, canonical URLs, search and sharing metadata, approved public images or branded fallbacks, and sitemap entries for new answers.
- **Member navigation** — Approved under item 08. The three short links in item 09 are also approved for repair.
- **ClickFunnels** — Defer the homepage, review copies, old template links and other ClickFunnels-specific work for about two weeks. Confirm the editor requirements before preparing empty sections.

## Evidence and rollout

| Source | Result |
| --- | --- |
| [Club website](https://www.houseplantclub.com/sitemap.xml) | 13 sitemap entries, all HTTP 200. Homepage says noindex. |
| [Club app](https://app.houseplantclub.com/sitemap.xml) | 40 entries, including 34 guide previews. All 40 HTTP 200 with matching canonical and social URLs. |
| [Drop app](https://app.freeplantdrop.com/sitemap.xml) | 3 entries, all HTTP 200 with matching canonical and social URLs. |
| [Answers directory](https://my.houseplantanswers.com/sitemap.xml) | 46 entries, including 45 published articles. All 46 HTTP 200 with matching canonical and social URLs. 40 of 40 historic Facebook aliases reached the correct article in one 301 and kept the source tag. |
| [Answers website](https://www.houseplantanswers.com/sitemap.xml) | 2 entries, one HTTP 302 and one 200. |
| Drop marketing website | ClickFunnels reports www connected and secured. Network tunnel denied bare and www Free Plant Drop, its original Overskill host and app.houseplantanswers.com. Check DNS, certificate and redirects externally before changing them. |

Reviewed 104 XML entries, 81 Club and 15 Drop route definitions, and 64 ClickFunnels page records. The CSV contains 252 unique addresses or patterns after overlap. Checked 78 fixed app paths signed out. Dynamic routes represent page families. Private accounts and individual posts were excluded. The Club and Drop reported production deployments 1019630 and 1017709. Those supersede earlier build references. This review checked delivered HTML, release bundles, source, links and crawler directives. Google indexing, ranking, private account behavior and device checkout require separate validation.

1. Capture Search Console impressions, clicks and top landing pages before changes. Fix metadata, direct links and labels in preview. Test both signed-out and signed-in paths.
2. Approve the small set of URL moves. Create and verify each destination first. Redirect the old GET URL directly with 301 or 308. Preserve attribution, queries, anchors and saved views. Update internal links, structured data, social tags, canonicals and XML together. Keep original IDs for transactions. Use an app alias for member shortcuts.
3. Test all 104 source URLs, 40 historic Facebook links, private routes, active Founders offers, guide handoffs, installed apps and ticket recovery. Reject loops or unrelated redirects. Retain the old routing map for rollback.
4. Submit only canonical, indexable 200 pages in sitemaps. Inspect representative pages in Search Console and check social previews. Compare errors and clicks after 7 and 28 days. Maintain permanent redirects for at least a year and retain shared links indefinitely.

Google guidance · [Moving URLs](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) · [Canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [Noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing) · [Sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
