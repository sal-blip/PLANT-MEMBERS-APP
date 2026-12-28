# Installed icons and Club navigation · December 21, 2026

## Member header · December 28

The logo in the member top bar, mobile menu and desktop sidebar links to [Launch Pad](https://app.houseplantclub.com/dashboard). Tapping the logo in the mobile menu also closes the drawer. Signed-out public headers retain their public home link.

The member Share button opens the device share sheet or offers a copyable invitation. Both supply exactly [https://app.houseplantclub.com/](https://app.houseplantclub.com/). The shared URL no longer includes the old Overskill hostname, the `src=member_invite` attribution tag or the sender’s route. Signed-in visitors go to Launch Pad through the existing homepage logic. Signed-out visitors see the public welcome page. Individual post and Plant Answers sharing are unchanged.

[Header patch](club-member-header.patch) applies to the preceding saved Club version with `git apply --unidiff-zero`.

Overskill verified preview **1053074**. Mobile and desktop tests against the hosted bundle used simulated signed-in accounts for the full menu and intercepted sharing and copying. The separate early-access preview has its own logo link to Launch Pad and no global invite button. Production release 1053071 preceded this change.

## Earlier release steps

1. Save the [512 × 512 house logo](https://app.houseplantclub.com/houseplant-club-v1-512.png). This file is already served by the Club. Use it for both apps.
2. In Overskill open each project, [HousePlant Club](https://www.overskill.com/account/apps/erBlBx/edit) and [Free Plant Drop](https://www.overskill.com/account/apps/eRyBVr/edit). In **App Settings → Change icon → Upload custom image**, choose that same PNG. Check the square and rounded preview. [Overskill's icon instructions](https://www.overskill.com/help/articles/your-app-s-icon) confirm uploading an existing image is free.
3. Review each latest preview, then publish both from the editor. Confirm the named install manifest and the platform's default /manifest.webmanifest serve the right picture on both branded domains. Inspect the image itself. A matching name alone is insufficient.
4. Test an existing install and a new install on Android and iOS. Launch online, allow the app to update, accept any browser identity update, then close and reopen it. The OS controls when an existing home screen tile refreshes. If an iOS shortcut still shows the old image, confirm the user can sign back in and their work is synced before removing and adding the shortcut again. Avoid clearing site data.

## What changed

- Before this preview, the public SVG, ICO, /favicon.ico, Apple icon, maskable icon and named installation manifests served the house logo on both apps. The separate default manifest still referenced the platform-generated leaf for Club and hoodie for Drop. The file-edit API cannot replace these platform settings. No platform AI request was submitted.
- Both builds now compute a stable version from the SVG, ICO and install PNGs. The app adds it to icon addresses in the initial HTML, running app and install manifests. When replacing the artwork update all source formats together, including scripts/install-icons.json. The build does not regenerate missing sizes. Incrementing a filename by hand is unnecessary. No change to the app ID, start URL, scope or manifest address. The service worker can serve the corresponding cached artwork offline.
- In HousePlant Club the member menu, shortcut and progress card use the house. The Community arrow opens and closes its submenu, leaving the current page and drawer in place. The label navigates to Community. Games is hidden from the main and account menus. Game routes, saves and permissions are unchanged. The admin Courses icon remains a graduation cap.
- The owner chose to keep both membership cards. The full Launch Pad now shows **Founders membership → Shop Discounts → The community is here → Move up when you’re ready** for eligible Bronze members. The separate Community feed remains in place. The invitation respects the existing admin setting and member dismissal. Paid members retain their existing eligibility and renewal checks. No pricing, checkout or profile settings changed.

## Test boundaries

Type checks and local builds passed for both apps. Local Chromium decoded the Apple, Android, maskable and favicon assets. Changing any input artwork changed its version in tests. The same artwork retained its version across builds. Mobile and desktop simulations covered ordinary members and administrators, legacy menu labels, tap and keyboard expansion, collapse on an active page, label and child navigation, and absent Games links. No member data was edited.

**Overskill preview results.** Club preview 1028524 deployed. Verified the six icon links and decoded their files in Chromium. Exercised the exact served JavaScript with simulated member and admin data under the full layout. At 375 and 1152 pixels the menu checks passed and the four cards appeared in the intended order. Local tests also verified dismissal and the comparison link. Drop preview 1028498 deployed. Its files matched local source, but the preview domain returned a network 403 here, so a direct hosted check remains open. The platform's automatic verification fields still referred to earlier builds. This follow-up did not republish either app or test an actual phone installation.
