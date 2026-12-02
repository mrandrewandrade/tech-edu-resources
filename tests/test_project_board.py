import json
import subprocess
import sys
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / "site" / "learning-worlds" / "project-board.qmd"
CSS = ROOT / "site" / "assets" / "pc-eng-world" / "project-board.css"
JS = ROOT / "site" / "assets" / "pc-eng-world" / "project-board.js"
CATALOGUE = ROOT / "site" / "assets" / "pc-eng-world" / "classroom-learning-paths.json"
MISSION_CATALOGUE = ROOT / "site" / "assets" / "missions" / "mission-catalog.json"
BUILDER = ROOT / "scripts" / "build_classroom_learning_paths.py"


class ProjectBoardTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.payload = json.loads(CATALOGUE.read_text(encoding="utf-8"))
        cls.missions = json.loads(MISSION_CATALOGUE.read_text(encoding="utf-8"))["missions"]

    def test_automation_missions_are_available_to_board_and_game(self):
        missions = {mission["id"]: mission for mission in self.missions}
        self.assertGreaterEqual(len(missions), 70)
        for mission_id in {
            "plant-guardian",
            "elevator-controller",
            "vending-machine",
            "conveyor-sorter",
            "greenhouse-controller",
            "networked-status-board",
        }:
            self.assertIn(mission_id, missions)
            self.assertTrue(missions[mission_id]["game_code"])
            self.assertIn(".html", missions[mission_id]["href"])
        codes = [mission["game_code"] for mission in self.missions]
        self.assertEqual(len(codes), len(set(codes)))

    def test_project_metadata_supports_board_and_map(self):
        self.assertGreaterEqual(len(self.payload["open_missions"]), 8)
        for project in self.payload["open_missions"]:
            with self.subTest(project=project["id"]):
                for field in ("interests", "duration", "duration_band", "difficulty", "project_type", "region", "map"):
                    self.assertIn(field, project)
                self.assertTrue(project["interests"])
                self.assertTrue(0 <= project["map"]["x"] <= 100)
                self.assertTrue(0 <= project["map"]["y"] <= 100)

    def test_board_uses_the_generated_catalogue(self):
        page = PAGE.read_text(encoding="utf-8")
        script = JS.read_text(encoding="utf-8")
        self.assertIn("project-board.css", page)
        self.assertIn("project-board.js", page)
        self.assertIn("classroom-learning-paths.json", script)
        self.assertIn("mission-catalog.json", script)
        self.assertIn("See learning route", script)
        self.assertIn("Mission code", script)
        self.assertIn("Play this route", script)
        self.assertIn("pc-eng-pilot.html?mission=", script)
        self.assertIn("Playable world", page)
        self.assertIn('href="pc-eng-pilot.html"', page)
        self.assertIn("Offline mission packs", page)
        self.assertNotIn("assets/pc-eng-world/rpg/index.html", page)
        self.assertNotIn("Play in world", script)
        self.assertIn("Present your learning portfolio", page)
        self.assertNotIn("project-atlas", page)
        self.assertNotIn("project-map-marker", script)

    def test_board_assets_exist_and_are_not_tiny(self):
        self.assertTrue(CSS.exists())
        self.assertTrue(JS.exists())
        css = CSS.read_text(encoding="utf-8")
        self.assertIn("font-size: 1rem", css)
        self.assertIn("@media (max-width: 720px)", css)

    def test_generated_catalogue_is_current(self):
        result = subprocess.run(
            [sys.executable, str(BUILDER), "--check"],
            cwd=ROOT,
            capture_output=True,
            text=True,
        )
        self.assertEqual(0, result.returncode, result.stderr)


if __name__ == "__main__":
    unittest.main()
