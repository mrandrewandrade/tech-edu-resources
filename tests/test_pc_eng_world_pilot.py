import json
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "site" / "assets" / "pc-eng-world" / "pc-eng-world.json"
SCRIPT = ROOT / "site" / "assets" / "pc-eng-world" / "pc-eng-world.js"
WORLD_ART = ROOT / "site" / "assets" / "pc-eng-world" / "pc-eng-overworld-v2.png"
STAMP_ART = ROOT / "site" / "assets" / "pc-eng-world" / "stamp-forge-inner-world-v1.png"
GAME_FILE = ROOT / "site" / "assets" / "pc-eng-world" / "game-worlds.yml"
PHASER = ROOT / "site" / "assets" / "pc-eng-world" / "vendor" / "phaser-3.90.0.min.js"
PAGE = ROOT / "site" / "learning-worlds" / "pc-eng-pilot.qmd"
GENERATOR = ROOT / "scripts" / "build_pc_eng_world.py"


class PcEngWorldPilotTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.payload = json.loads(DATA.read_text(encoding="utf-8"))

    def test_complete_generated_world_exists(self):
        self.assertEqual(4, self.payload["version"])
        self.assertEqual(250, self.payload["stats"]["unique_notes"])
        self.assertEqual(6, self.payload["stats"]["regions"])
        self.assertEqual("PC ENG World", self.payload["world"]["title"])
        self.assertNotIn("courses", self.payload)
        missions = {mission["id"]: mission for mission in self.payload["missions"]}
        self.assertIn("stamp-forge", missions)
        self.assertIn("circuit-foundry", missions)
        self.assertEqual("PC ENG World", missions["stamp-forge"]["course"])
        self.assertEqual("PC ENG World", missions["circuit-foundry"]["course"])

    def test_steps_are_unique_and_link_to_real_site_sources(self):
        for mission in self.payload["missions"]:
            seen = set()
            self.assertGreaterEqual(len(mission["steps"]), 1)
            for step in mission["steps"]:
                self.assertNotIn(step["id"], seen)
                seen.add(step["id"])
                self.assertTrue(step["href"].endswith(".html"))
                source = (ROOT / "site" / "learning-worlds" / step["href"]).resolve()
                self.assertTrue(source.with_suffix(".qmd").exists(), source)
                self.assertEqual(
                    (ROOT / "site" / step["source"]).resolve(),
                    source.with_suffix(".qmd"),
                )

    def test_character_sequence_uses_bible_cast(self):
        characters = self.payload["characters"]
        for expected in {"mr-a", "andraoid", "drew", "crue", "vale"}:
            self.assertIn(expected, characters)
        for mission in self.payload["missions"]:
            self.assertTrue(set(mission["characters"]).issubset(characters))

    def test_previous_classwork_is_part_of_each_route(self):
        missions = {mission["id"]: mission for mission in self.payload["missions"]}
        tas_sources = {step["source"] for step in missions["stamp-forge"]["steps"]}
        tej_sources = {step["source"] for step in missions["circuit-foundry"]["steps"]}
        self.assertTrue({
            "design-fabrication/logo-design/index.qmd",
            "design-fabrication/logo-design/nameplate-text-photopea.qmd",
            "design-fabrication/logo-design/personal-brand-graphic-photopea.qmd",
            "design-fabrication/02-digital-design/animate-your-logo.qmd",
        }.issubset(tas_sources))
        self.assertTrue({
            "tej3-4/circuits/hands-on-circuit-stations.qmd",
            "tej3-4/circuits/series-circuits.qmd",
            "tej3-4/circuits/parallel-circuits.qmd",
            "tej3-4/linux-operating-systems/index.qmd",
        }.issubset(tej_sources))
        for mission in missions.values():
            self.assertTrue(all(step.get("phase") for step in mission["steps"]))

    def test_stamp_forge_has_approved_inner_world_art(self):
        mission = next(item for item in self.payload["missions"] if item["id"] == "stamp-forge")
        self.assertIn("stamp-forge-inner-world-v1.png", mission["art"]["src"])
        art = (ROOT / "site" / "learning-worlds" / mission["art"]["src"]).resolve()
        self.assertTrue(art.exists(), art)
        self.assertEqual(STAMP_ART.resolve(), art)

    def test_manifest_is_built_by_a_checked_in_generator(self):
        self.assertTrue(GENERATOR.exists())
        self.assertTrue(GAME_FILE.exists())
        script = GENERATOR.read_text(encoding="utf-8")
        self.assertIn("learning-graph.json", script)
        self.assertIn("game-worlds.yml", script)

    def test_unlocked_route_nodes_open_their_lesson(self):
        script = SCRIPT.read_text(encoding="utf-8")
        self.assertIn('href="${text(step.href)}"', script)
        self.assertIn('get("mission")', script)

    def test_low_poly_overworld_art_is_packaged(self):
        self.assertTrue(WORLD_ART.exists())
        self.assertGreater(WORLD_ART.stat().st_size, 100_000)

    def test_overworld_uses_vendored_game_engine(self):
        self.assertTrue(PHASER.exists())
        self.assertGreater(PHASER.stat().st_size, 500_000)
        page = PAGE.read_text(encoding="utf-8")
        script = SCRIPT.read_text(encoding="utf-8")
        self.assertIn("phaser-3.90.0.min.js", page)
        self.assertIn("new Phaser.Game", script)
        self.assertIn("Phaser.Scale.RESIZE", script)


if __name__ == "__main__":
    unittest.main()
