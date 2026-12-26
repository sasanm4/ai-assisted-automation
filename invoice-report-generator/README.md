# Invoice / Report Generator

Generate a clean Markdown or HTML invoice plus work summary from JSON, with exact `Decimal` money math (no float rounding surprises).

```bash
python invoice.py sample_invoice.json > invoice.md
python invoice.py sample_invoice.json --html > invoice.html
python -m unittest discover -s tests
```

`sample_invoice.json` is a **synthetic sample** with a fictional client — not real client work. Fields: number, from, to, date, due_date, currency, items[{description, quantity, unit_price}], discount, tax_rate_percent, notes, work_summary.
