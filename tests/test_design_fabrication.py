from __future__ import annotations

import html
import re
import unittest
import json
import zipfile
from pathlib import Path

import yaml


ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
CURRICULUM = SITE / "design-fabrication"


class DesignFabricationTests(unittest.TestCase):
    def read(self, relative: str) -> str:
        return (SITE / relative).read_text(encoding="utf-8")

    def test_site_source_has_no_em_dashes(self) -> None:
        text_extensions = {
            ".bib", ".css", ".html", ".js", ".json", ".lua", ".md", ".qmd",
            ".scss", ".svg", ".txt", ".xml", ".yaml", ".yml",
        }
        for path in SITE.rglob("*"):
            relative = path.relative_to(SITE)
            if "_site" in relative.parts or ".quarto" in relative.parts:
                continue
            if not path.is_file() or path.suffix.lower() not in text_extensions:
                continue
            with self.subTest(path=path.relative_to(ROOT)):
                self.assertNotIn("\u2014", path.read_text(encoding="utf-8"))

    def test_canonical_curriculum_structure_exists(self) -> None:
        required = [
            "index.qmd",
            "resources/index.qmd",
            "resources/work-in-progress/index.qmd",
            "01-nice-design-process/index.qmd",
            "systems-design-fabrication-track/index.qmd",
            "ai/index.qmd",
            "ai/07-ai-design-audit.qmd",
            "02-digital-design/index.qmd",
            "02-digital-design/06-blender-artistic-3d.qmd",
            "02-digital-design/07-website-ui-ux.qmd",
            "03-laser-cutting/index.qmd",
            "03-laser-cutting/assembly-adhesives-finishing.qmd",
            "03-laser-cutting/holiday-ornament-reindeer.qmd",
            "03-laser-cutting/resources/reverse-engineer-improve.qmd",
            "cad-parametric-modeling/index.qmd",
            "cad-parametric-modeling/introduction-to-cad.qmd",
            "cad-parametric-modeling/phone-holder-design.qmd",
            "hand-tools/index.qmd",
            "hand-tools/tools-machines.qmd",
            "hand-tools/phone-holder.qmd",
            "advanced-making/stamp-faux-enamel-jewellery.qmd",
            "04-3d-printing/index.qmd",
            "04-3d-printing/faux-enamel-pin-jewellery.qmd",
            "tools/index.qmd",
            "tools/tool-organizer-gallery/index.qmd",
            "tools/plate-builder/index.qmd",
            "tools/leg-builder/index.qmd",
            "05-cnc-digital-machining/index.qmd",
            "06-textiles-soft-goods/index.qmd",
            "07-other-fabrication/index.qmd",
            "applications/index.qmd",
            "applications/exploring-technologies/index.qmd",
            "applications/technological-design/index.qmd",
            "applications/manufacturing/index.qmd",
            "applications/construction/index.qmd",
            "applications/transportation/index.qmd",
            "applications/computer-technology/index.qmd",
            "applications/communications-technology/index.qmd",
            "applications/green-industries/index.qmd",
            "applications/hairstyling-aesthetics/index.qmd",
            "applications/hospitality-tourism/index.qmd",
            "applications/health-care/index.qmd",
        ]
        for relative in required:
            self.assertTrue((CURRICULUM / relative).is_file(), relative)

    def test_navigation_is_educator_first(self) -> None:
        config = self.read("_quarto.yml") + self.read("_course-navigation.yml")
        educator = config.index("text: Educator Resources")
        classes = config.index("text: Classes")
        self.assertLess(educator, classes)
        ordered = ["General Slides", "General Materials", "General Design & Fabrication", "Computer Engineering Notes"]
        positions = [config.index(item, educator) for item in ordered]
        self.assertEqual(positions, sorted(positions))
        self.assertNotIn('title: "TAS Notes"', config)

    def test_design_fabrication_sidebar_matches_the_public_collection(self) -> None:
        config = self.read("_course-navigation.yml")
        sidebar_start = config.index('- id: "design-fabrication"')
        sidebar_end = config.index("- id: tas2", sidebar_start)
        sidebar = config[sidebar_start:sidebar_end]
        ordered = [
            'text: "General Design & Fabrication Home"',
            'section: "2. S.O. N.I.C.E. Design Process"',
            'section: "3. Emotions and Visual Communication"',
            'section: "4. Logo Design in Photopea"',
            'section: "5. Logo Animation"',
            'section: "6. Accessible Design"',
            'section: "7. Laser Cutting and Fabrication Tools"',
            'section: "8. Making the Phone Holder"',
            'section: "9. Keychain, Stamps, Then Optional Extensions"',
            'section: "CAD Tools"',
        ]
        positions = [sidebar.index(item) for item in ordered]
        self.assertEqual(positions, sorted(positions))
        self.assertNotIn("Systems Design & Fabrication Track", sidebar)
        self.assertNotIn("Ideas by Technology Area", sidebar)
        self.assertEqual(sidebar.count('section: "CAD Tools"'), 1)
        self.assertNotRegex(sidebar, r'(?m)^        - text: "(?:Fabrication Plate Builder|Laser-Cut Leg & Support Builder|Tool Organizer Gallery)"')

    def test_laser_assembly_lesson_connects_joinery_cleanup_and_finish(self) -> None:
        lesson = self.read("design-fabrication/03-laser-cutting/assembly-adhesives-finishing.qmd")
        for adhesive in ("Wood glue", "White glue", "Epoxy", "Super glue", "Glue stick"):
            self.assertIn(adhesive, lesson)
        for joint in ("Butt joint", "Lap or half-lap", "Tab-and-slot joint", "Finger or box joint", "Japanese joinery"):
            self.assertIn(joint, lesson)
        for tool in ("File or needle file", "Rasp", "Belt sander", "Oscillating spindle sander", "Coping saw"):
            self.assertIn(tool, lesson)
        for design_point in ("surface area", "Sanding and staining wood", "grain direction", "This lesson explains design and material choices"):
            self.assertIn(design_point, lesson)
        self.assertIn("3D-printer build plate", lesson)
        self.assertIn("not for a laser-cutter bed", lesson)

    def test_retired_systems_track_is_not_published(self) -> None:
        config = self.read("_quarto.yml")
        self.assertNotIn("design-fabrication/systems-design-fabrication-track/index.qmd", config)
        landing = self.read("design-fabrication/index.qmd")
        self.assertNotIn("systems-design-fabrication-track/index.qmd", landing)

    def test_nice_create_communicate_and_evaluate_meanings_are_explicit(self) -> None:
        process = self.read("design-fabrication/design-process/index.qmd") + self.read(
            "includes/generated/design-fabrication-design-process-toc.md"
        )
        for heading in (
            "Understand the Situation &amp; Opportunity",
            "Record User Needs",
            "Necessities and Nice-to-Haves",
            "Rank Priorities",
            "Investigate and Inquire",
            "Create and Communicate",
            "Evaluate and Repeat",
        ):
            self.assertIn(heading, process)
        for phrase in (
            "facts, assumptions, and interpretations",
            "non-negotiable constraints",
            "research, observe, measure",
            "make the proposal understandable",
            "turns feedback and test results",
        ):
            self.assertIn(phrase.lower(), process.lower())
        for worksheet in (
            "N.I.C.E. Needs Worksheet",
            "N.I.C.E. Inquiry Worksheet",
            "Communicate Worksheet",
            "Feedback Package",
            "N.I.C.E. Evaluate Worksheet",
            "N.I.C.E. Design Log",
        ):
            self.assertIn(worksheet, process)

    def test_phone_holder_is_one_visual_project_path(self) -> None:
        cad = self.read("design-fabrication/cad-parametric-modeling/introduction-to-cad.qmd")
        design = self.read("design-fabrication/cad-parametric-modeling/phone-holder-design.qmd")
        tools = self.read("design-fabrication/hand-tools/tools-machines.qmd")
        page = self.read("design-fabrication/hand-tools/phone-holder.qmd")
        hub = self.read("design-fabrication/cad-parametric-modeling/index.qmd")
        for concept in ("sketch", "size", "extrude", "assemble", "draw"):
            self.assertIn(concept, cad.lower())
        self.assertEqual(cad.count("<iframe"), 1)
        self.assertEqual(design.count("<iframe"), 4)
        level_4_start = design.index("## Level 4: original or complex holder")
        for video_id in ("bWrPhTa8s-w", "yl0L4jj4adk", "1-SRLHCQ9tA"):
            self.assertLess(design.index(video_id), level_4_start)
        self.assertGreater(design.index("sn3I_HFqoQI"), level_4_start)
        for tool in (
            "hand saw",
            "scroll saw",
            "band saw",
            "drill press",
            "coping saw",
            "edge sander",
            "drum sander",
            "orbital sander",
            "oscillating sander",
        ):
            self.assertIn(tool, tools.lower())
        for phrase in (
            "level 3: simple holder",
            "level 4: original or complex holder",
            "this is **level 4**",
            "westdale",
            "level 4 video",
        ):
            self.assertIn(phrase, design.lower())
        for image in (
            "basic-phone-holder.jpg",
            "two-parts.jpg",
            "two-views.jpg",
            "kermit-bob-ross.jpg",
            "mad-hatter.jpg",
            "cheshire-cat.jpg",
        ):
            self.assertIn(image, design)
        for phrase in (
            "this is not a safety section",
            "does not contain safety information",
            "professional experience and judgement",
        ):
            self.assertIn(phrase, tools.lower())
        for photo in (
            "combination-square-in-use.jpg",
            "band-saw-guarded-hse.jpg",
            "scroll-saw-guarded-osha.jpg",
            "drill-press-clamped-cdc.jpg",
            "coping-saw.jpg",
            "belt-disc-sander.jpg",
            "orbital-sander.jpg",
            "hand-sanding.jpg",
        ):
            self.assertIn(photo, tools)
        for source in ("ccohs.ca", "osha.gov", "worksafebc.com", "cdc.gov"):
            self.assertIn(source, tools.lower())
        for old_photo in ("bandsaw-in-use.jpg", "scroll-saw-in-use.jpg", "drill-press.jpg", "spindle-sander.jpg"):
            self.assertNotIn(old_photo, tools + page + hub)
        self.assertIn("Photo credits", tools)
        self.assertIn("combination-square-in-use.jpg", page)
        self.assertIn("basic-phone-holder.jpg", page)
        for step in ("1. Lay out", "2. Cut the parts", "3. Drill the opening", "4. Cut the slots", "5. Shape the edges", "6. Finish sand", "7. Fit and finish"):
            self.assertIn(step, page)
        for link in ("phone-holder-design.qmd", "introduction-to-cad.qmd", "tools-machines.qmd", "phone-holder.qmd"):
            self.assertIn(link, hub)
        advanced = self.read("design-fabrication/advanced-making/stamp-faux-enamel-jewellery.qmd")
        self.assertIn("https://www.instructables.com/Faux-Stained-Glass-3D-Printed/", advanced)
        self.assertIn("https://www.instructables.com/Turn-3D-Printed-Faux-Enamel-Pins-Into-Unique-Jewel/", advanced)
        self.assertIn("https://www.bbc.com/editorialguidelines/guidance/visually-and-hearing-impaired-audiences", self.read("design-fabrication/accessible-design/index.qmd"))
        self.assertNotIn("1AfDpLSJQtKy7YUMdwL8-BBR81NTv9Ck_cyzQ4pA2Hk4", self.read("design-fabrication/accessible-design/index.qmd"))

    def test_public_pages_do_not_replace_local_safety_instruction(self) -> None:
        landing = self.read("design-fabrication/index.qmd")
        organizer = self.read("design-fabrication/tools/tool-organizer-gallery/index.qmd")
        self.assertNotIn("machine operating procedure", landing.lower())
        self.assertNotIn("machine operating procedure", organizer.lower())
        self.assertIn("Mounting hardware must suit", organizer)

    def test_homepage_prioritizes_reusable_resources(self) -> None:
        home = self.read("index.qmd")
        self.assertLess(home.index("Educator resources"), home.index("Current class slides"))
        self.assertLess(home.index("General Slides"), home.index("General Materials"))
        self.assertIn("design-fabrication/index.qmd", home)

    def test_laser_curriculum_distinguishes_core_from_extensions(self) -> None:
        laser = self.read("design-fabrication/03-laser-cutting/index.qmd")
        for name in ("Current TAS project", "Name + Logo Wood Name Tag", "Learn as the project requires", "Optional and general projects", "Holiday Ornament / Reindeer", "Tool Organizer"):
            self.assertIn(name, laser)
        self.assertIn("not a required TAS project", laser)

    def test_ai_literacy_sequence_is_complete_and_source_grounded(self) -> None:
        ai = self.read("design-fabrication/ai/index.qmd")
        for term in ("define the goal", "limited job", "meaningful versions", "privacy", "copyright", "Last reviewed: October 4, 2026"):
            self.assertIn(term, ai)
        for source in ("unesco.org", "unicef.org", "priv.gc.ca", "edu.gov.on.ca"):
            self.assertIn(source, ai)
        self.assertNotIn("peelschools.org", ai)
        audit = self.read("design-fabrication/ai/07-ai-design-audit.qmd")
        for term in ("flawed answer", "Measure the actual", "authoritative", "Rewrite the prompt", "Compare the two outputs", "AI-use disclosure"):
            self.assertIn(term, audit)

    def test_current_tas_projects_are_prominent_and_original(self) -> None:
        landing = self.read("design-fabrication/index.qmd") + self.read(
            "includes/generated/design-fabrication-toc.md"
        )
        landing = html.unescape(landing)
        for project in (
            "S.O. N.I.C.E. Design Process",
            "Logo Design",
            "Tool Organizer Gallery",
        ):
            self.assertIn(project, landing)
        organizer = self.read("design-fabrication/tools/tool-organizer-gallery/index.qmd")
        for step in ("Measure the real tools", "Make a small fit test", "complete prototype", "record the next revision"):
            self.assertIn(step, organizer)

    def test_digital_design_and_modelling_branches_are_explicit(self) -> None:
        digital = self.read("design-fabrication/02-digital-design/index.qmd")
        for term in ("Pencil2D", "Blender", "Website", "UI/UX"):
            self.assertIn(term, digital)
        modelling = self.read("design-fabrication/04-3d-printing/01-additive-cad.qmd")
        for term in ("Onshape", "parametric", "Blender", "STEP", "STL", "3MF", "editable source"):
            self.assertIn(term, modelling)
        self.assertIn("Mission 1 - basic keychain", modelling)
        blender = self.read("design-fabrication/04-3d-printing/blender-stamp-handle.qmd")
        for term in ("after the stamps", "1.50 in", "watertight", "parametric CAD", "mesh modelling"):
            self.assertIn(term, blender)

    def test_tool_organizer_gallery_preserves_evidence_status(self) -> None:
        gallery = self.read("design-fabrication/tools/tool-organizer-gallery/index.qmd")
        build = self.read("design-fabrication/tools/tool-organizer-gallery/grade-9-knife-holder.qmd")
        for term in ("DESIGN", "BUILD", "FEEDBACK", "REVISION", "French cleat", "Visible inventory", "Clear labels", "Freestanding stability", "Stacking or modularity"):
            self.assertIn(term, gallery)
        for term in ("TIJ1OR-E Knife Holder Design", "Finished prototype photographed", "March 7, 2024", "March 22", "3 in centres", "2 in centres", "Ergonomic spacing", "French-cleat", "Portable as one object", "Stands on its own"):
            self.assertIn(term, build)
        for asset in (
            "grade-9-knife-holder-photo.jpg",
            "grade-9-knife-holder-drawing.png",
            "grade-9-knife-holder-assembly-drawing.pdf",
        ):
            self.assertIn(asset, gallery + build)
            self.assertTrue((SITE / "assets" / "tool-organizer-gallery" / asset).is_file())

    def test_galleries_have_dedicated_pages(self) -> None:
        organizer_index = self.read("design-fabrication/tools/tool-organizer-gallery/index.qmd")
        organizer_build = self.read("design-fabrication/tools/tool-organizer-gallery/grade-9-knife-holder.qmd")
        general = self.read("teaching-materials/index.qmd")
        laser_gallery = self.read("design-fabrication/laser-cutting/gallery.qmd")
        self.assertIn("grade-9-knife-holder.qmd", organizer_index)
        self.assertIn("ter-annotated-build", organizer_build)
        self.assertNotIn("{.columns}", organizer_build)
        self.assertIn("laser-cutting/gallery.qmd", general)
        self.assertIn("Laser-Cut Gallery", laser_gallery)
        self.assertIn("data-laser-grid", laser_gallery)
        self.assertIn("sidebar: design-fabrication", laser_gallery)

    def test_emotions_notes_and_worksheet_are_integrated(self) -> None:
        notes = self.read("design-fabrication/emotions/index.qmd")
        emotion_pages = {
            name: self.read(f"design-fabrication/emotions/{name}.qmd")
            for name in (
                "fear-anxiety",
                "anger",
                "disgust",
                "envy",
                "jealousy",
                "guilt",
                "shame",
                "happiness",
                "love",
                "sadness",
            )
        }
        redirects = {
            name: self.read(f"teaching-materials/emotions/{name}.qmd")
            for name in (
                "fear-anxiety",
                "anger",
                "disgust",
                "envy",
                "jealousy",
                "guilt",
                "shame",
                "happiness",
                "love",
                "sadness",
            )
        }
        hub_redirect = self.read("teaching-materials/emotions/why-we-have-emotions.qmd")
        materials = self.read("teaching-materials/index.qmd")
        slides = self.read("teacher-slides/index.qmd")
        personal_brand = self.read("design-fabrication/logo-design/personal-brand-graphic-photopea.qmd")
        sport_mom = self.read("design-fabrication/logo-design/sport-mom-outline-icons-photopea.qmd")
        course_notes = self.read("data/course-notes.json")
        worksheet_id = "1-wqGI8FIPJ-cW7bpEiIhJqWkCEuuI4CPLDTlg5gm6xM"
        for heading in (
            "They motivate us",
            "They communicate to us",
            "They communicate to others",
            "| Emotion | What it does | What we can do | Brand examples |",
            "What can we do with an emotion?",
        ):
            self.assertIn(heading, notes)
        for phrase in ("Name it to tame it.", "Feel it to heal it."):
            self.assertIn(phrase, notes)
        self.assertIn("Don't let the feed farm you", notes)
        self.assertIn("Turn comparison into a healthy goal.", emotion_pages["envy"])
        for brand in ("Volvo", "Riot Games", "Rolex", "Patagonia", "LEGO", "Sanrio", "Pixar"):
            self.assertIn(brand, notes)
        for name, page in emotion_pages.items():
            self.assertIn(f"({name}.qmd)", notes)
            self.assertIn("What can help", page)
            self.assertIn("Design connection", page)
            self.assertIn("sidebar: design-fabrication", page)
            self.assertIn("(index.qmd)", page)
            self.assertIn("search: false", redirects[name])
            self.assertIn(f"design-fabrication/emotions/{name}.html", redirects[name])
        self.assertIn("sidebar: design-fabrication", notes)
        self.assertIn("search: false", hub_redirect)
        self.assertIn("design-fabrication/emotions/", hub_redirect)
        self.assertIn('"id": "emotions-visual-communication"', course_notes)
        self.assertIn('"hub": "design-fabrication/emotions/index.qmd"', course_notes)
        for source in (notes, materials, slides, personal_brand):
            self.assertIn(worksheet_id, source)
        for source in (materials, slides, personal_brand):
            self.assertIn("emotions/index.qmd", source)
        self.assertIn(f"{worksheet_id}/copy", notes)

        for expected in (
            "Examples with a complete tutorial",
            "All ten cleaned student designs",
            "FULL TUTORIAL",
            "easy-sketch-tracing-vectorpea.qmd",
            "christmas-ornament-cut-score-photopea.qmd#real-example-clean-a-student-reindeer-sketch",
            "sport-mom-outline-icons-photopea.qmd",
        ):
            self.assertIn(expected, personal_brand)
        self.assertEqual(
            personal_brand.count("{.ornament-pair-card .has-tutorial}"),
            3,
        )
        self.assertEqual(personal_brand.count("{.ornament-pair-card}"), 10)
        for number in range(1, 11):
            self.assertIn(
                f"original-sketches/{number:02d}-",
                personal_brand,
            )
        for expected in (
            "Tabler Icons",
            "File > Open & Place",
            "black vector strokes",
            "add raster graphics",
            "03-sport-mom-finished.svg",
            "tabler-outline-icons-3.57.0.zip",
            "5,561 Tabler outline icons",
            "source code beginning with `<svg`",
        ):
            self.assertIn(expected, sport_mom)
        icon_zip = (
            SITE
            / "assets/personal-logo-photopea/student-selected-ornaments"
            / "sport-mom-library-tutorial/tabler-outline-icons-3.57.0.zip"
        )
        with zipfile.ZipFile(icon_zip) as archive:
            svg_names = [name for name in archive.namelist() if name.endswith(".svg")]
            self.assertEqual(len(svg_names), 5561)
            self.assertIn(
                "tabler-outline-icons-3.57.0/TABLER-LICENSE.txt",
                archive.namelist(),
            )

    def test_about_page_links_live_projects_and_tools(self) -> None:
        about = self.read("about.qmd")
        for text in (
            "Projects and tools",
            "https://andrewandrade.ca/sos/",
            "https://andrewandrade.ca/soundboard/",
            "https://andrewandrade.ca/blog/",
            "https://andrewandrade.ca/cv/",
            "https://github.com/mrandrewandrade/sos",
            "https://github.com/mrandrewandrade/soundboard",
        ):
            self.assertIn(text, about)

    def test_laser_gallery_projects_include_files_photos_and_sources(self) -> None:
        gallery = self.read("design-fabrication/laser-cutting/gallery.qmd")
        turkey = self.read("design-fabrication/laser-cutting/turkey.qmd")
        headphones = self.read("design-fabrication/laser-cutting/headphone-stand.qmd")
        lighthouse = self.read("design-fabrication/laser-cutting/port-credit-lighthouse.qmd")
        reindeer = self.read("design-fabrication/laser-cutting/reindeer-outline-kit.qmd")
        for page in ("turkey.qmd", "headphone-stand.qmd", "reindeer-outline-kit.qmd"):
            self.assertIn(page, gallery)
        self.assertIn("bs-laser-feature-card--turkey", gallery)
        laser_css = self.read("assets/laser-cutting.css")
        self.assertIn("object-position: 50% 30%", laser_css)
        self.assertIn("bs-laser-example-photo--left", laser_css)
        self.assertIn("bs-laser-example-photo--right", laser_css)
        for asset in (
            "turkey.svg",
            "turkey-front.jpg",
            "turkey-side.jpg",
            "headphone-stand-3mm-baltic-birch.svg",
        ):
            self.assertTrue((SITE / "assets" / "laser-gallery" / asset).is_file())
        reindeer_dir = SITE / "assets" / "laser-gallery" / "reindeer-outline-kit"
        for asset in (
            "reindeer-outlines-only.svg",
            "reindeer-construction-drawing-original.svg",
            "reindeer-test-cut-examples.webp",
        ):
            self.assertTrue((reindeer_dir / asset).is_file())
        lighthouse_photo = "finished-lighthouse-examples.webp"
        self.assertTrue((SITE / "assets" / "laser-gallery" / "port-credit-lighthouse" / lighthouse_photo).is_file())
        self.assertIn(lighthouse_photo, gallery)
        self.assertIn(lighthouse_photo, lighthouse)
        self.assertIn("reindeer-test-cut-examples.webp", gallery)
        self.assertIn("reindeer-test-cut-examples.webp", reindeer)
        clean_reindeer = (reindeer_dir / "reindeer-outlines-only.svg").read_text(encoding="utf-8")
        self.assertEqual(clean_reindeer.count("<path "), 2)
        self.assertNotIn("<polyline", clean_reindeer)
        self.assertIn("two closed exterior paths only", reindeer)
        self.assertIn("community.glowforge.com/t/thanksgiving-turkey-box/119792", turkey)
        self.assertIn("ragingcomputer.com/2021/06/28/glowforge-cut-headphone-stand-free-download", headphones)
        self.assertIn("not relicensed under the site’s CC BY-SA licence", turkey)
        self.assertIn("not relicensed under the site’s CC BY-SA licence", headphones)
        self.assertNotIn("{.columns}", turkey + headphones)
        self.assertIn("sidebar: design-fabrication", turkey)
        self.assertIn("sidebar: design-fabrication", headphones)

        for name in ("index", "gallery", "turkey", "headphone-stand"):
            redirect = self.read(f"teaching-materials/laser-cutting/{name}.qmd")
            self.assertIn("search: false", redirect)
            self.assertIn("design-fabrication/laser-cutting", redirect)

    def test_curriculum_relevance_is_varied_and_compact(self) -> None:
        main = (CURRICULUM / "index.qmd").read_text(encoding="utf-8")
        self.assertLess(len(main.split()), 300)
        self.assertIn("A concise collection", main)
        self.assertIn("fabrication tools", main)

    def test_curriculum_glossary_metadata_resolves(self) -> None:
        glossary = json.loads(
            (SITE / "assets" / "bs-glossary-lookup.json").read_text(encoding="utf-8")
        )
        canonical = {entry["slug"] for entry in glossary["entries"]}
        integrated_pages = 0
        for page in CURRICULUM.rglob("*.qmd"):
            source = page.read_text(encoding="utf-8")
            if not source.startswith("---\n"):
                continue
            metadata = yaml.safe_load(source.split("---", 2)[1]) or {}
            terms = metadata.get("terms", [])
            highlighted = metadata.get("highlighted-terms", [])
            if terms:
                integrated_pages += 1
            self.assertLessEqual(set(terms), canonical, page)
            self.assertLessEqual(set(highlighted), set(terms), page)
        self.assertGreaterEqual(integrated_pages, 25)

    def test_application_layer_is_cross_process_and_substantial(self) -> None:
        landing = self.read("design-fabrication/applications/index.qmd")
        self.assertIn("The fabrication method is transferable", landing)
        for code in ("TIJ1O", "TDJ2O", "TMJ2O", "TCJ2O", "TTJ2O", "TEJ2O", "TGJ2O", "THJ2O", "TXJ2O", "TFJ2O", "TPJ2O"):
            self.assertIn(code, landing)
        pages = list((CURRICULUM / "applications").glob("*/index.qmd"))
        self.assertEqual(len(pages), 11)
        for page in pages:
            content = page.read_text(encoding="utf-8")
            self.assertGreaterEqual(content.count("ter-project-card"), 3, page)
            for field in ("<dt>Process", "<dt>Skills", "<dt>Material", "<dt>Structural", "<dt>Use boundary", "<dt>Library", "<dt>Lesson", "<dt>Extension"):
                self.assertIn(field, content, (page, field))

    def test_sensitive_application_pages_state_boundaries(self) -> None:
        hair = self.read("design-fabrication/applications/hairstyling-aesthetics/index.qmd").lower()
        hospitality = self.read("design-fabrication/applications/hospitality-tourism/index.qmd").lower()
        health = self.read("design-fabrication/applications/health-care/index.qmd").lower()
        self.assertIn("heat-safe", hair)
        self.assertIn("food-contact", hospitality)
        self.assertIn("not medical devices", health)

    def test_course_code_queries_have_specific_pages(self) -> None:
        expectations = {
            "tool organizer": "design-fabrication/tools/tool-organizer-gallery/index.qmd",
            "logo design": "design-fabrication/logo-design/index.qmd",
            "design process": "design-fabrication/design-process/index.qmd",
            "fabrication plate builder": "design-fabrication/tools/plate-builder/index.qmd",
        }
        for query, relative in expectations.items():
            words = re.findall(r"[a-z0-9]+", query.lower())
            content = self.read(relative).lower()
            self.assertTrue(all(word in content for word in words), (query, relative))

    def test_old_tas_route_is_redirect_only(self) -> None:
        old = self.read("tas2/index.qmd")
        self.assertIn("http-equiv=\"refresh\"", old)
        self.assertIn("rel=\"canonical\"", old)
        self.assertIn("design-fabrication", old)
        self.assertNotIn("TAS Notes", old)

    def test_library_and_curriculum_cross_link(self) -> None:
        library = self.read("design-fabrication/laser-cutting/index.qmd")
        curriculum = self.read("design-fabrication/tools/tool-organizer-gallery/index.qmd")
        self.assertIn("../tools/tool-organizer-gallery/index.qmd", library)
        self.assertIn("../../laser-cutting/gallery.qmd", curriculum)

    def test_nice_teacher_materials_are_distinct_from_student_notes(self) -> None:
        materials = self.read("teaching-materials/nice-design-process/index.qmd")
        general = self.read("teaching-materials/index.qmd")
        slides = self.read("teacher-slides/index.qmd")
        self.assertIn('title: "N.I.C.E. Classroom Materials"', materials)
        self.assertIn("Teacher-facing slides, worksheets, examples, and planning tools", materials)
        self.assertIn("../../design-fabrication/design-process/index.qmd", materials)
        for source in (general, slides):
            self.assertIn("N.I.C.E. Classroom Materials", source)

    def legacy_first_laser_projects_toolkit_is_complete(self) -> None:
        toolkit = self.read("design-fabrication/03-laser-cutting/resources/index.qmd")
        for label in ("Basic Geometry", "Hole", "Slot", "Structure", "Wall + Mounting", "Organizer"):
            self.assertIn(label, toolkit)
        for relative in (
            "design-fabrication/03-laser-cutting/resources/fabrication-planning-worksheet.qmd",
            "design-fabrication/03-laser-cutting/resources/paper-to-inkscape.qmd",
            "design-fabrication/03-laser-cutting/resources/pill-bottle-organizer.qmd",
            "design-fabrication/03-laser-cutting/resources/active-sequence-slides.qmd",
        ):
            self.assertTrue((SITE / relative).is_file(), relative)

        first_project = self.read("design-fabrication/03-laser-cutting/01-name-logo.qmd")
        self.assertIn("pre-cut", first_project)
        self.assertIn("Photopea", first_project)
        self.assertIn("export", first_project.lower())
        self.assertIn("PNG", first_project)
        for detail in (
            "3300 × 1200",
            "75 px",
            "Source Sans 3 Bold",
            "NDRADE",
            "JPG / JPEG",
            "WebP",
            "SVG",
            "0.25 inch safe margin",
            "Student submission checklist",
        ):
            self.assertIn(detail, first_project)
        for screenshot in (
            "01-create-canvas-inches.jpg",
            "02-safe-margin-guides.jpg",
            "03-place-transparent-pngs.jpg",
            "04-add-readable-name.jpg",
            "05-final-layout.jpg",
            "06-export-png.jpg",
            "07-raster-format-guide.svg",
            "08-variation-1-a-andrade.png",
            "09-variation-2-max-readability.png",
            "10-variation-3-aa-ndrade.png",
            "11-variation-3-alignment-check.png",
        ):
            self.assertIn(screenshot, first_project)
            self.assertTrue((SITE / "assets" / "name-tag-photopea" / screenshot).is_file(), screenshot)

        downloads = SITE / "assets" / "name-tag-photopea" / "downloads"
        for student_file in (
            "variation-1-commons-a-andrade.psd",
            "variation-1-commons-a-andrade.png",
            "variation-2-maximum-readability.psd",
            "variation-2-maximum-readability.png",
            "variation-3-thick-aa-ndrade.psd",
            "variation-3-thick-aa-ndrade.png",
            "name-tag-design-pack.zip",
        ):
            self.assertIn(student_file, first_project)
            self.assertTrue((downloads / student_file).is_file(), student_file)
            self.assertGreater((downloads / student_file).stat().st_size, 10_000, student_file)

        for worksheet in (
            "personal-logo-worksheet.pdf",
            "personal-logo-photopea-guide.pdf",
            "name-tag-paper-prototype.pdf",
        ):
            self.assertTrue((SITE / "assets" / "name-tag-photopea" / worksheet).is_file(), worksheet)
            self.assertGreater((SITE / "assets" / "name-tag-photopea" / worksheet).stat().st_size, 10_000, worksheet)

        logo_lesson = self.read("design-fabrication/02-digital-design/03-logos-lettermarks.qmd")
        for detail in (
            "Personal Logo",
            "three different ideas",
            "Vectorize Bitmap",
            "Export As > SVG",
            "personal-logo-worksheet.pdf",
            "personal-logo-photopea-guide.pdf",
            "Bitmap_VS_SVG.svg",
            "photographing or scanning a hand-drawn idea",
            "two or three colours at most",
            "landscape-to-logo.svg",
            "File > Open & Place",
            "Opacity to 30%",
            "Press **U** for a Shape tool",
            "Press **P** for the Pen tool",
            "Press **T** for the Type tool",
            "Ctrl+T",
            "scale-free logo master",
            "1amzmA_uCjCnRD1YX1KIoW8YhIvRrl10hZQvdADdNV8Y",
            "14Tu-Nq394PJ6q7XqGiKx-N0yA6PrIBK4M53pB01OFHw",
            "personal-logo-starting-idea.svg",
            "personal-logo-three-sketches.svg",
            "personal-logo-colour-example.svg",
            "personal-logo-four-tests.svg",
            "personal-logo-file-set.svg",
            "01-photopea-personal-logo.jpg",
            "06-photopea-personal-logo.jpg",
        ):
            self.assertIn(detail, logo_lesson)
        self.assertTrue((SITE / "assets" / "name-tag-photopea" / "landscape-to-logo.svg").is_file())
        for screenshot_number in range(1, 7):
            screenshots = list((SITE / "assets" / "personal-logo-photopea").glob(f"{screenshot_number:02d}-*.jpg"))
            self.assertEqual(len(screenshots), 1, screenshot_number)
            self.assertGreater(screenshots[0].stat().st_size, 10_000, screenshots[0].name)

        for clean_screenshot in (
            "02-safe-margin-guides.jpg",
            "03-place-transparent-pngs.jpg",
            "04-add-readable-name.jpg",
            "05-final-layout.jpg",
            "06-export-png.jpg",
        ):
            self.assertTrue((SITE / "assets" / "name-tag-photopea" / "clean" / clean_screenshot).is_file())
            self.assertIn(f"clean/{clean_screenshot}", first_project)

        organizer = self.read("design-fabrication/03-laser-cutting/resources/pill-bottle-organizer.qmd")
        for design in ("Simple shelf", "Dowel-supported", "Reinforced wall", "Removable wall / bench", "Captured bottle rack"):
            self.assertIn(design, organizer)
        self.assertIn("unverified", organizer)
        self.assertIn("Ideas, not answers", organizer)
        self.assertEqual(organizer.count('class="ter-assembly-card"'), 5)
        self.assertEqual(organizer.count("True-size parts sheet"), 5)
        self.assertEqual(organizer.count("Download parts SVG"), 5)

        for relative in ("exploded.svg", "parts.svg"):
            self.assertGreaterEqual(organizer.count(relative), 10)

        laser_home = self.read("design-fabrication/03-laser-cutting/index.qmd")
        self.assertIn("Open the Tool Organizer Gallery", laser_home)
        self.assertIn("removable-wall-bench-rack/exploded.svg", laser_home)

        nav = self.read("_quarto.yml")
        self.assertIn("Organizer Reference Assemblies", nav)
        self.assertIn("Tool Organizer Gallery", nav)
        self.assertIn("Fabrication Planning Sheet", nav)
        self.assertIn("Fabrication Plate Builder", nav)

    def test_first_laser_projects_toolkit_is_complete(self) -> None:
        landing = self.read("design-fabrication/index.qmd") + self.read(
            "includes/generated/design-fabrication-toc.md"
        )
        landing = html.unescape(landing)
        organizer = self.read("design-fabrication/tools/tool-organizer-gallery/index.qmd")
        logo = self.read("design-fabrication/logo-design/index.qmd")
        nav = self.read("_course-navigation.yml")

        for label in (
            "Fabrication Plate Builder",
            "Laser-Cut Leg & Support Builder",
            "Tool Organizer Gallery",
            "Laser-Cutting Files and Resources",
        ):
            self.assertIn(label, landing)
            self.assertIn(label, nav)
        for tool in ("Photopea", "GIMP", "Adobe Photoshop"):
            self.assertIn(tool, logo)
        self.assertEqual(logo.count("youtube.com/watch"), 4)
        for phrase in (
            "Measure the real tools",
            "Fabrication Plate Builder",
            "Laser-Cut Leg & Support Builder",
            "small fit test",
            "record the next revision",
        ):
            self.assertIn(phrase, organizer)

    def test_reverse_engineering_assignment_is_originality_and_evidence_first(self) -> None:
        assignment = self.read("design-fabrication/03-laser-cutting/resources/reverse-engineer-improve.qmd")
        for quality in ("Faster", "Cheaper", "Better looking", "More ergonomic", "More positive", "More serviceable"):
            self.assertIn(quality, assignment)
        for evidence in ("three attributed references", "decision matrix", "critical-dimension coupon", "before-and-after comparison", "user test", "revision notes"):
            self.assertIn(evidence, assignment)
        for boundary in ("The goal is not to make a copy", "Do not trace product photographs", "Reuse a file only when its licence clearly permits"):
            self.assertIn(boundary, assignment)
        for source in ("etsy.com", "glowforge.com", "instructables.com", "printables.com", "thingiverse.com", "makerworld.com", "onshape.com", "sketchfab.com", "openverse.org", "thenounproject.com"):
            self.assertIn(source, assignment)

        toolkit = self.read("design-fabrication/03-laser-cutting/resources/index.qmd")
        self.assertIn("Good Idea, Better Product", toolkit)
        self.assertIn("reverse-engineer-improve.qmd", toolkit)

    def legacy_free_online_resource_directory_is_broad_and_careful(self) -> None:
        directory = self.read("design-fabrication/resources/work-in-progress/index.qmd")
        for heading in (
            "Find ideas and understand products",
            "Inclusive design, ergonomics, and accessibility",
            "Graphics, images, icons, fonts, and colour",
            "Laser cutting and 2D fabrication",
            "3D CAD and modelling tools",
            "Downloadable 3D models and scans",
            "Electronics, circuits, and physical computing",
            "Websites, UI/UX, and coding",
            "Textiles, patterns, and soft goods",
            "Repair, circular design, and responsible fabrication",
            "CNC and digital machining",
        ):
            self.assertIn(heading, directory)

        links = re.findall(r"https://[^)\s]+", directory)
        domains = {re.sub(r"^www\.", "", link.split("/", 3)[2].lower()) for link in links}
        self.assertGreaterEqual(len(links), 70)
        self.assertGreaterEqual(len(domains), 55)

        for domain in (
            "instructables.com", "ifixit.com", "w3.org", "inkscape.org",
            "openverse.org", "onshape.com", "freecad.org", "printables.com",
            "science.nasa.gov", "si.edu", "kicad.org", "microbit.org",
            "developer.mozilla.org", "freesewing.eu", "inkstitch.org",
            "preciousplastic.com", "linuxcnc.org",
        ):
            self.assertIn(domain, domains)

        for boundary in (
            "Free access is not the same as permission to copy",
            "Free account",
            "Mixed",
            "creator, page title, URL, access date, and licence",
            "Teacher review is required",
            "Online examples are not operating procedures",
            "Work in progress · Research notes · Not fully reviewed",
            "broad initial online research pass",
            "received complete editorial, technical, licensing, accessibility, age-suitability, or classroom review",
            "Entries are leads, not endorsements",
        ):
            self.assertIn(boundary, directory)

        nav = self.read("_quarto.yml")
        self.assertIn("Free Online Resource Directory · Work in Progress", nav)
        self.assertIn("design-fabrication/resources/work-in-progress/index.qmd", nav)

        redirect = self.read("design-fabrication/resources/index.qmd")
        self.assertIn('http-equiv="refresh"', redirect)
        self.assertIn("resources/work-in-progress/", redirect)

        for relative in (
            "design-fabrication/index.qmd",
            "design-fabrication/01-nice-design-process/index.qmd",
            "design-fabrication/02-digital-design/index.qmd",
            "design-fabrication/02-digital-design/07-website-ui-ux.qmd",
            "design-fabrication/03-laser-cutting/resources/index.qmd",
            "design-fabrication/03-laser-cutting/resources/reverse-engineer-improve.qmd",
            "design-fabrication/04-3d-printing/index.qmd",
            "design-fabrication/05-cnc-digital-machining/index.qmd",
            "design-fabrication/06-textiles-soft-goods/index.qmd",
            "design-fabrication/07-other-fabrication/index.qmd",
        ):
            content = self.read(relative)
            self.assertIn("resources/work-in-progress/index.qmd", content, relative)
            self.assertIn("Work in Progress", content, relative)

    def test_draft_resource_directory_is_not_published(self) -> None:
        config = self.read("_quarto.yml")
        landing = self.read("design-fabrication/index.qmd")
        self.assertNotIn("design-fabrication/resources/work-in-progress/index.qmd", config)
        self.assertNotIn("Free Online Resource Directory", config)
        self.assertNotIn("Free Online Resource Directory", landing)

    def test_public_classroom_kit_has_palettes_and_reference_assemblies(self) -> None:
        kit = SITE / "assets" / "laser-library" / "classroom-kit"
        self.assertTrue((kit / "manifest.json").is_file())
        self.assertEqual(len(list((kit / "palettes").glob("*.svg"))), 6)
        assembly = __import__("json").loads((kit / "pill-bottle" / "assemblies.json").read_text(encoding="utf-8"))
        self.assertEqual(len(assembly["designs"]), 5)
        self.assertIn("captured-bottle-rack", assembly["designs"])

    def test_plate_builder_and_calibration_workflow_are_connected(self) -> None:
        builder = self.read("design-fabrication/tools/plate-builder/index.qmd")
        for label in (
            "Rectangle", "Rounded rectangle", "Circle", "Ring", "Staggered grid", "Radial", "Perimeter",
            "Outer diameter", "Ring wall thickness", "Centre and pattern openings", "Add centre or repeated pattern openings", "Circle sizing method",
            "Finished hole diameter", "Pattern arrangement", "Circle-of-centres radius", "Pattern opening:",
            "Corner openings A-D", "Add four labelled corner holes", "Offset measured to", "All corners",
            "Mixed (individual settings)", "Circle diameter", "Rectangle width", "Rectangle length",
            "Shape centre", "Nearest edge of shape",
            "Top left", "Top right", "Bottom right", "Bottom left",
            "Download cut SVG", "Download settings JSON", "Copy share link", "What the downloads contain",
        ):
            self.assertIn(label, builder)
        script = self.read("assets/plate-builder.js")
        for group in ("CUT_OUTER", "CUT_HOLES", "GUIDES"):
            self.assertIn(group, script)
        self.assertIn("cornerLabelsMarkup", script)

        calibration = self.read("design-fabrication/03-laser-cutting/04-material-fit-calibration.qmd")
        for asset in ("material-thickness", "ruler-check", "dimension-verification", "kerf-test", "tab-fit", "slot-fit", "four-fit-series", "hole-fit"):
            self.assertIn(asset, calibration)
        for source in ("support.brmlasers.com", "ponoko.com"):
            self.assertIn(source, calibration)
        self.assertIn("Printable calibration record", calibration)

    def test_left_sidebar_toggle_is_available_on_every_sidebar_page(self) -> None:
        script = self.read("assets/bs-learn.js")
        loader = self.read("includes/bs-scripts.html")
        plate_builder = self.read("design-fabrication/tools/plate-builder/index.qmd")
        self.assertIn("function initializeLeftSidebarToggle()", script)
        self.assertIn('const sidebar = document.getElementById("quarto-sidebar")', script)
        self.assertIn("if (!sidebar)", script)
        self.assertNotIn("if (!learnPage || !sidebar)", script)
        self.assertIn("Show site navigation", script)
        self.assertIn("Hide site navigation", script)
        self.assertIn("Show navigation", script)
        self.assertIn("Hide navigation", script)
        self.assertIn("initializeLeftSidebarToggle();", script)
        self.assertIn('"bs-learn.js": "20261024-2"', loader)
        self.assertNotIn("bs-learn-article", plate_builder)

    def test_leg_builder_and_easel_mechanics_are_connected(self) -> None:
        builder = self.read("design-fabrication/tools/leg-builder/index.qmd")
        for label in (
            "Straight tabbed pair", "Angled tabbed pair", "Triangular side cheeks",
            "Narrow hinged rear strut", "Wide single easel back", "Flat parts to cut",
            "How the selected support is used", "Which reference file do I use?",
            "Interlocking X-base", "Download SVG", "Copy share link",
            "Measured material thickness", "Body length", "Calculated overall height",
            "Body mating slot", "What the dimensions mean",
            'data-unit-button="mm"', 'data-unit-button="in"',
        ):
            self.assertIn(label, builder)
        for source in ("freepatternsarea.com", "nationalartcraft.com", "troteclaser.com", "victocraft.com", "dpmsign.com"):
            self.assertIn(source, builder)
        plate_builder = self.read("design-fabrication/tools/plate-builder/index.qmd")
        self.assertIn('data-unit-button="mm"', plate_builder)
        self.assertIn('data-unit-button="in"', plate_builder)
        script = self.read("assets/leg-builder.js")
        for group in ("CUT_PARTS", "CUT_HOLES", "MATING_SLOTS", "FIT_COUPON", "GUIDES"):
            self.assertIn(group, script)
        mechanics = self.read("design-fabrication/03-laser-cutting/02-make-it-stand.qmd")
        for concept in ("bending moment", "rear kickstand", "support footprint", "cross rail", "pivot"):
            self.assertIn(concept, mechanics)
        for worked_example in ("11 × 4 inch name plate", "two high supports", "one low centre support"):
            self.assertIn(worked_example, mechanics)
        self.assertIn("tools/leg-builder/index.qmd", mechanics)


if __name__ == "__main__":
    unittest.main()
