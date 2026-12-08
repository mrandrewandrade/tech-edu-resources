import json
import re
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
SCRIPT = SITE / "assets" / "idle-character.js"
STYLE = SITE / "assets" / "idle-character.css"
QUOTES = SITE / "assets" / "about" / "quote-wallpapers" / "quotes.json"
FACES = SITE / "assets" / "about" / "characters" / "faces-128"


class IdleCharacterTests(unittest.TestCase):
    def test_global_quarto_integration(self):
        config = (SITE / "_quarto.yml").read_text(encoding="utf-8")
        loader = (SITE / "includes" / "bs-scripts.html").read_text(encoding="utf-8")
        self.assertIn("assets/idle-character.js", config)
        self.assertIn("assets/idle-character.css", config)
        self.assertIn('"assets/about/characters/faces-128/**"', config)
        self.assertIn('"idle-character.js"', loader)

    def test_every_runtime_quote_is_approved_and_has_a_face(self):
        script = SCRIPT.read_text(encoding="utf-8")
        catalogue = json.loads(QUOTES.read_text(encoding="utf-8"))
        approved_ids = {entry["card_id"] for entry in catalogue["quotes"]}
        runtime_quote_ids = re.findall(
            r'"((?:andrade|cadet|country|dr-andraoid|just-a|mista-drew|mr-a|overclocked)-[a-z0-9-]+)"',
            script,
        )
        self.assertEqual(set(runtime_quote_ids), approved_ids)
        personal_faces = re.findall(r'face: "faces-128/([a-z0-9-]+-face-128x128\.png)"', script)
        self.assertEqual(len(personal_faces), 8)
        for card_id in runtime_quote_ids:
            self.assertIn(card_id, approved_ids)
        for face in personal_faces:
            self.assertTrue((FACES / face).is_file(), face)

        community = re.findall(r'\["(community-[a-z0-9-]+)", "([A-Za-z]+)"\]', script)
        self.assertEqual(len(community), 8)
        community_faces = SITE / "assets" / "about" / "characters" / "faces-idle"
        for slug, _name in community:
            self.assertTrue((community_faces / f"{slug}-face-256x256.png").is_file(), slug)

    def test_global_wisdom_has_complete_source_metadata(self):
        wisdom = json.loads(
            (SITE / "assets" / "idle-character-wisdom.json").read_text(encoding="utf-8")
        )
        self.assertEqual(len(wisdom["quotes"]), 5)
        self.assertNotIn("konkani-value-water", {quote["id"] for quote in wisdom["quotes"]})
        for quote in wisdom["quotes"]:
            for key in ("id", "text", "translation", "language", "sourceLabel", "sourceUrl"):
                self.assertTrue(quote[key], f"{quote['id']} missing {key}")
            self.assertTrue(quote["sourceUrl"].startswith("https://"))

    def test_accessibility_and_suppression_contracts_are_present(self):
        script = SCRIPT.read_text(encoding="utf-8")
        for contract in (
            'aria-live", "polite',
            'aria-label", "Dismiss character thought',
            'dialog[open]',
            'contenteditable=true',
            'visibilitychange',
            'prefers-reduced-motion: reduce',
            '["pointerdown", "pointermove"]',
            'event.key !== "Escape"',
            "maxPerSession: 3",
            "MutationObserver",
            'idleDelay: 15000',
            'quoteDelay: 900',
            'active: "ter-idle-character-active-v1"',
            'dismiss("popup-click")',
        ):
            self.assertIn(contract, script)

        self.assertNotIn("visibleFor", script)
        self.assertNotIn('dismiss("timeout")', script)
        self.assertNotIn('dismiss(event.type)', script)

    def test_face_enters_before_quote_bubble(self):
        style = STYLE.read_text(encoding="utf-8")
        self.assertIn(
            '[data-state="entering"] .ter-idle-character__portrait-wrap', style
        )
        self.assertIn(
            '[data-state="entering"] .ter-idle-character__bubble', style
        )
        self.assertIn("visibility: hidden", style)
        self.assertIn(
            '[data-state="visible"] .ter-idle-character__bubble', style
        )
        self.assertIn("@keyframes ter-idle-face-peek-right", style)
        self.assertIn("@keyframes ter-idle-face-peek-left", style)
        self.assertIn("translateX(calc(100% + 2.5rem))", style)

    def test_english_translation_is_shown_before_original_language(self):
        script = SCRIPT.read_text(encoding="utf-8")
        self.assertIn('(line.translation || line.text)', script)
        self.assertIn('line.language + " · “" + line.text + "”"', script)

    def test_bubble_is_simple_and_does_not_label_character_versions(self):
        script = SCRIPT.read_text(encoding="utf-8")
        style = STYLE.read_text(encoding="utf-8")
        self.assertNotIn("fictional community portrait", script)
        self.assertNotIn("ter-idle-character__attribution", script)
        self.assertNotIn("ter-idle-character__independence", script)
        self.assertIn('source.textContent = "Source"', script)
        self.assertIn("background: #fff", style)
        for loud_colour in ("#082747", "#ffda76", "#d9e8f6", "#b9cde0"):
            self.assertNotIn(loud_colour, style)

    def test_poof_and_mobile_styles_exist(self):
        style = STYLE.read_text(encoding="utf-8")
        self.assertIn('[data-state="poof"]', style)
        self.assertIn("@keyframes ter-idle-face-poof", style)
        self.assertIn("@keyframes ter-idle-particle-poof", style)
        self.assertIn("@media (max-width: 520px)", style)
        self.assertIn("env(safe-area-inset-bottom)", style)


if __name__ == "__main__":
    unittest.main()
