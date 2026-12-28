# HousePlant Club · Production redemption

## Managed backend request

Apply this in the HousePlant Club managed server only. Preserve the UI and the separate preview store. Do not publish, change billing, register webhooks, send email, run a live AI request or edit real users.

Extend the private preview token flow to the production runtime for app.houseplantclub.com and plantcare-members-community.overskill.app. Use trusted deployment and host checks. Require authenticated server identity. Bind both live domains to the same existing production v2 Rewards records and separate private production spends and token tables. Never import preview data or accept a member ID, host or credit grant from a browser.

- Return the existing GET /api/rewards/store shape with environment set to "production" only in production. Keep packs empty, orders_enabled false and checkout closed. Enable only helper-1 for staff testing at 50 points per diagnosis. Gate by server-verified staff rights, including POST. For other members leave redemption closed until owner rollout. Return 404 while unavailable. Do not offer tokens if the AI service cannot run.
- POST /api/rewards/redeem must check the server quote and current balance, allow only the existing request fields, prevent overdraw with concurrent requests and return the same receipt on repeat request IDs. Deduct and grant in one transaction. Include spends in the balance and activity on all Rewards v2 endpoints. Daily and streak rules stay intact. Keep purchased points separate from drawing eligibility.
- After the free use, /api/plant/ask must reserve exactly one available production token and consume it only for a successfully saved diagnosis. Reuse request IDs and prevent duplicate cases. Release on failure or a clearer-photo request. Follow-ups are free. Safely reconcile abandoned reservations. Never consume a token when AI credits are unavailable.
- Exercise rollback, lost replies, simultaneous requests, wrong users, inactive offers, nonstaff, preview isolation, case replay and separate live balances in isolated fixtures. Report supported routes, deployment requirements and tests. Keep Whop cash packs, purchase awards, guide and shop redemption, drawings, admin grants and monthly refills unchanged.
