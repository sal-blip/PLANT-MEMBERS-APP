# Search and sharing release check

December 28, 2026 · The app changes are in Overskill preview. The two project descriptions were updated directly and read back. The production sites were not republished.

## What changed

The initial HTML now includes a page title, description, canonical link and Facebook and X tags for each of the 41 Club and two Drop public app pages. Each has a first-party 1200 × 630 JPEG with a content-based filename. Browser metadata and the initial HTML read the same approved copy. The artwork uses the existing brand mark and a page-specific headline and summary. The Drop share message distinguishes open, upcoming and between-drawing states and sends people to the branded domain. Its general link stays useful between drawings.

| [Founders](https://preview-erblbx.overskill.app/founders) | [Amaryllis](https://preview-erblbx.overskill.app/guides/amaryllis-gift-kit) | [Winners](https://preview-erybvr.overskill.app/winners) |
| --- | --- | --- |
| ![Founders annual rates](founders.jpg) | ![Amaryllis guide](guides.jpg) | ![Winners](winners.jpg) |

Private fixed routes such as Dashboard, Admin, My Plan, Tickets and Checkout Complete have initial noindex tags. Dynamic and unknown paths, provider callbacks and the alternate Answers hostname root still need host-level review. For Answers, share the [canonical directory](https://my.houseplantanswers.com/answers) or individual answer addresses. The old Answers root can show Club metadata before JavaScript runs.

## Evidence

- **Production baseline** — All 90 addresses in the three app sitemaps responded. All 40 historical Facebook links and 33 guide aliases redirected correctly. The 46 published Answers and their directory already supplied distinct initial metadata. Article images included 19 direct responses, 17 redirects to a legacy host that could not be verified here and ten brand fallbacks. Avoid assuming a remote access block proves an image is broken. Test the legacy targets from Meta and migrate unavailable photos with permission.
- **Club preview 1051918** — 41 public paths match the Club sitemap. The check fetched every raw page using a Facebook crawler user agent and verified the canonical, exact social fields and JPEG digest. Five private route samples had noindex. Seven signed-out routes were exercised in phone and desktop viewports. Roadmap and Gear exceeded the short mobile timeout once and passed on retry. Overskill's own verification field still referenced the previous release at review time. The first build exceeded the worker size limit. The updated build shares editor scripts across route documents, and Overskill split page imports into on-demand chunks. Recheck sign-in and member pages before release.
- **Drop preview 1051884** — Overskill marked this deployment verified. Local compiled HTML, card files, five private route samples and both public pages on phone and desktop passed. The cloud network denied direct access to the hosted preview, so an independent hosted check is outstanding.
- **Project settings** — Replaced the Club smoke-test description and Drop hoodie description. Both saved. Confirm the platform's fallback images in the editor. Neither project was renamed or made public by this pass.

## Keep previews current

1. Edit the approved [Club](club/src/lib/sharePages.json) or [Drop](drop/src/lib/sharePages.json) entries when changing page copy, offers or catalog paths. Reconcile the public sitemap and current guide listing with that file. Exclude private, delisted and unpublished items. Changing an external product or offer alone cannot regenerate a compiled page.
2. Run `python3 search-sharing/cards.py` with Python Playwright and Chromium. Set `CHROMIUM` to the browser path if needed. This regenerates image packs and updates their hashed URLs. Upload the app-specific `scripts/social-*.json` files and the updated `src/lib/sharePages.json` together. Retire obsolete pack files. The [source patch](app.patch) records the corresponding code edits against the prior Overskill files. The generated packs stay out of git and the application JavaScript bundle.
3. Run `python3 search-sharing/check.py club` and `python3 search-sharing/check.py drop` against preview. The script reads public pages only. Repeat with `--production` after the owner publishes. Check signed-out links, sign-in and checkout returns, the robots rules and the installed app separately. A preview address should be noindex. Share only the published branded addresses.
4. Use [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) on changed production links and choose **Scrape Again**. Facebook controls cached previews and may retain earlier cards on existing posts. Test real sharing on a guide, Founders, a live answer, Drop home and Winners.
5. Check [Google Search Console](https://search.google.com/search-console) under each verified property. Inspect [Club](https://app.houseplantclub.com/sitemap.xml), [Drop](https://app.freeplantdrop.com/sitemap.xml) and [Answers](https://my.houseplantanswers.com/sitemap.xml) sitemaps. Use URL Inspection and Test Live URL on a representative page of each type. Compare the selected canonical, indexing status and last crawl. Check excluded and soft-404 reports. Access was unavailable here. No sitemap submission or indexing request was made.

## ClickFunnels changes still pending

The authenticated API could read existing pages and buttons. Cloudflare denied writes with HTTP 403. No empty sections are needed for these edits. Preserve the existing theme and the separate in-page exploration link.

- On the [Club marketing homepage](https://www.houseplantclub.com/) (theme page 26172365), enable search indexing. Set the title to **HousePlant Club | Free Plant Care Answers & Giveaways**. Use “Find answers to common houseplant problems, browse plant care guides and explore Free Plant Drop. Join HousePlant Club for free.”
- For desktop and mobile Discover buttons ending in 26 and 29, set [Join HousePlant Club free](https://app.houseplantclub.com/join). For button 65, set [Browse HousePlant Answers](https://my.houseplantanswers.com/answers). For button 81, set [Explore Free Plant Drop](https://app.freeplantdrop.com/). The common element ID prefix is `6Z-VjeZwb-`.
- Disable search indexing only on the seven preview copies ending in “• Review” with page IDs 26172282, 26172283, 26172284, 26172285, 26172286, 26172288 and 26172289. Keep live sales funnels unchanged.
- Check the old template destinations `/home`, `/home-page`, `/store` and `/my-example-page` before replacing or redirecting them. The marketing-site templates, www Answers routing and the separate Drop marketing site remain outside the two app deployments.
