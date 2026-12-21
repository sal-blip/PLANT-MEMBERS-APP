# Pilot evidence check

This offline tool counts a sanitized export. It cannot read production, identify an account, grant access, send email or adjust a drawing. Findings indicate missing evidence in the supplied time window. A clean report with missing events cannot prove fulfillment.

Run from the repository root with Python 3.11+ and time zone data installed.

```sh
python3 -B pilot/test_check.py
python3 -B pilot/check.py < private-redacted-export.jsonl
```

Use a single isolated cohort and include its complete history, including consent before a send. Prepare a temporary local JSONL file outside Git. Each line needs a stable unique event ID, a pseudonymous member key, an ISO timestamp with offset and one event name. Never include contact details, provider IDs, tokens, real receipt references or shipping data. Use different pseudonyms across apps until a trusted account mapping exists. Synthetic examples follow.

```json
{"id":"e1","member":"m1","event":"registered","at":"2026-12-02T14:30:00-05:00","source":"facebook"}
{"id":"e2","member":"m1","event":"entered","at":"2026-12-04T12:00:00-05:00","draw":"d1"}
{"id":"e3","member":"m1","event":"paid","at":"2026-12-05T12:00:00-05:00","tier":"Gold","order":"o1","cents":2700}
```

- **Discovery and engagement.** Supply `visit`, `registered`, `return`, `club_visit`, `signal` or `bingo`. Registration requires an actual account record. Count one registration and at most one day-seven return per member in Eastern time. Source may be `facebook`, `plant_room_reset`, `club` or `direct`. Report unlinked visitors separately.
- **Drawings.** Supply `entered`, `winner`, `claimed` and `shipped` with a pseudonymous draw key. Count one entrant per drawing regardless of ticket count. Verify the original eligibility, ticket ledger, delivery and replacements separately.
- **Memberships.** Use `paid`, `access`, `tier_tag`, `refund_requested`, `refunded` and `revoked` with the same pseudonymous order key and tier. Supply positive USD cents for settlement and refund. Only include provider-verified Club plans with verified account mapping. Use one record per order per stage, consolidate partial refunds per payment and record any unresolved identities as separate exceptions. A support form or page view is insufficient proof. Count one order per recurring payment. Review policy exceptions manually.
- **Email.** Use `welcome`, `marketing_opt_in`, `unsubscribed`, `marketing_sent` for one purpose and list at a time. Run separately for other channels. Sends require actual delivery-system evidence. This report is never an authorization to send.

## App signals

The existing Overskill analytics client receives these events when enabled. They are indicators of use. They are separate from the verified export above.

| Interaction | Event |
| --- | --- |
| Free signup click, authenticated account view, first profile creation | `drop_preregister_click`, `drop_account_ready_view`, `drop_profile_created` |
| Arrival through the Plant Drop link | `club_drop_arrival` |
| Membership review, checkout prepared, verified access screen | `club_plan_review`, `club_checkout_ready`, `club_access_confirmed_view` |
| Tip preference, signal shown, Bingo opened, line completed, result copied | `club_pager_setting`, `club_signal_view`, `club_bingo_open`, `club_bingo_line`, `club_bingo_copied` |

Refreshing a page may create another view. Copying a result does not establish that someone shared it. Check aggregate signal ingestion after launch. No automatic join of provider, analytics and CRM data is enabled.
