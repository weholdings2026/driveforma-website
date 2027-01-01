"""Run with python3 website-updates/v202/verify.py after bash build.sh."""
from calendar import monthrange
from datetime import date, timedelta
from pathlib import Path
from decimal import Decimal, ROUND_HALF_UP
import json, hashlib

root = Path(__file__).resolve().parent
published = root.parents[1] / 'public'
manifest = json.loads((root / 'manifest.json').read_text())
for name, digest in manifest['overlay'].items():
    assert hashlib.sha256((root / 'files' / name).read_bytes()).hexdigest() == digest, name
    assert (published / name).is_file(), name
assert manifest['published'] == {**manifest['source'], **manifest['overlay']}
for label in ('terms', 'pricing'):
    copy = (published / (label + '.html')).read_text()
    assert 'Review draft' not in copy and '1599271 B.C. Ltd.' in copy
    assert 'currently waive' in copy and 'fourth billing period' in copy
    assert 'on the first of every month' in copy and 'secure' in copy
    assert 'seven calendar days' not in copy
    for token in ['C$699','US$499','C$69','US$49','C$99','US$69','C$338.23',
                  '30 days','Pacific Time','January 31','cheque','separate authorization',
                  'prorated third period','regular','without penalty']:
        assert token in copy, (label,token)
    for token in ['three months free', 'for the first three months', 'first month prorated']:
        assert token not in copy.lower(), (label,token)
privacy = (published / 'privacy.html').read_text()
assert 'Review draft' not in privacy and '1599271 B.C. Ltd.' in privacy
assert all(x in privacy for x in ('id="billing"', 'payment processor', 'refunds','separate authorization'))
assert 'Keep your inventory, listings and buyer follow-up in sync.' in (published / 'index.html').read_text()
slots = json.loads((root / 'case-studies.json').read_text())
assert len(slots) == 3 and all(not s['published'] for s in slots)
assert not (published/'case-studies.json').exists()

# An independent calendar check for the copy. No payment API or subscription engine.
def period(day, rate):
    def anchor(n):
        years, m = divmod(day.month - 1 + n, 12)
        y = day.year + years
        return date(y, m + 1, min(day.day, monthrange(y, m + 1)[1]))
    first, second = anchor(1), anchor(2)
    days = monthrange(second.year,second.month)[1]
    due = (Decimal(rate)*(days+1-second.day)/days).quantize(Decimal('.01'),rounding=ROUND_HALF_UP)
    return first.isoformat(), second.isoformat(), (second.replace(day=days)+timedelta(days=1)).isoformat(),str(due)

for d, rate, expected in [
    ('2027-01-17',699,('2027-02-17','2027-03-17','2027-04-01','338.23')),
    ('2027-01-31',699,('2027-02-28','2027-03-31','2027-04-01','22.55')),
    ('2028-01-31',69,('2028-02-29','2028-03-31','2028-04-01','2.23')),
    ('2027-12-31',49,('2028-01-31','2028-02-29','2028-03-01','1.69')),
    ('2027-11-01',499,('2027-12-01','2028-01-01','2028-02-01','499.00')),
    ('2027-02-28',69,('2027-03-28','2027-04-28','2027-05-01','6.90'))
]:
    assert period(date.fromisoformat(d),rate) == expected, d
print("Release checks and six calendar examples passed")
