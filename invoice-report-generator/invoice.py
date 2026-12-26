"""Generate a Markdown invoice / work report from JSON.

Exact money math with Decimal. Sample data is synthetic.
Usage: python invoice.py sample_invoice.json > invoice.md
"""
import argparse
import html
import json
from decimal import Decimal, ROUND_HALF_UP

CENT = Decimal("0.01")

def money(value):
    return Decimal(str(value)).quantize(CENT, rounding=ROUND_HALF_UP)

def totals(data):
    lines = []
    subtotal = Decimal("0")
    for item in data.get("items", []):
        qty = Decimal(str(item.get("quantity", 1)))
        price = money(item.get("unit_price", 0))
        total = money(qty * price)
        subtotal += total
        lines.append({**item, "quantity": qty, "unit_price": price, "total": total})
    discount = money(data.get("discount", 0))
    tax_rate = Decimal(str(data.get("tax_rate_percent", 0)))
    tax = money((subtotal - discount) * tax_rate / Decimal(100))
    return lines, money(subtotal), discount, tax, money(subtotal - discount + tax)

def to_markdown(data):
    lines, subtotal, discount, tax, total = totals(data)
    cur = data.get("currency", "USD")
    out = [f"# Invoice {data.get('number', '')}".strip(), "",
           f"**From:** {data.get('from', '')}  ", f"**To:** {data.get('to', '')}  ",
           f"**Date:** {data.get('date', '')}  ", f"**Due:** {data.get('due_date', '')}", "",
           "| Description | Qty | Unit price | Total |", "|---|---:|---:|---:|"]
    for i in lines:
        out.append(f"| {i.get('description','')} | {i['quantity']} | {i['unit_price']} | {i['total']} |")
    out += ["", f"Subtotal: {subtotal} {cur}  ", f"Discount: -{discount} {cur}  ",
            f"Tax: {tax} {cur}  ", f"**Total due: {total} {cur}**", ""]
    if data.get("notes"):
        out += ["## Notes", "", str(data["notes"]), ""]
    if data.get("work_summary"):
        out += ["## Work summary", ""] + [f"- {w}" for w in data["work_summary"]] + [""]
    return "\n".join(out)

def to_html(data):
    md = to_markdown(data)
    return "<!doctype html><html><head><meta charset='utf-8'>" \
           f"<title>Invoice</title></head><body><pre>{html.escape(md)}</pre></body></html>\n"

if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("json_file")
    p.add_argument("--html", action="store_true")
    args = p.parse_args()
    data = json.load(open(args.json_file, encoding="utf-8"))
    print(to_html(data) if args.html else to_markdown(data))
