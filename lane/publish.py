"""Package the guide and a separate unlisted workspace for the static site."""
import os
import re
import shutil
import sys
from pathlib import Path
from itertools import product
from datetime import datetime, timezone

src = Path(__file__).resolve().parent / "public"
root = Path(sys.argv[1])
guide = root / "lane"
legacy = root / "service"
for folder in (guide, legacy):
    if folder.exists() or folder.with_suffix(".html").exists():
        raise SystemExit("Lane would overwrite an existing route")
    folder.mkdir()

def copy(name, target):
    file = src / name
    if not file.stat().st_size:
        raise SystemExit("Missing required Lane asset")
    shutil.copyfile(file, target)

# Apply the Lane notice to the verified marketing release without changing
# the signed-off source snapshots or renumbering their existing anchors.
policy = root / "privacy.html"
notice = (src.parent / "privacy-section.html").read_text(encoding="utf-8").strip()
page = policy.read_text(encoding="utf-8")

def insert_before(html, marker, content):
    if html.count(marker) != 1:
        raise SystemExit("Review the privacy policy insertion point")
    return html.replace(marker, content + "\n" + marker, 1)

if 'id="lane"' not in page:
    page = insert_before(page, '<li><a href="#purposes">', '<li><a href="#lane">3A. Lane service guides</a></li>')
    page = insert_before(page, '<section class="legal-section" id="purposes"', notice)
    page = page.replace('<time datetime="2026-11-03">November 3, 2026</time>',
                        '<time datetime="2026-12-29">December 29, 2026</time>', 1)
    page = page.replace("across our websites, dealership workspaces and connected services.",
                        "across our websites, Lane service guides, dealership workspaces and connected services.", 1)
    page = page.replace("across its website, automotive sales workspace, dealership accounts and connected services.",
                        "across its website, Lane service guides, automotive sales workspace, dealership accounts and connected services.", 1)
if page.count('id="lane"') != 1 or page.count('href="#lane"') != 1:
    raise SystemExit("Missing or duplicate Lane privacy anchors")
policy.write_text(page, encoding="utf-8")

# Reuse the public footer markup and stylesheet on all Drive pages. Preserve
# page-specific destinations, active-page markers, legal text and account links.
# Give both product footers the same release year without another script.
year = max(2027, datetime.now(timezone.utc).year)
lane_html = (src / "index.html").read_text(encoding="utf-8")
lane_html = lane_html.replace('<p id="ln-copyright">© 2027 DriveForma.', f'<p id="ln-copyright" data-year="{year}">© {year} DriveForma.', 1)
footer_pattern = re.compile(r'<footer\b[^>]*\bid="site-footer"[^>]*>.*?</footer>', re.S)

def single(pattern, html):
    matches = re.findall(pattern, html, re.S)
    if len(matches) != 1:
        raise SystemExit("Review footer template slot: " + pattern)
    return matches[0]

template = single(footer_pattern.pattern, lane_html)
lane_mark = single(r'<a href="/lane" class="ln-brandlink">(.*?)</a>', template)
lane_tagline = single(r'<p id="ln-tagline">(.*?)</p>', template)
primary = single(r'<a href="/lane" class="ln-brandlink">.*?</a>\s*<p id="ln-tagline">.*?</p>', template)
secondary = single(r'<a class="ln-product".*?</a>', template)
nav_slot = single(r'<nav class="ln-explore".*?</nav>', template)
note_slot = single(r'<div id="ln-note".*?</div>', template)
legal_slot = single(r'<nav class="lane-legal".*?</nav>', template)
profiles = ('https://www.instagram.com/drive.bydriveforma/', 'https://www.facebook.com/1527896543720871/')
stylesheet = '<link rel="stylesheet" href="/lane/footer.css">'

def drive_footer(original):
    # The two products swap positions, with the same logos in both places.
    brand = single(r'<a class="footer-product".*?</a>', original).replace('class="footer-product"', 'class="ln-brandlink"')
    tagline = single(r'<p class="footer-tagline">(.*?)</p>', original)
    menu = single(r'<nav class="footer-navigation".*?</nav>', original)
    links = re.findall(r'<a\b[^>]*>.*?</a>', menu, re.S)
    legal = single(r'<nav class="footer-legal-v116".*?</nav>', original)
    notices = re.findall(r'<p class="footer-illustration-note-v38">(.*?)</p>', original, re.S)
    note = '<div class="lane-note">' + ''.join(f'<p>{item}</p>' for item in notices) + '</div>' if notices else ''
    if not links or 'data-app-login' not in menu:
        raise SystemExit("Review Drive footer destinations")
    # Keep the Drive footer's tab order in sync with the single-column mobile layout.
    signature = brand + f'\n<p id="ln-tagline">{tagline}</p>'
    result = template.replace(nav_slot, '').replace(
        primary, signature + '\n</div>\n' + nav_slot + '\n<div class="df-discover">'
    )
    result = result.replace(secondary, f'<a class="ln-product" href="/lane">{lane_mark}<span>{lane_tagline}</span></a>')
    result = result.replace(nav_slot, '<nav class="ln-explore" aria-labelledby="ln-explore">\n<h2 id="ln-explore">Explore</h2>\n' + '\n'.join(links) + '\n</nav>')
    result = result.replace(note_slot, note)
    result = result.replace(legal_slot, legal.replace('class="footer-legal-v116"', 'class="lane-legal"'))
    result = result.replace('href="https://driveforma.ai/" referrerpolicy="no-referrer" target="_blank" rel="noopener noreferrer"', 'href="/" aria-label="DriveForma"')
    if any(result.count(f'href="{url}"') != 1 for url in ('/lane', *profiles)):
        raise SystemExit("Expected exactly one product link and each social network")
    if any(link not in result for link in links) or '>driveforma.ai<' in result:
        raise SystemExit("Check footer destinations")
    return result

