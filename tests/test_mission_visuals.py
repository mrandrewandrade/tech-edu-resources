import json
import subprocess
import sys
import unittest
from pathlib import Path

import yaml


ROOT = Path(__file__).resolve().parents[1]
CATALOG_SOURCE = ROOT / "site" / "data" / "mission-catalog.yml"
CATALOG_JSON = ROOT / "site" / "assets" / "missions" / "mission-catalog.json"
VISUALS = ROOT / "site" / "assets" / "missions" / "visuals"
BUILDER = ROOT / "scripts" / "build_mission_visuals.py"
BOARD = ROOT / "site" / "assets" / "pc-eng-world" / "project-board.js"


class MissionVisualTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.source = yaml.safe_load(CATALOG_SOURCE.read_text(encoding="utf-8"))
        cls.manifest = json.loads((VISUALS / "manifest.json").read_text(encoding="utf-8"))
        cls.catalogue = json.loads(CATALOG_JSON.read_text(encoding="utf-8"))

    def test_every_mission_has_a_generated_visual(self):
        mission_ids = {mission["id"] for mission in self.source["missions"]}
        self.assertEqual(mission_ids, set(self.manifest["visuals"]))
        for mission_id, visual in self.manifest["visuals"].items():
            with self.subTest(mission=mission_id):
                self.assertIn(visual["type"], {
                    "schematic",
                    "wiring diagram",
                    "network diagram",
                    "control diagram",
                    "machine diagram",
                    "workflow render",
                    "system diagram",
                })
                path = ROOT / "site" / visual["path"]
                self.assertTrue(path.is_file())
                self.assertGreater(path.stat().st_size, 1000)

    def test_generated_catalogue_exposes_visuals_to_the_board(self):
        for mission in self.catalogue["missions"]:
            with self.subTest(mission=mission["id"]):
                self.assertTrue(mission["diagram"])
                self.assertTrue(mission["diagram_alt"])
                self.assertTrue(mission["diagram_type"])
                self.assertTrue(mission["diagram_caption"])
        board = BOARD.read_text(encoding="utf-8")
        self.assertIn("project.diagram", board)
        self.assertIn('imageMarkup(project, "route")', board)
        self.assertIn("concept diagram", board)

    def test_visuals_are_current(self):
        result = subprocess.run(
            [sys.executable, str(BUILDER), "--check"],
            cwd=ROOT,
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(0, result.returncode, result.stdout + result.stderr)


if __name__ == "__main__":
    unittest.main()
