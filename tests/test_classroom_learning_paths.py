import json
import subprocess
import sys
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "site" / "data" / "classroom-learning-paths.yml"
OUTPUT = ROOT / "site" / "assets" / "pc-eng-world" / "classroom-learning-paths.json"
INCLUDE = ROOT / "site" / "includes" / "generated" / "classroom-learning-paths.md"
PAGE = ROOT / "site" / "learning-worlds" / "course-pathways.qmd"
BUILDER = ROOT / "scripts" / "build_classroom_learning_paths.py"


class ClassroomLearningPathTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.payload = json.loads(OUTPUT.read_text(encoding="utf-8"))

    def test_generated_files_are_current(self):
        result = subprocess.run(
            [sys.executable, str(BUILDER), "--check"],
            cwd=ROOT,
            capture_output=True,
            text=True,
        )
        self.assertEqual(0, result.returncode, result.stderr)

    def test_classroom_and_practical_work_are_both_visible(self):
        nodes = {node["id"]: node for node in self.payload["nodes"]}
        self.assertIn("common-name-tag", nodes)
        self.assertEqual("classroom", nodes["common-name-tag"]["kind"])
        self.assertIn("tej-resistance-checkout", nodes)
        self.assertEqual("checkpoint", nodes["tej-resistance-checkout"]["kind"])
        self.assertIn("tej-voltage-checkout", nodes)

    def test_tas_and_tej_sequences_match_the_classroom_shape(self):
        nodes = {node["id"]: node for node in self.payload["nodes"]}
        self.assertEqual(["tas-guided-stamp", "tas-original-logo"], nodes["tas-original-stamp"]["requires"])
        self.assertIn("tej-kvl-kcl", nodes["tej-kirchhoff-matrix"]["requires"])
        self.assertIn("tej-numpy", nodes["tej-kirchhoff-matrix"]["requires"])
        self.assertEqual("tej", nodes["tej-linux-install"]["pathway"])

    def test_open_missions_explain_prerequisites(self):
        missions = {mission["id"]: mission for mission in self.payload["open_missions"]}
        self.assertIn("tej-relay-trainer", missions)
        self.assertTrue({"tej-resistance-checkout", "tej-voltage-checkout", "tej-kvl-kcl"}.issubset(
            missions["tej-relay-trainer"]["requires"]
        ))
        self.assertGreaterEqual(len(missions), 8)

    def test_every_generated_link_points_to_a_real_source(self):
        for node in self.payload["nodes"]:
            for note in node["notes"]:
                self.assertTrue((ROOT / "site" / note["source"]).exists(), note["source"])
        for mission in self.payload["open_missions"]:
            self.assertTrue((ROOT / "site" / mission["source"]).exists(), mission["source"])

    def test_page_uses_generated_pairing(self):
        self.assertTrue(SOURCE.exists())
        self.assertTrue(INCLUDE.exists())
        page = PAGE.read_text(encoding="utf-8")
        self.assertIn("classroom-learning-paths.md", page)
        self.assertIn("Outer world", page)
        self.assertIn("Foundry", page)


if __name__ == "__main__":
    unittest.main()
