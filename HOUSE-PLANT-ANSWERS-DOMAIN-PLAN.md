# One public URL per page across two domains

The goal is to give Google one consistent preferred URL for each eligible public page in the existing Overskill app. The same content and redirects apply to people and crawlers. See the [live domain checks](HOUSE-PLANT-DOMAIN-CHECKS.md) for the published baseline.

## Free membership offer on public articles

[Browse the regular preview directory](https://preview-erblbx.overskill.app/answers) or try the [Thanksgiving cactus](https://preview-erblbx.overskill.app/answers/encouraging-thanksgiving-cactus-to-bloom) and [Rex begonia](https://preview-erblbx.overskill.app/answers/any-begonia-advice-keep-buying-this-type-of-begonia-and-i-really-would) examples. Verified preview build `1004787` was followed by production deployment `1004802`. The [live cactus answer](https://my.houseplantanswers.com/answers/encouraging-thanksgiving-cactus-to-bloom) now loads the same offer.

- Keep the question, full free answer and care steps first. Show the Club invitation with a sample Launch Pad screen, then the optional guide or Library preview, up to three related articles and a second free signup invitation. The mobile signup button appears after the main offer while the final button is offscreen.
- Send guests from article signup buttons to Club registration and the Welcome Tour. Members with an active Club session go to Launch Pad. Guide signup links retain their existing destination. Article and button source codes use the existing signup attribution field.
- The preview assets worked with all 41 published articles, including the original 40 URLs. Eight have an attached guide and 33 show the Library shelf. Signed-in and guest routing were tested with simulated sessions. Confirm real signup and attribution before launch. Review unrelated guide attachments separately, including the Ficus question that still points to a Philodendron guide.
- The approved preview build added `<script defer src="/answer-offer.js"></script>` once to the successful response of the shared public article handler. All 41 regular URLs loaded the script once and retained their content, canonical and Open Graph URLs. All 40 original Facebook redirects preserved the target and source. The directory and sitemap were unchanged.
- Mobile and desktop checks covered guest signup routing, the sticky button, a related article, and the original join link with JavaScript disabled. Confirm a real signup, attribution and a newly published article in follow-up testing. No member or article records were created for this test.

## Automatic publishing and release checks

**Earlier preview checkpoint.** One corrective Overskill AI build restored all 40 original articles, including 23 that had returned 404 in preview. The 40 legacy ID links preserve the Facebook source and redirect to the right article. All 34 guide details tested have correct Club URLs and carry their guide IDs into sign-in. The editor includes the private previews and reversible withdrawal controls.

**Outstanding checks.** Public price display is deferred. The guide feed returned blank prices despite 23 verified positive one-time Whop prices. Leave prices off the cards and use the current merchant price in checkout. Both the public storefront and feed showed the same 34 guides on the final check, after an earlier response listed 48. Recheck after the next catalog refresh, confirm the legacy images load, and test registration and ownership on a device. Independent social metadata, per-answer Google controls and in-app reading remain deferred.

**Routine publishing goal.** An admin publishes once in House Plant Club. The public article, directory, sharing metadata and sitemap update from that record. Preserve the URL through title changes. Automation should require no manual copying, site rebuild or AI credits per publication. Verify this with a new test publication.

1. Review the nine missing photos and eight existing guide selections. Use a branded fallback when a photo is unavailable. Verify the 17 legacy image links independently.
2. In a test environment, publish an answer with a visible Whop guide. Open its public link signed out. Check the photo, full answer, exact guide preview and Club signup link. Confirm one canonical and one eligible sitemap entry on the Answers domain.
3. Change the title, replace the guide, then clear it. Verify the original URL still works. A missing, hidden or unavailable guide should show a general library preview with only visible products. Exclude hidden product names, covers, prices and links.
4. Withdraw the test article. Check the article and its aliases, directory, related answers and sitemap for removal. Confirm no draft appears.
5. For future routing changes, repeat the full migration test of five legacy URL forms per original article. The December 15 release check covered all 41 current articles and one legacy form for each of the original 40.

## Which domain owns each page?

| Page | Preferred public URL |
| --- | --- |
| House Plant Answers directory | `https://my.houseplantanswers.com/answers` (the root opens this directory in the browser) |
| Published plant answer | `https://my.houseplantanswers.com/answers/{slug}` |
| Existing public Answers topic and educational pages eligible for search | Their unique paths on `my.houseplantanswers.com` |
| Public Plant Care Library storefront and published guide previews | One canonical URL per page on `app.houseplantclub.com` |
| Club homepage, public membership information and other indexable Club pages | Their existing paths on `app.houseplantclub.com` |
| Account, member-only, admin and draft content | Neither domain should index these. Retain existing access controls. |
| Internal search results and filter combinations | Keep out of sitemaps and mark non-indexable unless a distinct topic page has been intentionally published. |

## Directory and homepage

Overskill reserves the root page for the shared app. The Answers hostname currently takes a browser to `https://my.houseplantanswers.com/answers`. Use that address for the directory and in the sitemap. The Club homepage remains at `https://app.houseplantclub.com/`. Direct article links must resolve to the article without a sign-in. Preserve search and referral parameters where applicable.

## Confirmed migration of existing answers

- At rollout, automatically assign every existing published Plant Answer its canonical URL on `https://my.houseplantanswers.com/answers/{slug}`. Keep existing readable slugs and publication settings. Admins do not need to republish answers.
- Permanently redirect each old public answer URL, including older ID links, to the same article in one hop. Preserve referral parameters on arrival and keep them out of the canonical URL.
- Remove migrated answer URLs from the Club sitemap and list only eligible canonical URLs in the Answers sitemap. Keep any Google exclusions in effect.
- Before rollout, check every known old link against the published answer it belongs to. Verify that each redirect reaches the correct article without sign-in and that draft and private content stays protected.

## Confirmed indexing policy

- Published Plant Answers are eligible for Google indexing by default. Include their canonical URLs in the Answers sitemap. Google decides whether and when to index them.
- **Deferred** — a per-answer Exclude from Google switch. Keep the current domain-wide rules. Private drafts and withdrawn answers must remain outside search, the directory, related links and the sitemap.
- On withdrawal, keep the article ID and URL available to the editor. The visitor should see a generic unavailable page and a link to browse answers. On republication, restore the original address. Search engines and social media may retain older snippets until they recrawl.

## Confirmed public sharing

- For every published Plant Answer, the admin **Copy Link** button copies the canonical URL `https://my.houseplantanswers.com/answers/{slug}` regardless of which domain the admin is using. Use the same URL for public sharing. Leave out tracking parameters and admin or preview details.
- This applies to new and migrated answers. Keep drafts and private records out of public sharing.
- Verify that the copied link opens the full answer without sign-in and matches the canonical URL in the page HTML.

## Search and sharing previews

- In Admin → Plant Answers, show private Google Search and Facebook estimates just above the publishing actions. No draft content goes to either platform. The actual search snippet and social image crop are up to those platforms.
- Edit the public headline directly. If empty, derive it from the question. Use the short Facebook reply, with the detailed answer as a fallback, to estimate the snippet. Independent search-only title and description overrides are outside this release.
- Preview the first selected photo locally. If missing, show the branded fallback and a warning. Flag headlines likely to be clipped and long descriptions. Show a proposed URL until publication checks for duplicates. Keep the previously published URL when editing.
- Verify the published HTML contains one canonical address, matching social tags and a publicly available image. Resharing edited content may require a social preview refresh.

## Public answer layout

1. **Full Plant Answer** — Keep the complete published answer readable without sign-in or purchase.
2. **Join House Plant Club Free** — Show the membership benefits and a sample Launch Pad view. Route the invitation to Club signup. Keep the guide-specific sign-in path separate.
3. **Optional reading** — Show the selected visible product’s public cover, title and description with a link to the exact preview. Otherwise show a general shelf and **Browse Plant Care Library**. Keep the Library link when the catalog is unavailable. Leave prices to checkout. Verified owners should get **View in My Library** after the ownership check.

4. **Related Plant Answers** — After optional reading, automatically show up to three relevant published answers. Use each question as descriptive link text and link directly to its canonical URL on `my.houseplantanswers.com` in the initial HTML.
   - Match existing plant species, symptoms and care topics without AI calls. Rank matches that share both the plant and symptom first.
   - Exclude the current answer, duplicates, drafts, withdrawn answers and private content. If fewer than three relevant answers exist, show only those available. Hide the section when there are no matches.
   - Verify the links work without sign-in and update when a related answer is unpublished. Test zero, one, two and three or more matches.

5. **Closing invitation** — Repeat the free signup action. On mobile, show a sticky button between invitations when neither inline button is visible.

The existing editor saves one product ID, name and checkout URL per answer. Reuse the published selection. A suggestion alone never attaches a product. Keep paid content protected.

Verify that attaching, replacing or clearing the product updates the preview after publication. Test both preview destinations as a guest and a member, including unavailable items and verified ownership. Neither preview button should open Whop checkout directly.

## Public guide indexing

- Make the public Plant Care Library storefront and each published guide preview eligible for Google indexing. Give each a stable URL on `app.houseplantclub.com` that opens directly without sign-in, a unique title and description, and a self-referencing canonical in the initial HTML.
- Link directly to these URLs from Plant Answers. List them only in the Club sitemap. Each referring answer keeps its own canonical on `my.houseplantanswers.com`.
- Show only public preview material to guests and crawlers. Require verified access for paid files and lessons. Keep private library, checkout and purchase history pages out of search and both sitemaps.
- Test a direct signed-out visit to a preview and a visit from an answer. Verify both reach the same guide, the correct canonical and sitemap entry, and no protected content.

## Guest browsing and checkout

- Visitors can browse the Plant Care Library storefront and individual guide previews on `app.houseplantclub.com` without an account. Both paths from a public answer stay open to guests.
- Ask guests to create a free House Plant Club account or sign in only when they tap **Buy**. Signed-in members skip this step. Keep the selected product through registration or sign-in so the visitor can continue with that exact item.
- Check ownership before opening checkout. Verified owners see **View in My Library**. Keep paid content protected until access is verified.
- Test both entry paths while signed out. Confirm that a new member returns to the selected guide, a returning owner avoids a duplicate purchase, and canceling sign-in leaves the preview accessible.

## Routing requirements for future releases

1. Confirm Overskill can serve different HTML, redirects and sitemaps by hostname before switching traffic. Both hostnames are registered and SSL is active. Repeat host checks after any production promotion.
2. Map each existing public URL to one destination. Preserve the readable answer slug when available. Keep old ID and slug links working, including Facebook referrals. Redirect duplicate public URLs permanently in one hop to the matching page. Route requests for Club pages on the Answers domain back to the Club. Keep protected member URLs unchanged.
3. Generate one absolute, self-referencing canonical in each preferred page’s initial HTML. Align rendered metadata, public navigation, share links and sitemap entries with it. Exclude tracking parameters from the canonical. Never rely on robots.txt to hide duplicates.
4. Serve a separate sitemap on each host and reference it in that host’s robots.txt. Update entries automatically on publication or withdrawal. Never list private, redirected or unavailable pages.
5. Test an article, both homepages, membership, a private URL and old links. Check status codes, redirects, HTML, sitemap contents and existing member access. After launch, inspect representative URLs in Google Search Console and compare Google’s selected canonical with the declared one after recrawling.

## Original migration baseline and scope

The Club sitemap reviewed contained 40 readable answer URLs and both directory paths. The app also supports older ID links. Migrate those links without losing their destinations. Google ultimately chooses its canonical.

Keep the existing member navigation, sign-in, branding, shared database, ClickFunnels websites, DNS and email. Admin changes include link sharing, search and social estimates, guide selection and withdrawal. The per-answer indexing switch and in-app guide hosting remain deferred.
