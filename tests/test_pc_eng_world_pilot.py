import json
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "site" / "assets" / "pc-eng-world" / "pc-eng-world.json"
SCRIPT = ROOT / "site" / "assets" / "pc-eng-world" / "pc-eng-world.js"
WORLD_ART = ROOT / "site" / "assets" / "pc-eng-world" / "pc-eng-overworld-v2.png"


class PcEngWorldPilotTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.payload = json.loads(DATA.read_text(encoding="utf-8"))

    def test_two_classroom_grounded_missions_exist(self):
        missions = {mission["id"]: mission for mission in self.payload["missions"]}
        self.assertEqual({"stamp-forge", "circuit-foundry"}, set(missions))
        self.assertIn("TAS", missions["stamp-forge"]["course"])
        self.assertIn("TEJ", missions["circuit-foundry"]["course"])

    def test_steps_are_unique_and_link_to_real_site_sources(self):
        seen = set()
        for mission in self.payload["missions"]:
            self.assertGreaterEqual(len(mission["steps"]), 5)
            for step in mission["steps"]:
                self.assertNotIn(step["id"], seen)
                seen.add(step["id"])
                self.assertTrue(step["href"].endswith(".html"))
                source = (ROOT / "site" / "learning-worlds" / step["href"]).resolve()
                self.assertTrue(source.with_suffix(".qmd").exists(), source)

    def test_character_sequence_uses_bible_cast(self):
        characters = self.payload["characters"]
        for expected in {"mr-a", "andraoid", "drew", "crue", "vale"}:
            self.assertIn(expected, characters)
        for mission in self.payload["missions"]:
            self.assertTrue(set(mission["characters"]).issubset(characters))

    def test_previous_classwork_is_part_of_each_route(self):
        missions = {mission["id"]: mission for mission in self.payload["missions"]}
        tas_ids = {step["id"] for step in missions["stamp-forge"]["steps"]}
        tej_ids = {step["id"] for step in missions["circuit-foundry"]["steps"]}
        self.assertTrue({"tas-land-mark", "tas-nameplate", "tas-personal-brand", "tas-animate-logo"}.issubset(tas_ids))
        self.assertTrue({"tej-resistance-lab", "tej-series", "tej-parallel", "tej-linux"}.issubset(tej_ids))
        for mission in missions.values():
            self.assertTrue(all(step.get("phase") for step in mission["steps"]))

    def test_unlocked_route_nodes_open_their_lesson(self):
        script = SCRIPT.read_text(encoding="utf-8")
        self.assertIn("window.location.assign(item.steps[state.selectedStep].href)", script)

    def test_low_poly_overworld_art_is_packaged(self):
        self.assertTrue(WORLD_ART.exists())
        self.assertGreater(WORLD_ART.stat().st_size, 100_000)


if __name__ == "__main__":
    unittest.main()
