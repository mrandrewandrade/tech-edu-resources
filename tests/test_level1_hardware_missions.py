from __future__ import annotations

import unittest
from pathlib import Path

import yaml


ROOT = Path(__file__).resolve().parents[1]
PROJECTS = ROOT / "site" / "tej3-4" / "capstone" / "projects"


class LevelOneHardwareMissionTests(unittest.TestCase):
    def test_all_level_one_hardware_pages_use_theory_first_release(self) -> None:
        pages = (
            PROJECTS / "beginner-breadboard-pi-led.qmd",
            PROJECTS / "beaglebone-black-level-1.qmd",
            PROJECTS / "basys3-level-1.qmd",
            PROJECTS / "xbee-series2-level-1.qmd",
        )
        for page_path in pages:
            with self.subTest(page=page_path.name):
                page = page_path.read_text(encoding="utf-8")
                normalized_page = " ".join(page.split())
                for required in (
                    "Theory gate: submit before hardware sign-out",
                    "Hardware release steps",
                    "Submit it in Google Classroom",
                    "after the theory gate passes",
                ):
                    self.assertIn(required, normalized_page)

    def test_mission_catalogue_marks_all_four_as_theory_first_level_one(self) -> None:
        source = ROOT / "site" / "data" / "mission-catalog.yml"
        data = yaml.safe_load(source.read_text(encoding="utf-8"))
        missions = {mission["id"]: mission for mission in data["missions"]}
        for mission_id in (
            "beginner-breadboard-pi-led",
            "beaglebone-offline-usb",
            "basys3-switch-led",
            "xbee-series2-serial",
        ):
            with self.subTest(mission=mission_id):
                self.assertEqual(missions[mission_id]["level"], 1)
                self.assertEqual(missions[mission_id]["readiness"], "theory_first")

    def test_pi_gate_has_a_source_model_and_physical_pin_map(self) -> None:
        page = (PROJECTS / "beginner-breadboard-pi-led.qmd").read_text(encoding="utf-8")
        for required in (
            "ideal 3.3 V source",
            "physical pin 1",
            "physical pin 6",
            "pi-led-theory-example.svg",
        ):
            self.assertIn(required, page)

    def test_xbee_page_names_the_exact_matched_pair(self) -> None:
        page = (PROJECTS / "xbee-series2-level-1.qmd").read_text(encoding="utf-8")
        for required in (
            "XB24-Z7PIT-004",
            "SparkFun XBee Explorer Dongle",
            "USB serial",
            "Zigbee wireless",
        ):
            self.assertIn(required, page)


if __name__ == "__main__":
    unittest.main()
