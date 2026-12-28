# Search and sharing preview • December 21, 2026

See the [December 28 follow-up](search-sharing/README.md) for updated preview results and remaining work.

**Review in Overskill before publishing.** This pass used two authorized AI requests, one for each preview. Direct source uploads also refreshed the previews. No site was published, and no live settings, billing, entries, memberships or DNS records were changed. ClickFunnels remains deferred.

## Open in preview

| Destination | What to check |
| --- | --- |
| [House Plant Club](https://preview-erblbx.overskill.app/) and [Founders](https://preview-erblbx.overskill.app/founders) | Follow the links below the introduction. Compare the free and paid paths without submitting a payment. |
| [Guide directory](https://preview-erblbx.overskill.app/guides) and [Bromeliad Care Pro](https://preview-erblbx.overskill.app/guides/bromeliad-care) | One free Bromeliad listing. The old paid link points to the same guide. |
| [Plant Answers](https://preview-erblbx.overskill.app/answers) and [Monstera example](https://preview-erblbx.overskill.app/answers/helping-a-wilting-monstera-with-yellow-leaves-recover) | The articles keep their shared addresses. Compare the original question with the shorter search title. |
| [Free Plant Drop](https://preview-erybvr.overskill.app/) and [Winners](https://preview-erybvr.overskill.app/winners) | A signed-out visitor can find past winners between drawings. Try [the old buy link](https://preview-erybvr.overskill.app/buy?src=test) and check that the source stays attached. |

## Search checks

Overskill verified Club deployment **1027939** and Drop deployment **1027922**. The workspace balance moved from 9,920 to 8,354 credits during this pass. The API did not break that change down by job.

| Area | Result in preview |
| --- | --- |
| [Club sitemap](https://preview-erblbx.overskill.app/club-sitemap.xml) | 41 exact branded URLs. Nine core pages and 32 short guide links. The final hosted homepage linked to all 41 pages within two clicks, up from four within three clicks. The browser rendered the expected search and sharing tags for all 41. |
| [Answers sitemap](https://preview-erblbx.overskill.app/sitemap.xml) | 47 branded URLs. The directory links to all 46 articles, including the new Polka Dot Begonia question. Its public response includes an automatically shortened description. The other 45 use the reviewed headlines and descriptions. |
| Article HTML | All 46 have distinct titles and descriptions, matching canonical and Open Graph addresses, matching social image tags and structured Article data before JavaScript runs. The directory has its own title, description and canonical but lacks a dedicated social image and Twitter card. |
| Links | 40 old Facebook URLs and 33 old guide IDs returned permanent redirects with the test tracking parameter intact. The old library root redirects to Guides. The recurring product link leads to the library and stays out of guide discovery. |
| Photos | All 36 photo references use the new public route. It returned image bytes for 19 and redirected 17 to the original photo host. This network blocked that host, so the 17 final images remain unconfirmed. The 10 answers with no usable photo reference the working Club image in social tags. |
| [Drop sitemap](https://preview-erybvr.overskill.app/sitemap.xml) | Overskill verified the two branded URLs, robots directive, homepage giveaway title and plant image. The old buy link returned a 301 to the plant match section with its tracking parameter preserved. This network blocked the preview host. Phone and desktop checks of the local build confirmed the Winners link between drawings and the My Tickets redirect. |
| Search controls | All 88 Club and Answers URLs returned HTTP 200 and preview noindex. Invalid managed answer and legacy guide links returned HTTP 404 with noindex. Neither preview sitemap contains private pages, receipts or checkout URLs. |
| Published site | All 45 previously reviewed article URLs and 40 historical Facebook links still reached the intended live pages. Published app metadata predates these previews. |

At 360 and 1280 pixels wide, the hosted Club preview opened Founders and the $27 Gold review, showed a single free Bromeliad link leading to the correct signup path, and loaded the 7-Day Plant Check-In introduction and a sample answer. These were signed-out navigation checks only. The login, admin and My Plan routes returned preview noindex headers and handed off to external sign-in, where the test stopped. The checkout completion route also returned noindex. Its screen says “Purchase confirmed” when opened directly without a transaction. Review that wording separately. It is not evidence of payment or access.

### What requires the platform

Overskill generates readable copies of public app pages on publication, following real links up to three clicks from the homepage. The initial preview HTML for Club app routes remains generic. The Winners page initially has the Drop homepage title. Browser-rendered tags do not guarantee the HTML a Facebook crawler receives. Unknown app routes can return HTTP 200 even when the screen says the page is missing. The Answers root redirect still uses the browser. The platform controls those responses. No substitute pages were installed over signup, account or checkout routes.

## Before release

1. In [Free Plant Drop settings](https://www.overskill.com/account/apps/eRyBVr/edit), replace the inherited hoodie description with “See the featured houseplant, check when entries open and enter the free drawing. No purchase required.” Use **Free Plant Drop** for the public name and a rights-cleared 1200 × 630 plant photo for the default sharing image. Confirm the Club’s public name, description and default sharing image in [House Plant Club settings](https://www.overskill.com/account/apps/erBlBx/edit). Suggested Club description: “Join House Plant Club for free to ask plant questions, browse care guides and find the next Free Plant Drop.” These changes affect the public sites and were left untouched.
2. Review the previews signed out on a phone. Check the Drop photo, Winners, the return to the Club and representative older answer photos. Verify a member can still sign in and return to the intended guide. Use a controlled release rehearsal for any real checkout, access or refund test. Tax verification and the prior purchase checks remain open.
3. Once separately approved, publish each app. Overskill builds readable copies when publishing. Search results and cached social cards can lag. Keep the preview hosts out of search.

## After publishing

- Inspect the initial HTML on each branded domain with JavaScript off. Check title, description, image, canonical, social tags and body for the Club homepage, Founders, Shop, Membership, one guide, the Drop homepage, Winners and at least one new and one legacy answer. Use the Facebook Sharing Debugger to refresh the live URLs. If public pages still receive one generic card, send the exact URLs and response headers to Overskill support.
- Check the live [Club sitemap](https://app.houseplantclub.com/sitemap.xml), [Answers sitemap](https://my.houseplantanswers.com/sitemap.xml) and [Drop sitemap](https://app.freeplantdrop.com/sitemap.xml). Check each host’s robots.txt and submit only the branded maps to Search Console. The preview-only Club map is a test address. Never submit preview URLs.
- Confirm that private, sign-in, admin, payment and callback pages stay out of search. Test the initial response and the rendered page. Ask Overskill for route-specific noindex headers and true HTTP 404s if its app fallback still returns a generic 200. Keep server authorization in place independently of search settings.
- With a controlled test article, confirm that edits refresh the preview at the same address and withdrawal removes it from the directory and XML and returns an unavailable page. No public article was changed for this test.

See [Overskill’s crawler documentation](https://www.overskill.com/help/articles/how-search-engines-and-ai-assistants-see-your-app) and [search troubleshooting](https://www.overskill.com/help/articles/helping-people-find-your-app-in-search).
