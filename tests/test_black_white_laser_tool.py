from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"


class BlackWhiteLaserToolTests(unittest.TestCase):
    def test_tool_page_and_assets_exist(self) -> None:
        page = SITE / "design-fabrication/logo-design/black-white-to-laser-svg.qmd"
        script = SITE / "assets/black-white-to-laser-svg.js"
        style = SITE / "assets/black-white-to-laser-svg.css"
        self.assertTrue(page.is_file())
        self.assertTrue(script.is_file())
        self.assertTrue(style.is_file())

    def test_svg_export_is_vector_only_and_editable(self) -> None:
        script = (SITE / "assets/black-white-to-laser-svg.js").read_text(encoding="utf-8")
        for marker in (
            "CUT - OUTSIDE",
            "CUT - HOLE",
            "ENGRAVE - ARTWORK",
            "SCORE - OUTLINES",
            "image/svg+xml",
            "traceMask",
        ):
            self.assertIn(marker, script)
        self.assertNotIn("<image", script)
        self.assertNotIn("data:image", script)

    def test_student_page_has_complete_vectorpea_sop(self) -> None:
        page = (SITE / "design-fabrication/logo-design/easy-sketch-tracing-vectorpea.qmd").read_text(encoding="utf-8")
        self.assertIn("SOP: Turn a Hand-Drawn Reindeer into a Laser SVG", page)
        self.assertIn("Step 1: Decide what to keep", page)
        self.assertIn("Step 8: Export the laser SVG", page)
        self.assertIn("Open Vectorpea", page)
        self.assertIn("03-who-dat-football.svg", page)
        self.assertIn("04-sport-mom.svg", page)
        screenshots = SITE / "assets/personal-logo-photopea/student-selected-ornaments/reindeer-vectorpea-sop"
        self.assertEqual(6, len(list(screenshots.glob("*.png"))))

    def test_classroom_page_links_to_tool(self) -> None:
        index = (SITE / "design-fabrication/logo-design/index.qmd").read_text(encoding="utf-8")
        self.assertIn("black-white-to-laser-svg.qmd", index)


if __name__ == "__main__":
    unittest.main()
