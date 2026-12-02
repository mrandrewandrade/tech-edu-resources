import hashlib
import json
import subprocess
import sys
import tempfile
import unittest
import zipfile
from pathlib import Path

import yaml


ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / "site" / "data" / "mission-catalog.yml"
PACK_CONFIG = ROOT / "site" / "data" / "mission-packs.yml"
PACK_OUTPUT = ROOT / "site" / "assets" / "mission-packs"
BUILD_SCRIPT = ROOT / "scripts" / "build_mission_packs.py"
MANAGER = ROOT / "student-tools" / "tej-mission-manager.py"


class MissionPackTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.catalog = yaml.safe_load(CATALOG.read_text(encoding="utf-8"))
        cls.config = yaml.safe_load(PACK_CONFIG.read_text(encoding="utf-8"))

    def test_pack_references_are_valid(self):
        mission_ids = {mission["id"] for mission in self.catalog["missions"]}
        self.assertEqual(len(mission_ids), len(self.catalog["missions"]))
        pack_ids = set()
        for pack in self.config["packs"]:
            self.assertNotIn(pack["id"], pack_ids)
            pack_ids.add(pack["id"])
            self.assertRegex(pack["version"], r"^\d+\.\d+\.\d+$")
            self.assertTrue(pack["missions"])
            self.assertTrue(set(pack["missions"]).issubset(mission_ids))
        self.assertTrue(any(pack.get("ship_on_device") for pack in self.config["packs"]))

    def test_generated_files_are_current(self):
        result = subprocess.run(
            [sys.executable, str(BUILD_SCRIPT), "--check"],
            cwd=ROOT,
            text=True,
            capture_output=True,
            check=False,
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)

    def test_archives_match_index_and_internal_checksums(self):
        index = json.loads((PACK_OUTPUT / "index.json").read_text(encoding="utf-8"))
        for pack in index["packs"]:
            path = PACK_OUTPUT / pack["file"]
            self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(), pack["sha256"])
            with zipfile.ZipFile(path) as archive:
                manifest = json.loads(archive.read("manifest.json"))
                self.assertEqual(manifest["id"], pack["id"])
                self.assertIn("START-HERE.html", archive.namelist())
                self.assertIn("missions.json", archive.namelist())
                for mission_id in manifest["mission_ids"]:
                    self.assertIn(f"visuals/{mission_id}.svg", archive.namelist())
                for item in manifest["files"]:
                    self.assertEqual(hashlib.sha256(archive.read(item["path"])).hexdigest(), item["sha256"])

    def test_installer_installs_without_admin_or_network(self):
        starter = next(pack for pack in self.config["packs"] if pack.get("ship_on_device"))
        archive = PACK_OUTPUT / f"{starter['id']}-{starter['version']}.zip"
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp) / "missions"
            result = subprocess.run(
                [sys.executable, str(MANAGER), "--root", str(root), "install", str(archive)],
                cwd=ROOT,
                text=True,
                capture_output=True,
                check=False,
            )
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
            installed = root / "packs" / starter["id"] / starter["version"]
            self.assertTrue((installed / "START-HERE.html").is_file())
            self.assertEqual((installed.parent / "CURRENT").read_text(encoding="utf-8").strip(), starter["version"])


if __name__ == "__main__":
    unittest.main()
