import argparse
import sys
import tempfile
from pathlib import Path

import requests
from dotenv import load_dotenv
from download import download
from rename_and_optimize import resize_image
from upload import IMAGE_PATTERN, MANIFEST_PATH, SCRIPT_DIR, read_manifest, upload


def job(image_path, member_hash, force=False, manifest_path=MANIFEST_PATH):
    filename = f'{member_hash}.jpg'
    if not IMAGE_PATTERN.fullmatch(filename):
        raise ValueError('Expected a member SS58 address, not a path or account index')
    current_hash = read_manifest(manifest_path)
    with tempfile.TemporaryDirectory(prefix='ksm-poi-') as temporary:
        image_folder = Path(temporary) / 'images'
        download(current_hash, image_folder)
        destination = image_folder / filename
        if destination.exists() and not force:
            raise ValueError('This member already has an image. Use force to replace it.')
        resize_image(image_path, destination)
        return upload(image_folder, manifest_path)


def main():
    parser = argparse.ArgumentParser(description='Add a PoI image to the published folder')
    parser.add_argument('image_path')
    parser.add_argument('member_hash')
    parser.add_argument('force', nargs='?', choices=['force'])
    args = parser.parse_args()
    load_dotenv(SCRIPT_DIR / '.env')
    try:
        job(args.image_path, args.member_hash, args.force == 'force')
    except (OSError, ValueError, requests.RequestException) as error:
        print(f'PoI update failed: {error}', file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
