import unittest
from xml.etree import ElementTree
from zipfile import ZipFile

from scripts.package_logos import ARCHIVE, MARKS, logo_files


class LogoDownloads(unittest.TestCase):
    def test_zip_matches_individual_downloads(self):
        files = dict(logo_files())
        with ZipFile(ARCHIVE) as archive:
            self.assertCountEqual(archive.namelist(), files.keys())
            for name, source in files.items():
                self.assertTrue(archive.read(name) == source.read_bytes(),
                                f'{name} changed. Run python scripts/package_logos.py')

    def test_one_colour_artwork_retains_all_paths(self):
        for logo in ('techedu', 'pcss-eng'):
            with self.subTest(logo=logo):
                colour, mono = [
                    ElementTree.parse(MARKS / (logo + suffix)).findall('{*}path')
                    for suffix in ('.svg', '-one-colour.svg')
                ]
                self.assertTrue(colour)
                self.assertEqual([p.attrib['d'] for p in colour], [p.attrib['d'] for p in mono])
                self.assertEqual(len({p.attrib['fill'] for p in mono}), 1)
