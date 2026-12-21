# House Plant Club and Free Plant Drop | December 21 preview

**Follow-up** · [Server SEO preview and release checks](S3-SEO-Release.md) covers the two subsequent paid requests. The initial browser-only report below predates the managed endpoint changes.

**Ready for review. Hold publication.** The revised [Founders sales page](https://preview-erblbx.overskill.app/founders) opens with “Win a plant. Help it thrive.” The [Membership comparison](https://preview-erblbx.overskill.app/membership) and [member account](https://preview-erblbx.overskill.app/founders/membership) are separate pages. No production release, customer transaction, plan changes, drawing entries or paid AI jobs were submitted.

## What to review

| Preview | Change |
| --- | --- |
| [Founders](https://preview-erblbx.overskill.app/founders) | Free drawing and deals first. A free Bronze signup leads to the Club’s Drop information. Enter the drawing in Free Plant Drop. Paying never improves odds. Gold and Diamond lead the comparison, with all five paths visible. |
| [Shop](https://preview-erblbx.overskill.app/shop) and [Guides](https://preview-erblbx.overskill.app/guides) | Separate memberships from guide discovery. The library shows 32 guide previews, including [free Bromeliad Care Pro](https://preview-erblbx.overskill.app/guides/bromeliad-care). The paid duplicate and recurring Plant Mastery offer stay out of one-time guide discovery. Both Whop records remain intact. |
| [Launch Pad](https://preview-erblbx.overskill.app/launch) and [My Plan](https://preview-erblbx.overskill.app/my-plan) | Aliases lead into the existing signed-in areas. Existing dashboard, payment and member links remain available. |
| [Free Plant Drop](https://preview-erybvr.overskill.app/) and [My Tickets](https://preview-erybvr.overskill.app/tickets) | Giveaway metadata, consistent ticket labels, a short ticket link and branded production destinations. Preview links stay in preview. |
| [Answers](https://preview-erblbx.overskill.app/answers) | Shorter proposed slugs for new answers, preservation of existing article addresses, improved editor instructions, browser-side title and description suggestions for existing published articles and readable links to guide previews. |
| [Gear](https://preview-erblbx.overskill.app/gear) | Header wraps on phones. Members see Launch Pad and Plant Answers. Visitors see sign-in and free signup. |

## Verification and limits

- The first partial Club preview briefly referenced a missing script during deployment. The completed build 1027863 served the new headline, five plan actions and Gold review at 390 and 1200 pixels wide. The app script matched the service worker. The final Club preview 1027877 served the updated script and matching service worker. Independent phone and desktop browser checks reconfirmed the headline, plan buttons, $27 Gold review and Gear layout. Overskill’s own verification report still referenced 1027863 at the time of that check.
- Free Plant Drop preview 1027856 passed Overskill verification. Local mobile and desktop tests checked titles, the tickets redirect with a query and fragment, the private admin page and the legacy buy shortcut. The workspace network denied the preview host and image CDNs. Verify the live drawing feed, photos and cross-app link on a phone. Club displayed the fallback in this workspace.
- Four real preview checkout sessions returned the matching plan, product, amount and Club callback URL. No order was submitted. Silver renews annually at $7, Gold at $27 and Platinum at $47. Diamond is $297 once. Existing paid-member upgrades remain comparisons only. Tax verification, real benefit activation, duplicate protection with a real account and a signed-in refund rehearsal remain open.
- Simulated mobile and desktop accounts exercised all four purchase paths on downloaded preview code, including incorrect-price rejection and pending-to-confirmed access. The hosted Shop and Guides pages showed six featured items, 32 guide previews and one free Bromeliad listing. All 32 public product lookups matched visible one-time plans. The free guide checkout and ownership return used simulated Whop responses. Confirm a real free claim and library appearance before promotion.
- All 45 published articles returned their expected canonical links, and all 40 older Facebook links redirected to their intended articles. These checks establish continuity. Current server HTML still needs the changes below.

## Remaining server work

Overskill serves the initial HTML, managed guide pages, robots and sitemap separately from the uploaded app. The client changes can be seen after JavaScript runs. They cannot guarantee a new Facebook card, crawler response, redirect or HTTP status. The server adapter was tested locally against 45 article HTML snapshots. It proposes 41 Club, two Drop and 46 Answers URLs. Those counts describe candidate XML only.

Use the managed endpoint editor or request platform support to apply the adapter in staging. Confirm real 404s, HTML noindex on account and transaction pages, public photo access, product exclusions, direct legacy guide redirects, the Answers directory and each page’s initial title, canonical and share image. Confirm that edits and withdrawals refresh both HTML and XML. Keep shared sign-in, guide ownership, billing and drawing records separate from SEO changes. No paid AI request was made. ClickFunnels repairs and welcome emails remain deferred.
