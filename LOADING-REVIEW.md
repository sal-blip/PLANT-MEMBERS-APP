# HousePlant Club loading review

## Why Launch Pad jumped

On a simulated 375-pixel phone, the original weather panel drew a short status line, then grew from 32 to 240 pixels. The 242-pixel Plant Pager card arrived separately. A member could see the next card and have it move just as they reached for it. Meanwhile, dozens of components asked the server for the same session. The two membership panels also requested the same plan independently.

## Preview changes

- Launch Pad now reserves space for weather, Plant Drop, Plant Pager, Community, the next care activity and membership. Cards fade into place over 200 milliseconds as their data arrives. There is no staggered timer or wait for the whole page. Reduced motion skips these fades.
- The display components can share an ongoing session request for the same token. Completed results are discarded. Protected routes, checkout and recovery still verify independently. Both Launch Pad membership panels now use one plan lookup.
- The admin module loads when its protected route opens. Mobile screens avoid continuously repainting the page gradient and animated Plant Drop border.
- My Plan reserves room for membership options during initial verification. The guide shelf, individual guide previews and Shop reserve room for the catalog. Covers decode asynchronously and fade in when loaded. Missing images leave the branded artwork available.
- The community panel handles a malformed feed response with an unavailable message. A failed service should leave the other cards usable.

## Mobile route checks

These are individual Chromium simulations using a 375-pixel viewport, a sample account and 175 ms of added delay for API responses. The before and after runs used local production-mode builds. Request totals can vary with timing. The movement column adds browser layout shifts observed without recent input. Smaller values mean less movement. These diagnostic measurements describe the simulations. Field performance and elapsed load time require separate measurements.

| Route | API calls before → after | Movement before → after |
| --- | ---: | ---: |
| Launch Pad | 91 → 38 | 0.417 → 0.009 |
| My Plan | 51 → 22 | 0.649 → 0.048 |
| Public guide shelf | 2 → 2 | 0.190 → 0.022 |
| Member Plant Answers | 55 → 31 | 0.000 → 0.000 |
| Member Plant Care Library | 52 → 32 | 0.000 → 0.008 |
| Admin access check with an ordinary account | 43 → 20 | 0.000 → 0.000 |

The public home and signed-out Membership pages were stable in the revised run. Admin access stayed gated. No live account, purchase, email, drawing or production settings were changed.

## Release checks

[Overskill preview 1028819](https://preview-erblbx.overskill.app/dashboard) deployed and passed platform verification. All ten uploaded files matched the local changes. The preview can show a limited early-access layout depending on the account. For the full Launch Pad test we used the served preview JavaScript and styles with simulated account responses and the full Club route configuration.

| Slow response scenario | Total API requests before → preview | Session requests before → preview | Movement before → preview |
| --- | ---: | ---: | ---: |
| 375 px, first visit | 106 → 37 | 68 → 5 | 0.474 → 0.009 |
| 375 px, saved location and minimized drop | 89 → 37 | 54 → 5 | 0.515 → 0.026 |
| 1152 px, first visit | 90 → 37 | 54 → 5 | 0.290 → 0.008 |
| 1152 px, saved location and minimized drop | 88 → 38 | 54 → 5 | 0.280 → 0.007 |

For this second set of runs, we added 280 ms to API responses and 480 ms to preferences. Total API calls include calls initiated by the shared app shell. The original bundle matched the production asset name and size. The first three card spaces measured 240, 127 and 242 pixels in both the loading and ready states on the 375-pixel first visit. The server still determines membership and eligibility.

| Waiting for preferences | After the cards load |
| --- | --- |
| <img src="loading-review/waiting.png" width="285" alt="Three quiet loading placeholders on a phone"> | <img src="loading-review/ready.png" width="285" alt="Weather, Plant Drop and Plant Pager in the reserved spaces"> |

### Assets and caching

The initial same-origin scripts, stylesheets and module preload references totalled 2.52 MB in production and 2.23 MB in preview before compression. The number of referenced resources increased from 11 to 15. The main JavaScript file fell from 1.79 MB to 1.45 MB. The separate admin chunk is about 294 KB and only executed for the admin route in the route check. The installed app's worker may still fetch it for offline use. HTML revalidates and the versioned static files already have year-long browser caching.

### Regression checks

The preview bundle passed phone and desktop tests using simulated services. Checks covered the card order and dismissible invitation, saved preferences, Plant Pager, practice Bingo, all four plan reviews and simulated membership grants. Reduced motion produced zero card fades. A missing feed, failed account preferences, unavailable schedule and failed guide request left the respective fallback messages or retry controls available. The public tests covered 32 guide cards, the Amaryllis sample, six Shop cards and a failed cover.

### Remaining checks

- Test an installed phone with an actual member profile, saved weather and a populated feed before rollout. Verify a cold start and a return from My Plan. Dynamic content can still change height, especially with larger text or a minimized drop.
- Whop image hosting returned a network restriction from the test workspace. The cover load and broken-image fallback checks used test images. Verify real cover timing on a phone before deciding whether to resize images.
- If stutter remains, measure profile, header and feed requests on the actual device. The tests used simulated services with service workers disabled. No production sign-in, charges, account writes or publishing were needed.
