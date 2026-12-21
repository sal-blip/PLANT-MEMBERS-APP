# Free Plant Drop branding · December 21, 2026

[Latest install icon procedure and menu checks](ICONS-AND-MENU.md)

Free Plant Drop and HousePlant Club share the green and gold house logo. Each keeps its own name, domain, installed app and social card. This pass covers Overskill project `eRyBVr` for [app.freeplantdrop.com](https://app.freeplantdrop.com/). It made no changes to the live site, giveaway rules, entries, member accounts or other domains.

## Review preview 1028130

- [Free Plant Drop](https://preview-erybvr.overskill.app/) and the [Winner Wall](https://preview-erybvr.overskill.app/winners) use the supplied SVG in their headers. My Tickets, the admin headers, loading screen and Club invitation use the same mark.
- [Sharing card](https://preview-erybvr.overskill.app/free-plant-drop-share-v1.png) gives the giveaway its own message. The static share URL uses the production hostname for release. The Winner Wall retains its plant-specific social image in the app.
- [Install manifest](https://preview-erybvr.overskill.app/free-plant-drop.webmanifest) keeps the original start URL and scope at `/`. A named manifest prevents platform defaults on `/manifest.webmanifest` from replacing the new icons. The supplied ICO and SVG are used for browser tabs. Vite emits the PNG install icons from `scripts/install-icons.json`.

## Checks

Overskill passed the hosted HTTP, build identity and error checks. The Cloud network blocks direct access to the preview hostname. Browser checks and screenshots therefore used the matching local source for the giveaway, Winner Wall and sample My Tickets screens at 320, 390 and 1280 pixels. Local Chromium parsed the named manifest and decoded all icons. After publication, verify the actual installed artwork on iOS and Android and refresh the public sharing preview. Existing installs and social networks may cache older artwork.

See [HousePlant Club branding](CLUB-BRANDING.md) for the related app.
