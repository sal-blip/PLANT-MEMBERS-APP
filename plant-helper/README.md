# Plant Helper

## December 28 · Diagnosis tokens

The [points store preview](../rewards/commerce/README.md) supersedes the previous simulated pack purchase. The member can review a test exchange in Plant Helper or Rewards. The previous monthly allowance and staff controls remain proposals. The server still enforces the original free-use limit in production.

[Preview Plant Helper](https://preview-erblbx.overskill.app/plant-helper) · [Admin preview](https://preview-erblbx.overskill.app/members/admin?tab=plant-helper) · [Optional response diagnostics](https://preview-erblbx.overskill.app/plant-helper?start=photo&usage=1)

## What publishing changes

The full Club and limited preview both size the conversation to the remaining viewport below the member header. Only the thread scrolls. The composer uses the phone’s bottom safe area. The 48 px Back control closes open history, returns from a case or an unsuccessful suggested question to Plant Helper, and leads from the starter list to Launch Pad. Opening a question preserves a browser history step. The app no longer sends Back directly to Community.

## Earlier preview

Bronze can reach the preview from the menu or Launch Pad. The token dialog describes a proposed introductory diagnosis for each new member, then monthly allowances of 10 Silver, 50 Gold, 100 Platinum or unlimited Diamond. The demo offers 5 and 10 tokens to exercise review, cancel, purchase and consumption. Both sizes are examples. No price has been approved. The sample balance clears on close. There is no real checkout, purchase credit or Plant Points exchange.

Under Admin → Plant Helper, an admin can review a personal unlimited-use option, suggested questions, the introductory offer and monthly allowances. If the required settings service is unavailable, the form explicitly stays in draft and disables Save. A local draft cannot lift a real account limit. Do not promise these allowances until the managed handler enforces them.

## Server handoff

The app uses GET /api/plant/cases, GET /api/plant/cases/messages and POST /api/plant/ask. Keep all ownership checks on the server. The preview reads an optional member-bound v1 tokens object from the case list and sends a request_id with new requests. The optional usage view shows only allowlisted response fields. It never requests an extra diagnosis. The earlier blocked request and unchanged account totals cannot establish the cost or model. The builder's overskill-lite setting does not identify the diagnosis model.

1. Scope the next server changes to the Club preview. GET and PUT /api/admin/plant-helper must independently verify admin status, reject stale revisions, validate the settings contract in preview/src/lib/plantTokens.ts, and scope the unlimited switch to the authenticated admin. Verify that status again on each request. Do not grant admin permissions through a membership tier.
2. Use verified entitlements and prior scan records, never browser tier labels. Extend the cases response with the token balance and reserve a token before running a new diagnosis. Use server time in America/New_York. Only a completed saved report uses one token. Hold unresolved timeouts until the result can be reconciled. Return the existing result on duplicate requests. Treat confirmed follow-ups on that member’s saved diagnosis as free. Protect the endpoint against concurrent requests and abusive traffic even for unlimited accounts.
3. Capture actual model usage and charge data from the provider on an authorized staff test. Do not log prompts, photos or credentials. Measure the cost before choosing pack prices. Require a trusted settlement and refund integration with stable payment IDs and verified account ownership before any sale. Keep purchased units separate from monthly units and Plant Points. Never accept a simulated checkout or redirect as proof.
4. Run node --test plant-helper/ledger.test.mjs on Node 24. This SQLite reference handles reservations and verified order snapshots locally. It is not installed in the managed worker. The eight tests cover all tiers, month changes, retries, earlier usage, admin revocation and payment reversals. Test a real new diagnosis, free follow-up, exhaustion, refresh, duplicates, refund and tier change before enabling the feature.
