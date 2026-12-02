from __future__ import annotations

import unittest
import zipfile
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


class BeagleBoneOfflineKitTests(unittest.TestCase):
    def test_student_zip_is_complete_and_has_no_teacher_rollback(self) -> None:
        archive_path = ROOT / "site" / "assets" / "tej-capstone" / "TEJ-BeagleBone-Offline-Student-Kit.zip"
        with zipfile.ZipFile(archive_path) as archive:
            names = set(archive.namelist())
        prefix = "TEJ-BeagleBone-Offline-Student-Kit/"
        required = {
            prefix + "START-HERE.html",
            prefix + "README.txt",
            prefix + "VERSION.txt",
            prefix + "SHA256SUMS.txt",
            prefix + "verify_offline_kit.py",
            prefix + "python/simulate.py",
            prefix + "python/tests/test_adapters.py",
        }
        self.assertTrue(required.issubset(names))
        self.assertFalse(any("unlock" in name.lower() for name in names))
        self.assertFalse(any("teacher" in name.lower() for name in names))

    def test_teacher_lock_preserves_usb_and_blocks_other_output(self) -> None:
        script = (ROOT / "teacher-resources" / "beaglebone-offline" / "lock-beaglebone-offline.sh").read_text(encoding="utf-8")
        for required in (
            'policy drop',
            '192.168.7.0/24',
            '192.168.6.0/24',
            'rfkill block wifi',
            'hostapd.service',
            '99-tej-student-no-sudo',
            'visudo -cf',
        ):
            self.assertIn(required, script)

    def test_public_page_states_the_offline_boundary(self) -> None:
        page = (ROOT / "site" / "tej3-4" / "capstone" / "platform" / "offline-usb-kit.qmd").read_text(encoding="utf-8")
        for required in (
            "offline-only",
            "Do not join Wi-Fi",
            "plug in Ethernet",
            "phone hotspot",
            "Do not use `apt`, `pip`",
            "BeagleBone USB gadget subnets",
        ):
            self.assertIn(required, page)


if __name__ == "__main__":
    unittest.main()
