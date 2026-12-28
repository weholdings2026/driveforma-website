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
