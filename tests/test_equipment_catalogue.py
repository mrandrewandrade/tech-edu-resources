from __future__ import annotations

import csv
import subprocess
import sys
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "site" / "data" / "equipment-catalogue.csv"


class EquipmentCatalogueTests(unittest.TestCase):
    def test_catalogue_generator_is_current(self) -> None:
        result = subprocess.run(
            [sys.executable, str(ROOT / "scripts" / "build_equipment_catalogue.py"), "--check"],
            cwd=ROOT,
            text=True,
            capture_output=True,
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)

    def test_public_inventory_does_not_expose_private_tracking_fields(self) -> None:
        with SOURCE.open(encoding="utf-8", newline="") as handle:
            fields = set(csv.DictReader(handle).fieldnames or [])
        for private_field in ("serial_number", "device_id", "storage_location", "student_name"):
            self.assertNotIn(private_field, fields)

    def test_pi_and_beaglebone_routes_are_distinguished(self) -> None:
        page = (ROOT / "site" / "tej3-4" / "capstone" / "equipment-catalogue.qmd").read_text(encoding="utf-8")
        for required in (
            "Physical pin",
            "GPIO17",
            "GPIO27",
            "Do not mix controller pinouts",
            "They do not apply to a BeagleBone or Arduino",
        ):
            self.assertIn(required, page)


if __name__ == "__main__":
    unittest.main()
