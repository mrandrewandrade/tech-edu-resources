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
            "SCORE - CENTERLINES",
            "image/svg+xml",
            "traceMask",
            "thinMask",
            "traceSkeleton",
            "score-centreline",
        ):
            self.assertIn(marker, script)
        self.assertNotIn("<image", script)
        self.assertNotIn("data:image", script)

    def test_student_page_has_complete_single_line_score_workflow(self) -> None:
        page = (SITE / "design-fabrication/logo-design/easy-sketch-tracing-vectorpea.qmd").read_text(encoding="utf-8")
        self.assertIn("Make a Single-Line Score Ornament from Your Drawing", page)
        self.assertIn("Step 1: Choose a simple drawing", page)
        self.assertIn("Step 7: Name and download the SVG", page)
        self.assertIn("black-white-to-laser-svg.qmd", page)
        self.assertIn("20261210-smith-deer-1.svg", page)
        self.assertIn("13 single-pass blue score lines", page)
        self.assertIn("Score both edges", page)
        screenshots = SITE / "assets/personal-logo-photopea/marker-photo-workflow/deer-score-tutorial"
        self.assertEqual(4, len(list(screenshots.glob("*.png"))))
        example_svg = (screenshots / "20261210-deer-score-1.svg").read_text(encoding="utf-8")
        self.assertIn("SCORE - CENTERLINES", example_svg)
        self.assertEqual(13, example_svg.count('id="score-centreline-'))
        self.assertNotIn("<image", example_svg)

    def test_classroom_page_links_to_tool(self) -> None:
        index = (SITE / "design-fabrication/logo-design/index.qmd").read_text(encoding="utf-8")
        self.assertIn("black-white-to-laser-svg.qmd", index)


if __name__ == "__main__":
    unittest.main()
