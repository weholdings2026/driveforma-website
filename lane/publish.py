"""Package the guide and a separate unlisted workspace for the static site."""
import os
import re
import shutil
import sys
from pathlib import Path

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
                        '<time datetime="2026-12-27">December 27, 2026</time>', 1)
    page = page.replace("across our websites, dealership workspaces and connected services.",
                        "across our websites, Lane service guides, dealership workspaces and connected services.", 1)
    page = page.replace("across its website, automotive sales workspace, dealership accounts and connected services.",
                        "across its website, Lane service guides, automotive sales workspace, dealership accounts and connected services.", 1)
if page.count('id="lane"') != 1 or page.count('href="#lane"') != 1:
    raise SystemExit("Missing or duplicate Lane privacy anchors")
policy.write_text(page, encoding="utf-8")

# Attach the secondary product link to every shared website footer,
# including future pages. Leave embedded demos and HTML fragments alone.
tagline = '<p class="footer-tagline">The automotive sales workspace.</p>'
product_link = """<div class="df-family-lane">
<span>Also by DriveForma</span>
<a href="/lane"><strong>lane<b>.</b></strong> <span>Car service, explained.</span></a>
</div>"""
# One icon and destination set for the Drive and Lane footers.
lane_html = (src / "index.html").read_text(encoding="utf-8")
networks = re.findall(r'<nav [^>]*class="df-links"[^>]*>.*?</nav>', lane_html, re.S)
if len(networks) != 1:
    raise SystemExit("Expected one public Lane social navigation")
social_links = networks[0]
profiles = ('https://www.instagram.com/drive.bydriveforma/', 'https://www.facebook.com/1527896543720871/')
if tuple(re.findall(r'href="([^"]+)"', social_links)) != profiles:
    raise SystemExit("Review the DriveForma social destinations")
product_style = """<style id="df-family-lane-style">
#site-footer .footer-brand .df-links{display:flex;justify-content:flex-start;align-items:center;gap:4px;flex-wrap:wrap;padding:0;margin:10px 0 0 -7px}
#site-footer .footer-brand .df-links a{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:44px;gap:6px;color:#16232c;padding:0 7px;font-size:14px;font-weight:550;letter-spacing:-.015em;line-height:1.3;text-decoration:none;border-radius:10px}
#site-footer .footer-brand .df-links a:is(:hover,:focus-visible){background:#ebe9fa;color:#3c37ad;text-decoration:underline;text-underline-offset:4px}
#site-footer .footer-brand .df-links svg{display:block;width:20px;height:20px;flex:none}
#site-footer .footer-brand .df-family-lane{display:grid;gap:5px;justify-items:start;margin:clamp(16px,1.8vw,26px) 0 0;text-align:left;color:#16232c}
#site-footer .df-family-lane>span{font-size:12px;font-weight:600;line-height:1.4;letter-spacing:.08em;color:#5b666d;text-transform:uppercase}
#site-footer .footer-brand .df-family-lane a{display:inline-flex;align-items:baseline;gap:10px;min-height:44px;padding-block:9px;box-sizing:border-box;text-decoration:none;line-height:1.35;color:inherit;font-size:15px;font-weight:500;letter-spacing:-.015em}
#site-footer .df-family-lane a strong{font:750 26px/1 "Helvetica Neue",Arial,sans-serif;letter-spacing:-.065em}
#site-footer .df-family-lane a b{color:#4b46c8}
#site-footer .footer-brand .df-family-lane a:is(:hover,:focus-visible){color:#4b46c8;text-decoration:underline;text-underline-offset:4px}
</style>"""
footer_pattern = re.compile(r'<footer\b[^>]*\bid="site-footer"[^>]*>.*?</footer>', re.S)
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
    original = footer.group()
    if original.count(tagline) != 1 or html.count("</head>") != 1 or 'class="df-family-lane"' in html:
        raise SystemExit(f"Review product link placement in {name}")
    updated = original.replace(tagline, tagline + "\n" + social_links + "\n" + product_link, 1)
    if any(updated.count(f'href="{profile}"') != 1 for profile in profiles):
        raise SystemExit(f"Expected one link per social network in the footer of {name}")
    if updated.count('href="/lane"') != 1:
        raise SystemExit(f"Expected one Lane link in the footer of {name}")
    html = html[:footer.start()] + updated + html[footer.end():]
    html = html.replace("</head>", product_style + "\n</head>", 1)
    file.write_text(html, encoding="utf-8")
    linked.add(name)
if expected - linked:
    raise SystemExit("Missing Lane footer links in " + ", ".join(sorted(expected - linked)))
print(f"Verified social and Lane links in {len(linked)} DriveForma footers.")
for name in ("brand-assets/drive-product-dark.svg", "brand-assets/driveforma-wordmark-dark.svg", "terms.html"):
    if not (root / name).is_file():
        raise SystemExit("Missing Lane footer asset " + name)

# No directory listing, advisor files or private link in the public guide.
for name in ("index.html", "catalogue.js", "guide.js", "illustrations.js", "guide.css", "mark.svg"):
    copy(name, guide / name)
copy("index.html", legacy / "index.html")

slug = os.environ.get("LANE_WORKSPACE_SLUG", "")
if not slug:
    print("Lane guide only. No workspace configured.")
    sys.exit(0)
if not re.fullmatch("[0-9a-f]{48}", slug):
    raise SystemExit("Invalid workspace path format")
for item in [*guide.iterdir(), legacy / "index.html"]:
    if slug in item.read_text(encoding="utf-8"):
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
