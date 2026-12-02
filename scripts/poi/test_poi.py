import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock, patch

import requests
from PIL import Image

from download import download
from job import job
from upload import read_manifest, upload, write_manifest

OLD_CID = 'QmVCXLHShP6NURcHTmHyhvELy2qvWcEjqmMoFMSdHwsg7Y'
NEW_CID = 'QmNwB2TcyszjGFhuA32SJwbEKQuywG6NGhAAAgqEQFzamb'
MEMBER = 'C' * 48
OTHER_MEMBER = 'D' * 48


class PoiTests(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory()
        self.addCleanup(self.temporary.cleanup)
        self.root = Path(self.temporary.name)
        self.folder = self.root / 'images'
        self.folder.mkdir()
        (self.folder / f'{MEMBER}.jpg').write_bytes(b'optimized-image')
        self.manifest = self.root / 'poi.json'
        write_manifest(OLD_CID, self.manifest)
        self.credentials = patch.dict(os.environ, {
            'PINATA_API_KEY': 'unit-test-key', 'PINATA_API_SECRET': 'unit-test-secret'
        })
        self.credentials.start()
        self.addCleanup(self.credentials.stop)
        self.post = patch('requests.post').start()
        self.delete = patch('requests.delete').start()
        self.addCleanup(patch.stopall)
        self.post.return_value = Mock(json=Mock(return_value={'IpfsHash': NEW_CID}))

    def test_success_updates_manifest_atomically_and_keeps_previous_pin(self):
        with patch('upload.os.replace', wraps=os.replace) as replace:
            self.assertEqual(upload(self.folder, self.manifest), NEW_CID)
        self.assertEqual(read_manifest(self.manifest), NEW_CID)
        self.assertEqual(replace.call_count, 1)
        self.assertEqual(Path(replace.call_args.args[0]).parent, self.manifest.parent)
        self.assertEqual(replace.call_args.args[1], self.manifest)
        self.delete.assert_not_called()
        payload = self.post.call_args.kwargs['files']
        image = payload[1][1]
        self.assertEqual(image[0], f'images/{MEMBER}.jpg')
        self.assertTrue(image[1].closed)
        self.assertEqual(list(self.root.glob('.poi-*.json')), [])

    def test_pinata_failure_keeps_published_cid(self):
        for status in (401, 429, 500):
            with self.subTest(status=status):
                self.post.return_value.raise_for_status.side_effect = requests.HTTPError(str(status))
                with self.assertRaises(requests.HTTPError):
                    upload(self.folder, self.manifest)
                self.assertEqual(read_manifest(self.manifest), OLD_CID)
                self.assertTrue(self.post.call_args.kwargs['files'][1][1][1].closed)
        self.delete.assert_not_called()

    def test_timeout_closes_images_and_preserves_manifest(self):
        self.post.side_effect = requests.Timeout('mock timeout')
        with self.assertRaises(requests.Timeout):
            upload(self.folder, self.manifest)
        self.assertTrue(self.post.call_args.kwargs['files'][1][1][1].closed)
        self.assertEqual(read_manifest(self.manifest), OLD_CID)
        self.delete.assert_not_called()

    def test_invalid_pinata_cid_never_replaces_manifest(self):
        for result in ({}, {'IpfsHash': ''}, {'IpfsHash': '../private'}, {'IpfsHash': 3}):
            with self.subTest(result=result):
                self.post.return_value.json.return_value = result
                with self.assertRaises(ValueError):
                    upload(self.folder, self.manifest)
                self.assertEqual(read_manifest(self.manifest), OLD_CID)
        self.delete.assert_not_called()

    def test_failed_manifest_replace_keeps_old_manifest_and_cleans_temp_file(self):
        with patch('upload.os.replace', side_effect=OSError('mock disk error')):
            with self.assertRaises(OSError):
                upload(self.folder, self.manifest)
        self.assertEqual(read_manifest(self.manifest), OLD_CID)
        self.assertEqual(list(self.root.glob('.poi-*.json')), [])
        self.delete.assert_not_called()

    def test_missing_credentials_prevents_upload(self):
        with patch.dict(os.environ, {'PINATA_API_SECRET': ''}):
            with self.assertRaises(ValueError):
                upload(self.folder, self.manifest)
        self.post.assert_not_called()

    def test_private_files_and_empty_folders_are_not_uploaded(self):
        (self.folder / '.env').write_text('private configuration')
        with self.assertRaises(ValueError):
            upload(self.folder, self.manifest)
        (self.folder / '.env').unlink()
        (self.folder / f'{MEMBER}.jpg').unlink()
        with self.assertRaises(ValueError):
            upload(self.folder, self.manifest)
        self.post.assert_not_called()

    def test_failed_download_never_publishes_a_partial_folder(self):
        self.post.return_value.raise_for_status.side_effect = requests.HTTPError('mock IPFS error')
        with self.assertRaises(requests.HTTPError):
            job('unused-image.png', MEMBER, manifest_path=self.manifest)
        self.assertEqual(self.post.call_count, 1)
        self.assertEqual(read_manifest(self.manifest), OLD_CID)
        self.delete.assert_not_called()

    def test_download_rejects_paths_outside_the_image_folder(self):
        self.post.return_value.json.return_value = {
            'Objects': [{'Links': [{'Name': '../private.jpg', 'Hash': OLD_CID}]}]
        }
        with self.assertRaises(ValueError):
            download(OLD_CID, self.folder)
        self.assertEqual(self.post.call_count, 1)
        self.assertFalse((self.root / 'private.jpg').exists())

    def test_job_preserves_existing_images_and_the_source_photo(self):
        source = self.root / 'source.png'
        Image.new('RGB', (8, 8), 'red').save(source)
        original_bytes = source.read_bytes()
        folder_response = Mock(json=Mock(return_value={
            'Objects': [{'Links': [{'Name': f'{OTHER_MEMBER}.jpg', 'Hash': OLD_CID}]}]
        }))
        existing_image = Mock()
        existing_image.iter_content.return_value = [b'existing-photo']
        stream = Mock()
        stream.__enter__ = Mock(return_value=existing_image)
        stream.__exit__ = Mock(return_value=False)
        uploaded = {}

        def post(url, **kwargs):
            if url.endswith('/ls'):
                return folder_response
            if url.endswith('/cat'):
                return stream
            for kind, value in kwargs['files']:
                if kind == 'file':
                    uploaded[value[0]] = value[1].read()
            return Mock(json=Mock(return_value={'IpfsHash': NEW_CID}))

        self.post.side_effect = post
        self.assertEqual(job(source, MEMBER, manifest_path=self.manifest), NEW_CID)
        self.assertEqual(uploaded[f'images/{OTHER_MEMBER}.jpg'], b'existing-photo')
        self.assertTrue(uploaded[f'images/{MEMBER}.jpg'].startswith(b'\xff\xd8'))
        self.assertEqual(source.read_bytes(), original_bytes)
        self.assertEqual(read_manifest(self.manifest), NEW_CID)
        self.delete.assert_not_called()

    def test_existing_member_requires_explicit_force(self):
        def existing_folder(_cid, folder):
            folder.mkdir()
            (folder / f'{MEMBER}.jpg').write_bytes(b'existing-photo')

        with patch('job.download', side_effect=existing_folder):
            with self.assertRaisesRegex(ValueError, 'Use force'):
                job('unused-image.png', MEMBER, manifest_path=self.manifest)
        self.post.assert_not_called()
        self.assertEqual(read_manifest(self.manifest), OLD_CID)

    def test_invalid_member_address_never_starts_download(self):
        with self.assertRaises(ValueError):
            job('unused-image.png', '../private', manifest_path=self.manifest)
        self.post.assert_not_called()


if __name__ == '__main__':
    unittest.main()
