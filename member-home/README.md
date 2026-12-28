# HousePlant Club member home

The name is **HousePlant Club**, with a capital H, P and C and a single space before Club. The member home keeps the existing dashboard address. It preserves the Launch Pad cards, their order and their actions. The former Club sections follow them under **Plant care & learning**. No accordion or second home page is needed.

- [Start of the dashboard](https://preview-erblbx.overskill.app/dashboard)
- [Jump straight to the added sections](https://preview-erblbx.overskill.app/dashboard#plant-care)
- [Library](https://preview-erblbx.overskill.app/dashboard#school-courses)
- [Learning paths](https://preview-erblbx.overskill.app/dashboard#learning-paths)

Sign in to see the dashboard. The full view includes course progress, care activities including the fungus gnat care plan, the Plant Care Library with saved guides, and the learning paths section with practice tools. Learning paths are still marked as planned. Limited preview shows the same sections with Plant Answers and the library available. It keeps courses and restricted practice tools behind their existing access rules.

The older /launch and /members/success-path links still resolve. The latter jumps to the added sections, including targeted links to individual sections. The main cards start loading first. Activities load automatically or immediately for a direct link.

The [frontend patch](houseplant-club.patch) follows the [Whop release](../plant-helper/README.md) at production build 1053160. It applies with `git apply --unidiff-zero` against that export. No payments, server handlers, enrollment rules or Free Plant Drop files are part of this change.

Overskill verified preview build 1053210. Phone and desktop checks with simulated full and limited accounts passed for the heading, single menu link, order of cards, activity shortcut, guide search and old section links. [Phone view of the new sections](mobile.png) uses a simulated full account. The production site still requires publication.
