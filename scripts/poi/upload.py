import json
import os
import re
import sys
import tempfile
from contextlib import ExitStack
from datetime import datetime
from pathlib import Path

import requests
from dotenv import load_dotenv

SCRIPT_DIR = Path(__file__).resolve().parent
MANIFEST_PATH = SCRIPT_DIR.parent.parent / 'public' / 'poi.json'
CID_PATTERN = re.compile(r'(Qm[1-9A-HJ-NP-Za-km-z]{44}|bafy[a-z2-7]{55})')
IMAGE_PATTERN = re.compile(r'[1-9A-HJ-NP-Za-km-z]{47,48}\.jpg')


def validate_cid(value):
    if not isinstance(value, str) or not CID_PATTERN.fullmatch(value):
        raise ValueError('Expected a PoI folder CID')
    return value


def read_manifest(manifest_path=MANIFEST_PATH):
    with open(manifest_path) as manifest:
        return validate_cid(json.load(manifest).get('folderHash'))


def write_manifest(folder_hash, manifest_path=MANIFEST_PATH):
    validate_cid(folder_hash)
    manifest_path = Path(manifest_path)
    temporary_path = None
    try:
        with tempfile.NamedTemporaryFile(mode='w', dir=manifest_path.parent,
                                         prefix='.poi-', suffix='.json', delete=False) as temporary:
            temporary_path = temporary.name
            json.dump({'folderHash': folder_hash}, temporary, indent=2)
            temporary.write('\n')
        os.replace(temporary_path, manifest_path)
    finally:
        if temporary_path and os.path.exists(temporary_path):
            os.unlink(temporary_path)


def upload_and_pin(folder_path):
    api_key = os.getenv('PINATA_API_KEY')
    api_secret = os.getenv('PINATA_API_SECRET')
    if not api_key or not api_secret:
        raise ValueError('Set PINATA_API_KEY and PINATA_API_SECRET in scripts/poi/.env')

    folder = Path(folder_path).resolve()
    files = sorted(folder.iterdir())
    if not files or any(not IMAGE_PATTERN.fullmatch(file.name) or
                        not file.is_file() or file.is_symlink() for file in files):
        raise ValueError('Upload folder must contain only <member_address>.jpg files')

    metadata = {'name': f'kappa-sigma-mu-poi-{datetime.now():%Y%m%d%H%M%S}'}
    with ExitStack() as stack:
        payload = [('pinataMetadata', (None, json.dumps(metadata)))]
        for file in files:
            payload.append(('file', (f'{folder.name}/{file.name}',
                                     stack.enter_context(file.open('rb')), 'image/jpeg')))
        return requests.post(
            'https://api.pinata.cloud/pinning/pinFileToIPFS',
            files=payload,
            headers={'pinata_api_key': api_key, 'pinata_secret_api_key': api_secret},
            timeout=(10, 120))


def upload(folder_path, manifest_path=MANIFEST_PATH):
    response = upload_and_pin(folder_path)
    response.raise_for_status()
    folder_hash = validate_cid(response.json().get('IpfsHash'))
    write_manifest(folder_hash, manifest_path)
    print(f'Pinned PoI folder: {folder_hash}')
    print(f'Updated {manifest_path}. Review, commit and deploy it to publish the gallery.')
    print('Previous pins are retained for deployed sites and rollback.')
    return folder_hash


def main():
    if len(sys.argv) != 2:
        print('Usage: python3 upload.py <folder_path>')
        return 1
    load_dotenv(SCRIPT_DIR / '.env')
    try:
        upload(sys.argv[1])
    except (OSError, ValueError, requests.RequestException) as error:
        print(f'Upload failed: {error}', file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
