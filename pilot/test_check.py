from check import audit
import unittest

def sample(*steps):
    for i, event in enumerate(steps):
        yield dict(id=str(i),event=event,at=f"2026-12-01T12:00:{i:02d}Z",member="A",
                   source="facebook",tier="Gold",order="o1",draw="d1",cents=2700)

class Pilot(unittest.TestCase):
    def test_happy_path(self):
        rows=list(sample("visit","registered","entered","entered","winner","claimed","shipped",
                         "club_visit","signal","bingo","paid","access","tier_tag",
                         "welcome","marketing_opt_in","marketing_sent","return"))
        rows[-1]["at"]="2026-12-09T04:00:00Z"
        r=audit(rows+rows)
        self.assertEqual((r["counts"]["entered"],r["day7_returners"],r["sources"]["facebook"]),(1,1,1))
        self.assertEqual(r["counts"]["paid_cents"],2700)
        self.assertFalse(r["review"])
    def test_exceptions(self):
        rows=list(sample("registered","winner","paid","access","welcome","welcome",
                         "marketing_opt_in","unsubscribed","marketing_sent","refund_requested"))
        rows[3]["member"]="B"
        r=audit(rows)
        self.assertFalse(r["counts"]["entered"] or r["counts"]["refunded"])
        self.assertEqual(set(r["review"]),{"duplicate_welcome","missing_current_consent",
          "account_or_tier_conflict","missing_access","missing_tier_tag","missing_prior_entered","open_fulfillment"})
    def test_refund(self):
        self.assertTrue(audit(sample("paid","refunded"))["review"]["review_refunded_access"])
        self.assertFalse(audit(sample("paid","refunded","revoked"))["review"])
    def test_reject_guide(self):
        with self.assertRaises(ValueError):
            audit([dict(next(sample("paid")),tier="guide")])
if __name__=="__main__": unittest.main()
