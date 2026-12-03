#!/usr/bin/env python3
"""Replace retired files at paths retained by the static host."""
import argparse
from base64 import b64decode
from html import escape
import json
from pathlib import Path

SUCCESSORS = {
    'home-marketing-simple-v131.html': ('/', 'DriveForma homepage'),
    'home-video-preview.html': ('/', 'DriveForma homepage'),
    'marketing-concept-v130.html': ('/marketing.html', 'Vehicle marketing'),
    'native-marketing-answers-v143.fragment.html': ('/marketing.html#marketing-questions', 'Marketing questions'),
    'native-marketing-workflow-v143.fragment.html': ('/marketing.html#publishing-workflow', 'Publishing workflow'),
    'video-preview/index.html': ('/', 'DriveForma homepage'),
    'walkthrough-video-preview.html': ('/walkthrough.html', 'Book a walkthrough'),
}
JAVASCRIPT = (
    'followup-v94.js', 'marketing-social-v60.js', 'marketing-workflow-v57.js',
)
SYMBOLS = (
    'revision-assets-v58/carfax/carfax-logo-view-report.svg',
    'revision-assets-v58/carfax/carfax-no-reported-accidents.svg',
    'revision-assets-v58/carfax/carfax-one-owner.svg',
)
OLD_POSTER = 'video-preview/driveforma-homepage-bentley-poster.webp'
OLD_VIDEO = 'video-preview/driveforma-homepage-bentley.mp4'


def moved(destination, title):
    url = escape(destination, quote=True)
    label = escape(title)
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,follow">
<meta http-equiv="refresh" content="0;url={url}">
<title>{label} | DriveForma</title>
</head>
<body><main><p>Find this example on the current DriveForma website.</p><p><a href="{url}">{label}</a></p></main></body>
</html>
'''.encode('utf-8')


def replacements():
    files = {path: moved(*target) for path, target in SUCCESSORS.items()}
    files.update({path: b'/* Retired DriveForma website example. */\n' for path in JAVASCRIPT})
    files.update({path: b'<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>\n' for path in SYMBOLS})
    files[OLD_POSTER] = b64decode('UklGRhoAAABXRUJQVlA4TA0AAAAvAAAAEAcQERGIiP4HAA==')
    # An ISO media file with no tracks cannot replay the superseded clip.
    files[OLD_VIDEO] = b'\x00\x00\x00\x18ftypisom\x00\x00\x00\x00isommp42'
    return files


def retire(output, manifest_path):
    manifest = json.loads(manifest_path.read_text())
    removed = manifest['source'].keys() - manifest['published'].keys()
    files = replacements()
    if removed != files.keys():
        raise ValueError('Retirement responses must cover exactly the paths removed from the website.')
    for name, payload in files.items():
        dest = output / name
        if dest.exists():
            raise ValueError(f'Retirement would overwrite an active website path: {name}')
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(payload)
    print(f'{len(files)} legacy website paths replaced with redirects or inert files.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--output', required=True, type=Path)
    parser.add_argument('--manifest', required=True, type=Path)
    parsed = parser.parse_args()
    retire(parsed.output, parsed.manifest)
