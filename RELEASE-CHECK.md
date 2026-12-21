# Production check · December 21, 2026

## Published apps

| App | Production release | What changed |
| --- | --- | --- |
| [HousePlant Club](https://app.houseplantclub.com/) | 1028492 | Signed-in receipt recovery, payment return checks, the combined Gold offer, optional Plant Pager and practice Bingo on Launch Pad. |
| [Free Plant Drop](https://app.freeplantdrop.com/) | 1028490 | Between-drawing preregistration, branded links, updated icon and giveaway metadata, My Tickets navigation and a two-page sitemap. |

The owner published through the Overskill editor. Club build 1028492 completed at 22:55 UTC. Its live app script matched the tested production build 1028487 byte for byte. The earlier publish API requests returned HTTP 422 for missing build files. Both branded domains subsequently served the new JavaScript with ordinary and uncached URLs. Each service worker referenced the corresponding updated script.

### What members see

- [Membership](https://app.houseplantclub.com/membership) presents Gold at $27 annually for Founders. Its planned benefits combine Silver with live sessions with Jonny and Antonio, monthly expert videos and Gnat Assassin. Publishing the offer does not establish delivery dates. The later Platinum and Diamond experiences remain tentative.
- A previous buyer can open [Find my membership](https://app.houseplantclub.com/founders/membership#recover) from the original Club account. Verify the receipt address inside the Club if necessary. Never ask the buyer to pay twice or share their code.
- During this check the public Drop page showed entries open for Peperomia ‘Quito’. Confirm this drawing is intended before sending visitors. No drawing settings, entries or winners were changed. Preregistration appears between drawings. It creates no ticket and grants no marketing consent.

### Verification

- Signed-out phone and desktop checks covered Club tips, the four membership order reviews and Founders. The Drop home and Winners page rendered at both sizes. A simulated gap between drawings displayed the preregistration warning and the correct Facebook signup return link on both sizes.
- Tests using the production Club code with simulated services covered sign-in return, wrong codes, receipt denial, retries, mismatched accounts, missing access records and all four plan grants. No real charge, email, CRM write, refund or entitlement change was submitted by these checks.
- The [Club sitemap](https://app.houseplantclub.com/sitemap.xml) contained 41 URLs, [Answers](https://my.houseplantanswers.com/sitemap.xml) 47, and [Drop](https://app.freeplantdrop.com/sitemap.xml) two. None listed checkout, login or admin pages.

### Remaining work

1. **Resolve the [Silver purchase](membership/MEMBERSHIP-RECOVERY.md).** The subscription is active. The matching Club login still needs buyer verification. Confirm the active grant and the verified login contact's Silver status in ClickFunnels. Do not infer access from the billing email.
2. **Keep test features separate.** The limited Q1 Club navigation, test points, five-method drawing and single-guide checkout pilot have preview controls. Cross-app sign-in, backend feature restrictions, the Club visit bonus ticket and real reward redemption still require independent verification or implementation. Practice Bingo has no prizes.
3. **Check the customer experience.** The active Drop action displayed “Win a 27 plant” with a missing currency symbol. Verify the retail value and format it as currency. Confirm receipt delivery, refunds, real plan changes, tax setup, and a private drawing rehearsal before promotion. Welcome campaigns remain deferred.
4. **Follow up on sharing.** Direct requests using Facebook and Google crawler user agents received the same Club title on Membership and Founders. Winners inherited the giveaway title. The Answers directory at /answers returned its own title and canonical. Check the platform's initial HTML and private-page search exclusions separately from rendered browser metadata.
