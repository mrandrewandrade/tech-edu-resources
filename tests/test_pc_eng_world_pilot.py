import json
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "site" / "assets" / "pc-eng-world" / "pc-eng-world.json"
SCRIPT = ROOT / "site" / "assets" / "pc-eng-world" / "pc-eng-world.js"
WORLD_ART = ROOT / "site" / "assets" / "pc-eng-world" / "pc-eng-overworld-v2.png"
STAMP_ART = ROOT / "site" / "assets" / "pc-eng-world" / "stamp-forge-inner-world-v1.png"
GAME_FILE = ROOT / "site" / "assets" / "pc-eng-world" / "game-worlds.yml"
PAGE = ROOT / "site" / "learning-worlds" / "pc-eng-pilot.qmd"
REALM_PAGE = ROOT / "site" / "learning-worlds" / "pc-eng-realms.qmd"
FOUNDRY_PAGE = ROOT / "site" / "learning-worlds" / "foundry.qmd"
FOUNDRY_VIDEO = ROOT / "site" / "assets" / "pc-eng-world" / "foundry" / "operation-lasting-impression.mp4"
GENERATOR = ROOT / "scripts" / "build_pc_eng_world.py"
RPG_ROOT = ROOT / "game" / "pc-eng-world-rpgjs"
RPG_PACKAGE = RPG_ROOT / "package.json"
RPG_MAP = RPG_ROOT / "main" / "worlds" / "maps" / "simplemap.tmx"
RPG_FOUNDRY_MAP = RPG_ROOT / "main" / "worlds" / "maps" / "foundry.tmx"
RPG_BUILD = ROOT / "site" / "assets" / "pc-eng-world" / "rpg"


class PcEngWorldPilotTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.payload = json.loads(DATA.read_text(encoding="utf-8"))

    def test_complete_generated_world_exists(self):
        self.assertEqual(4, self.payload["version"])
        self.assertGreaterEqual(self.payload["stats"]["unique_notes"], 250)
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
                self.assertFalse(
                    any(part.startswith("_") for part in Path(step["source"]).parts),
                    step["source"],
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
        self.assertIn("logo-stamp-mission.html", mission["brief"]["assignment"]["href"])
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

    def test_overworld_uses_rpgjs_v4(self):
        package = json.loads(RPG_PACKAGE.read_text(encoding="utf-8"))
        self.assertEqual("4.3.0", package["dependencies"]["@rpgjs/standalone"])
        self.assertEqual("4.3.0", package["dependencies"]["@rpgjs/client"])
        page = PAGE.read_text(encoding="utf-8")
        self.assertIn('data-game-src="../assets/pc-eng-world/rpg/index.html?v=14"', page)
        self.assertIn("searchParams.set('mission', mission)", page)
        self.assertTrue((RPG_BUILD / "index.html").exists())
        vendor_bundles = list((RPG_BUILD / "assets").glob("vendor-*.js"))
        self.assertEqual(1, len(vendor_bundles))
        self.assertGreater(vendor_bundles[0].stat().st_size, 1_000_000)

    def test_rpg_world_has_six_numbered_mission_guides(self):
        tiled_map = RPG_MAP.read_text(encoding="utf-8")
        for event_name in {
            "EV-TRAILHEAD",
            "EV-MEASURE",
            "EV-BREADBOARD",
            "EV-CIRCUITS",
            "EV-LINUX",
            "EV-PROJECT",
            "EV-FOUNDRY-GATE",
        }:
            self.assertIn(f'name="{event_name}"', tiled_map)

        event_source = "\n".join(
            path.read_text(encoding="utf-8")
            for path in (RPG_ROOT / "main" / "events").glob("*.ts")
        )
        for label in {"1 START", "2 MEASURE", "3 BUILD", "4 KVL + KCL", "5 LINUX", "6 PROJECT"}:
            self.assertIn(label, event_source)

    def test_mission_acceptance_calls_a_shuttle_to_the_foundry(self):
        tiled_map = RPG_MAP.read_text(encoding="utf-8")
        game_page = (RPG_ROOT / "index.html").read_text(encoding="utf-8")
        client = (RPG_ROOT / "main" / "client.ts").read_text(encoding="utf-8")
        player = (RPG_ROOT / "main" / "player.ts").read_text(encoding="utf-8")
        self.assertIn('source="[A]Dirt_pipo.tsx"', tiled_map)
        self.assertIn("Begin mission · shuttle to Foundry", game_page)
        self.assertIn("PC ENG LAB SHUTTLE", game_page)
        self.assertIn("data-transport-overlay", game_page)
        self.assertIn("beginMissionTransport", client)
        self.assertIn("pc-eng.transport-mission", client)
        self.assertIn("transportDestination", client)
        self.assertIn("engine.renderer.transitionMode = 0", client)
        self.assertIn("pc-eng.transport-mission", player)
        self.assertIn("player.removeGui('rpg-dialog')", player)
        self.assertIn("changeMap('foundry')", player)
        foundry = (RPG_MAP.parent / "foundry.tmx").read_text(encoding="utf-8")
        self.assertIn('source="[Base]BaseChip_pipo.tsx"', foundry)

    def test_trainers_gate_skills_and_open_mission_routes(self):
        helper = (RPG_ROOT / "main" / "mission-guide.ts").read_text(encoding="utf-8")
        client = (RPG_ROOT / "main" / "client.ts").read_text(encoding="utf-8")
        events = "\n".join(
            path.read_text(encoding="utf-8")
            for path in (RPG_ROOT / "main" / "events").glob("*.ts")
        )
        self.assertIn("mission.prerequisite", helper)
        self.assertIn("Builder Badge", helper)
        self.assertIn("Systems Badge", helper)
        self.assertIn("technology-commons-pc-eng-skills-v1", client)
        self.assertIn("pc-eng.restore-skills", client)
        self.assertIn("pc-eng.set-active-mission", client)
        self.assertIn("URLSearchParams(window.location.search)", client)
        self.assertIn("mission-catalog.json", client)
        self.assertIn("classroom-learning-paths.json", client)
        self.assertIn("pc-eng-realms.html?mission=", events)
        self.assertIn("mapId: 'foundry'", events)

    def test_directed_mode_uses_codes_and_keeps_explore_mode(self):
        client = (RPG_ROOT / "main" / "client.ts").read_text(encoding="utf-8")
        game_page = (RPG_ROOT / "index.html").read_text(encoding="utf-8")
        project_event = (RPG_ROOT / "main" / "events" / "project.ts").read_text(encoding="utf-8")
        self.assertIn("Load a mission code", game_page)
        self.assertIn("data-game-mode>EXPLORE", game_page)
        self.assertIn("DIRECTED MISSION", client)
        self.assertIn("setMissionUrl(null)", client)
        self.assertIn("activeMissionSelection(player)", project_event)

    def test_game_controls_do_not_scroll_the_browser(self):
        config = (RPG_ROOT / "rpg.toml").read_text(encoding="utf-8")
        game_page = (RPG_ROOT / "index.html").read_text(encoding="utf-8")
        wrapper = PAGE.read_text(encoding="utf-8")
        player = (RPG_ROOT / "main" / "player.ts").read_text(encoding="utf-8")
        for binding in {"'i'", "'j'", "'k'", "'l'"}:
            self.assertIn(binding, config)
        for arrow_binding in {"['up'", "['down'", "['left'", "['right'"}:
            self.assertIn(arrow_binding, config)
        self.assertIn("Arrow keys, WASD, or IJKL", game_page)
        self.assertIn("arrow keys may scroll the page", game_page)
        self.assertIn("Enter, Space, or the A button", game_page)
        self.assertIn('id="rpg" tabindex="0"', game_page)
        self.assertIn("event.preventDefault()", game_page)
        self.assertIn("ArrowDown", game_page)
        self.assertIn("arrow keys, WASD, or IJKL", wrapper)
        self.assertIn("document.activeElement === frame", wrapper)
        self.assertIn("Enter, Space, or the A button", player)

    def test_generated_mission_routes_are_connected_to_outer_world(self):
        realm_page = REALM_PAGE.read_text(encoding="utf-8")
        self.assertIn('href="pc-eng-pilot.html"', realm_page)
        self.assertIn("MISSION ROUTES", realm_page)
        self.assertNotIn("INNER REALMS", realm_page)
        self.assertIn("phaser-3.90.0.min.js", realm_page)
        self.assertIn("pc-eng-world.js?v=10", realm_page)

    def test_foundry_connects_game_briefing_route_and_assignment(self):
        page = FOUNDRY_PAGE.read_text(encoding="utf-8")
        tiled_map = RPG_FOUNDRY_MAP.read_text(encoding="utf-8")
        briefing_event = (RPG_ROOT / "main" / "events" / "foundry-briefing.ts").read_text(encoding="utf-8")
        self.assertIn("operation-lasting-impression.mp4", page)
        self.assertIn("logo-stamp-mission.html", page)
        self.assertIn("pc-eng-realms.html?mission=stamp-forge", page)
        self.assertTrue(FOUNDRY_VIDEO.exists())
        self.assertGreater(FOUNDRY_VIDEO.stat().st_size, 1_000_000)
        self.assertIn('name="EV-FOUNDRY-BRIEFING"', tiled_map)
        self.assertIn('name="EV-FOUNDRY-EXIT"', tiled_map)
        self.assertIn("Start the Stamp Forge path", briefing_event)
        self.assertNotIn("Open the Stamp assignment", briefing_event)


if __name__ == "__main__":
    unittest.main()
