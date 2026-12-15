# House Plant Answers and House Plant Club domain checks

The two domains share the same Overskill project, **S3 - HousePlantClub**. A single release updates both. Public answer links work without a Club sign-in.

## December 15, 2026 · Production verification

Overskill recorded production deployment `1004802` at 20:45 UTC following preview `1004787`. These end-of-day checks were read-only.

| Check | Result |
| --- | --- |
| [Answers directory](https://my.houseplantanswers.com/answers) | 41 unique articles. The [Answers sitemap](https://my.houseplantanswers.com/sitemap.xml) matched the directory plus all 41 article URLs. |
| Public articles | 41 of 41 returned HTTP 200, one offer script and matching canonical and Open Graph URLs. Eight had a guide and 33 had a Library shelf. |
| Legacy links | 40 of 40 original Club `/plant-answers/{id}?src=fb_group` links returned HTTP 301 to the expected Answers article with the source intact. |
| [Club sitemap](https://app.houseplantclub.com/sitemap.xml) | 40 URLs covering the five original pages, Library storefront and 34 guide pages. |
| Club app | Live and preview served the same app bundle with the signup handoff and account preference code. |

The preview browser tests covered the [cactus article](https://preview-erblbx.overskill.app/answers/encouraging-thanksgiving-cactus-to-bloom), a general shelf, related navigation, the mobile button and the no-script fallback. The guest check stopped at registration. Real account creation, attribution, cross-device recovery and publishing a new article remain open. No purchase was tested in this pass.

## Earlier domain migration baseline

The counts below describe the original rollout. The 200-link test used five forms per article. The December 15 check above repeated the Facebook form only.

| What was checked | Original live result |
| --- | --- |
| [Answers directory](https://my.houseplantanswers.com/answers) | The directory and 40 articles appear in the [Answers sitemap](https://my.houseplantanswers.com/sitemap.xml). |
| [Club homepage](https://app.houseplantclub.com/) | The [Club sitemap](https://app.houseplantclub.com/sitemap.xml) contains the homepage, Membership, Shop, Gear and Roadmap. |
| 40 public articles | All returned full HTML with a single canonical and matching social and structured data URLs on the Answers domain. All 40 included a Club signup link. |
| 200 older links | Five URL forms per article reached the matching article in one permanent redirect. Each retained the Facebook source parameter. |
| 116 related links | All pointed to other published articles. |
| Missing article | A nonexistent article returned HTTP 404 with noindex. A filtered directory view returned noindex,follow. |

## Homepage limitation

Overskill reserves the root path on both domains. Opening [my.houseplantanswers.com](https://my.houseplantanswers.com/) in a browser takes visitors to `/answers`. The initial root HTML still identifies the Club homepage. Use `https://my.houseplantanswers.com/answers` for public directory links. Direct article links already serve complete pages before JavaScript runs. The original plan for the bare Answers hostname to serve directory HTML at the root would require a change in the hosting layer.

## Crawler rules

The [Club crawler rules](https://app.houseplantclub.com/robots.txt) now allow search engines to follow old links to the Answers site. Both domains point to their own sitemap. The preview remains blocked from indexing.

## Search follow-up

Submit the two sitemaps separately in Google Search Console. Inspect a published answer, its former Club URL and the Club homepage after Google recrawls them. The declared canonical is a signal. Google's final choice can only be checked after crawling.
