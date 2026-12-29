# HousePlant Club member home

The member home keeps the original Launch Pad address and uses the name **HousePlant Club**.

- [Member home in Overskill preview](https://preview-erblbx.overskill.app/dashboard)
- [Plant Care Library](https://preview-erblbx.overskill.app/members/courses)
- [Rewards](https://preview-erblbx.overskill.app/members/rewards)
- [Plant care and learning](https://preview-erblbx.overskill.app/dashboard#plant-care)
- [Learning paths](https://preview-erblbx.overskill.app/dashboard#learning-paths)

## Header and menu

The header is 56 pixels tall at the default text size. The full home logo is 48 pixels square with a 64 × 48 pixel link. The limited layout uses a 30 pixel phone logo and a 27 pixel menu logo. The community sticky offset follows the header height.

The award icon immediately left of the home logo opens [Rewards](https://preview-erblbx.overskill.app/members/rewards). The icon carries the unread points badge or pending action indicator. The menu list no longer repeats Rewards. On phones, the shortcut is available both in the top bar and in the open drawer.

The full menu starts with HousePlant Club, Community and Plant Care Library when Community is enabled for that member. The Community arrow only toggles its submenu. Limited access still offers Plant Answers without exposing the full Community. The visible duplicate HousePlant Club title is gone from both home layouts. Both retain a level-one heading for screen readers.

## Home and menu changes

Sign in to see the dashboard. In the full member view, Community sits immediately under Plant Weather. The dismissible What’s Coming notice sits directly above the membership card and respects prior dismissals. The separate community invitation remains configurable. The Plant Points card is off the dashboard in both layouts. Members can still check their balance and streak through Rewards.

The phone and desktop menus now open Plant Care Library directly below HousePlant Club. The library includes Browse, My Library, guide previews and search. The dashboard keeps progress, care activities and learning paths. It skips the library catalog request. Limited accounts retain their existing activity restrictions.

Old /launch and /members/success-path links still work. Saved dashboard links targeting #school-courses or a specific guide now open the signed-in library, preserving guide and My Library query parameters.

## Audit and verification

[One-page home audit](HousePlant-Club-home-audit.pdf) compares a simulated returning Bronze member at 390 × 844 and 1440 × 844 using the public 32-guide catalog. The dashboard shrank from 15,158 to 4,405 pixels on phone and from 7,489 to 3,481 on desktop. These are layout measurements, not load-time measurements. Moving the full plan comparison, consolidating care activities and removing the extra community invitation remain suggestions.

The preview checks cover the full and limited member views with simulated accounts on phone and desktop. They check card order where applicable, Rewards navigation, zero catalog requests on the home page, one library menu link, all 32 guides, search, My Library, guide previews and old links. No purchases, balances, permissions or Free Plant Drop files changed.

## Release history

Apply the frontend patches in sequence with `git apply --unidiff-zero` from the corresponding source export.

1. [Combined member home](houseplant-club.patch) followed the [Whop release](../plant-helper/README.md) at build 1053160. Preview 1053210 was followed by production 1053215. [Earlier phone layout](mobile.png) shows the inline catalog before cleanup.
2. [Library menu](library-menu.patch) follows production 1053215. Overskill verified preview 1053343.
3. [Dashboard order and points card removal](home-order.patch) follows preview 1053343. Overskill verified preview 1053361, followed by production 1053388.
4. [Rewards shortcut and Community order](menu-header.patch) follows production 1053388.

Overskill verified preview **1053428**. [Phone header](rewards-header.png) shows the award with no unread points. The full phone header uses five evenly spaced controls. At 320, 390 and 600 pixels, layout tests checked the center of the logo, the midpoint between the menu and logo for Rewards, and vertical alignment within one pixel. Tests on simulated accounts also covered desktop, the limited layout, closing the drawer when opening Rewards, home navigation, the Community submenu, the unread badge and the pending action indicator. Production build 1053441 followed this preview.

[Compact header patch](compact-header.patch) follows production 1053441. Overskill verified preview 1053472. The [phone header](compact-header.png) shows the midpoint logo size. Six simulated navigation checks and four badge checks passed against the preview assets. Manual publication is pending.
