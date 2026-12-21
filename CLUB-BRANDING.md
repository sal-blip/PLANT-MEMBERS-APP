# HousePlant Club branding · December 21, 2026

[Latest install icon procedure and menu checks](ICONS-AND-MENU.md)

We tested [Club preview 1028123](https://preview-erblbx.overskill.app/). The Club project ID is `erBlBx`. Free Plant Drop, ID `eRyBVr`, now uses the same logo with its own name and social card. Both project display names were confirmed in Overskill.

## Artwork

- Use the supplied green and gold house with a Monstera leaf for HousePlant Club. The original vector is `public/houseplant-gradient.svg`. The separate browser ICO contains 16, 32, 48, 64 and 256 pixel sizes.
- The header, member navigation, login and loading views, installation prompt and missing-photo fallback use the new artwork. Existing custom logo settings remain available. Plant photos and individual product covers still take precedence.
- The install manifest keeps ID `/`, scope `/` and start URL `/dashboard`. The 180 pixel Apple icon and the maskable 512 pixel Android icon include extra space for rounded crops. The previous icon addresses remain available. The follow-up build automatically versions icon URLs when the artwork changes.
- Vite emits the icon files and the 1200 × 630 [Club sharing image](https://preview-erblbx.overskill.app/houseplant-club-share-v1.png) from `scripts/install-icons.json`. The static sharing tags use the production domain so they will resolve there after publication. Individual answer pages and any social defaults managed separately by Overskill need a live check.

## Checks and release

Phone and desktop Chromium checks covered the preview homepage, Membership, Founders, an Amaryllis guide and the care routine. Verified installation files, image responses, icon sizes and the Club sharing tags. Local member checks used simulated Bronze accounts and stopped before checkout.

Overskill's last automated result at review time covered build 1028120. We separately tested the latest served build. The deployed Vite configuration reads icon data from disk. Preserve that change. The standard manifest path can still receive platform overrides. The Club page explicitly links to its own named manifest.

A separate production deployment (1028131) followed the preview. The [production homepage](https://app.houseplantclub.com/), Membership and Founders pages now serve the new sharing tags. The production icons and sharing image matched the supplied and generated assets. Check a fresh social preview and test a new installation and a previously installed shortcut on actual phones. Cached icons and social previews may take time to refresh.
