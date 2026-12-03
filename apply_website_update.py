#!/usr/bin/env python3
"""Apply the reviewed marketing overlay to the pinned v171 build."""
import argparse
import hashlib
import json
from pathlib import Path
import shutil


def hashes(directory):
    return {
        path.relative_to(directory).as_posix(): hashlib.sha256(path.read_bytes()).hexdigest()
        for path in directory.rglob('*') if path.is_file()
    }


def apply(source, output, release):
    manifest = json.loads((release / 'manifest.json').read_text())
    source_hashes = hashes(source)
    overlays = hashes(release / 'files')
    if source_hashes != manifest['source']:
        raise ValueError('The website source does not match the reviewed v171 snapshot.')
    if overlays != manifest['overlay']:
        raise ValueError('A website update file failed verification.')
    if output.exists():
        raise ValueError('Build output must be a new directory.')
    for name, digest in manifest['published'].items():
        root = release / 'files' if name in overlays else source
        actual = overlays[name] if name in overlays else source_hashes.get(name)
        if digest != actual:
            raise ValueError(f'Unexpected source for {name}')
        dest = output / name
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(root / name, dest)
    if hashes(output) != manifest['published']:
        raise ValueError('The built website does not match the publication manifest.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--source', required=True, type=Path)
    parser.add_argument('--output', required=True, type=Path)
    parser.add_argument('--release', required=True, type=Path)
    args = parser.parse_args()
    apply(args.source, args.output, args.release)
