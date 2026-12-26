"""Synthetic sample tests."""
import sys
import unittest
from decimal import Decimal
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from invoice import totals, to_markdown

SAMPLE = {"number": "SAMPLE-1", "currency": "USD",
          "items": [{"description": "Sample work", "quantity": 2, "unit_price": "25.00"},
                    {"description": "Sample guide", "quantity": 1, "unit_price": "40.00"}]}

class TestInvoice(unittest.TestCase):
    def test_total(self):
        self.assertEqual(totals(SAMPLE)[-1], Decimal("90.00"))
    def test_tax_and_discount(self):
        data = {**SAMPLE, "discount": "10.00", "tax_rate_percent": "10"}
        self.assertEqual(totals(data)[-1], Decimal("88.00"))
    def test_markdown(self):
        self.assertIn("Total due: 90.00 USD", to_markdown(SAMPLE))

if __name__ == "__main__":
    unittest.main()
