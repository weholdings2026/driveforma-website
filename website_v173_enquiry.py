#!/usr/bin/env python3
"""Apply the reviewed walkthrough form update to the v172 marketing build."""
import argparse
import hashlib
import json
from pathlib import Path
import shutil


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def apply(public, overlay):
    manifest = json.loads((overlay / 'manifest.json').read_text())
    for name, digests in manifest.items():
        if digest(public / name) != digests['before'] or digest(overlay / 'files' / name) != digests['after']:
            raise ValueError(f'Unexpected content for {name}')
    for name in manifest:
        shutil.copyfile(overlay / 'files' / name, public / name)
    print(f'Updated {len(manifest)} walkthrough files.')


if __name__ == '__main__':
    args = argparse.ArgumentParser()
    args.add_argument('--public', type=Path, required=True)
    args.add_argument('--overlay', type=Path, required=True)
    options = args.parse_args()
    apply(options.public, options.overlay)
