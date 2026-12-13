import sys
from pathlib import Path

import requests
from upload import IMAGE_PATTERN, validate_cid


def download(ipfs_hash, download_path):
    validate_cid(ipfs_hash)
    response = requests.post(
        'http://127.0.0.1:5001/api/v0/ls', params={'arg': ipfs_hash}, timeout=(10, 60))
    response.raise_for_status()
    folder_contents = response.json()['Objects'][0]['Links']
    destination = Path(download_path)
    destination.mkdir(parents=True, exist_ok=True)

    for item in folder_contents:
        filename = item['Name']
        if not IMAGE_PATTERN.fullmatch(filename):
            raise ValueError('PoI folder contains an unexpected filename')
        with requests.post(
                'http://127.0.0.1:5001/api/v0/cat', params={'arg': item['Hash']},
                stream=True, timeout=(10, 60)) as image:
            image.raise_for_status()
            with (destination / filename).open('wb') as output:
                for chunk in image.iter_content(chunk_size=8192):
                    output.write(chunk)
        print(f'Downloaded {filename} to {destination}')


def main():
    if len(sys.argv) != 3:
        print('Usage: python3 download.py <ipfs_hash> <download_path>')
        return 1
    try:
        download(sys.argv[1], sys.argv[2])
    except (OSError, ValueError, KeyError, requests.RequestException) as error:
        print(f'Download failed: {error}', file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