expected = {
    "index.html", "ai.html", "marketing.html", "inventory.html", "follow-up.html",
    "teams-dealerships.html", "pricing.html", "walkthrough.html", "privacy.html",
    "terms.html", "404.html",
}
linked = set()
for file in sorted(root.rglob("*.html")):
    html = file.read_text(encoding="utf-8")
    footer = footer_pattern.search(html)
    if not footer:
        continue
    name = file.relative_to(root).as_posix()
    if html.count("</head>") != 1 or stylesheet in html:
        raise SystemExit(f"Review footer styles in {name}")
    updated = drive_footer(footer.group())
    html = html[:footer.start()] + updated + html[footer.end():]
    html = html.replace("/drive-footer-v206.css", "/drive-footer-v207.css")
    html = html.replace("</head>", stylesheet + "\n</head>", 1)
    file.write_text(html, encoding="utf-8")
    linked.add(name)
if expected - linked:
    raise SystemExit("Missing Lane footer links in " + ", ".join(sorted(expected - linked)))
print(f"Verified social and Lane links in {len(linked)} DriveForma footers.")
for name in ("brand-assets/drive-product-dark.svg", "brand-assets/driveforma-wordmark-dark.svg", "font-assets/Manrope-variable.ttf", "terms.html"):
    if not (root / name).is_file():
        raise SystemExit("Missing Lane footer asset " + name)

# No directory listing, advisor files or private link in the public guide.
for name in ("catalogue.js", "guide.js", "illustrations.js", "care.js", "gle53-suv.webp", "market.js", "vin.js", "planner.js", "planner.css", "mazda.js", "lights.js", "care.css", "guide.css", "footer.css", "mark.svg"):
    copy(name, guide / name)
# Download the regional rule sets only on the maintenance planner screen.
schedule_files = ["toyota-ca.js","schedule-jp.js","schedule-eu.js","schedule-us.js","schedule-kr.js"]
(guide / "schedules.js").write_text("\n".join((src / n).read_text(encoding="utf-8") for n in schedule_files), encoding="utf-8")
for folder in (guide, legacy):
    (folder / "index.html").write_text(lane_html, encoding="utf-8")

# Render's static paths are case-sensitive. Only alias the public entry page.
# All assets keep their absolute /lane/ paths. Never copy the advisor folder.
for spelling in product(*[(c, c.upper()) for c in "lane"]):
    name = "".join(spelling)
    if name == "lane":
        continue
    alias = root / name
    if alias.exists() and alias.samefile(guide):  # local case-insensitive volume
        continue
    if alias.exists() or alias.with_suffix(".html").exists():
        raise SystemExit("Lane alias would overwrite " + name)
    alias.mkdir()
    (alias / "index.html").write_text(lane_html, encoding="utf-8")

from vehicles import build as build_vehicles
build_vehicles(guide)
if shutil.which("node"):
    import subprocess
    subprocess.run(["node", str(src.parent / "check-vehicles.cjs"), str(guide / "vehicles.js")], check=True)

slug = os.environ.get("LANE_WORKSPACE_SLUG", "")
if not slug:
    print("Lane guide only. No workspace configured.")
    sys.exit(0)
if not re.fullmatch("[0-9a-f]{48}", slug):
    raise SystemExit("Invalid workspace path format")
for item in [*guide.iterdir(), legacy / "index.html"]:
    if slug.encode("ascii") in item.read_bytes():
        raise SystemExit("Workspace path found in public guide")
template = (src / "advisor.html").read_text(encoding="utf-8")
if template.count("__WORKSPACE__") != 2 or 'content="no-referrer"' not in template or 'content="noindex,nofollow,noarchive"' not in template:
    raise SystemExit("Check advisor assets and privacy settings")
try:
    private = guide / slug
    private.mkdir()
    for name in ("advisor.css", "advisor.js"):
        copy(name, private / name)
    (private / "index.html").write_text(template.replace("__WORKSPACE__", slug), encoding="utf-8")
except OSError:
    raise SystemExit("Could not package the advisor workspace") from None
print("Lane guide and unlisted workspace ready.")
