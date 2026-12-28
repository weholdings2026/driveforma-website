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
