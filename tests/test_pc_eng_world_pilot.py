import json
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "site" / "assets" / "pc-eng-world" / "pc-eng-world.json"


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


if __name__ == "__main__":
    unittest.main()
