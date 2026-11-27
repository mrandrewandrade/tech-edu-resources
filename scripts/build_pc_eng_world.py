"""Build the playable PC ENG World from the complete learning graph and YAML game file."""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any

import yaml

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
WORLD_DIR = SITE / "assets" / "pc-eng-world"
SETTINGS = WORLD_DIR / "pc-eng-world-settings.yml"
GAME = WORLD_DIR / "game-worlds.yml"
GRAPH = SITE / "assets" / "learning-map" / "learning-graph.json"
OUTPUT = WORLD_DIR / "pc-eng-world.json"


def read_front_matter(path: Path) -> dict[str, Any]:
    text = path.read_text(encoding="utf-8")
    match = re.match(r"\A---\s*\r?\n(.*?)\r?\n---\s*(?:\r?\n|\Z)", text, re.DOTALL)
    if not match:
        return {}
    data = yaml.safe_load(match.group(1)) or {}
    return data if isinstance(data, dict) else {}


def world_value(value: Any) -> dict[str, Any] | None:
    if isinstance(value, str):
        return {"mission": value}
    return value if isinstance(value, dict) else None


def slug(value: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-") or "note"


def explicit_missions(settings: dict[str, Any]) -> dict[str, dict[str, Any]]:
    grouped: dict[str, list[tuple[Path, dict, dict]]] = {}
    for path in sorted(SITE.rglob("*.qmd")):
        if "_site" in path.parts:
            continue
        metadata = read_front_matter(path)
        world = world_value(metadata.get("learning-world"))
        if world and world.get("enabled", True) and world.get("mission"):
            grouped.setdefault(str(world["mission"]), []).append((path, metadata, world))

    result = {}
    for mission_id, notes in grouped.items():
        definitions = [(path, world["define"]) for path, _, world in notes if world.get("define")]
        if len(definitions) != 1:
            raise ValueError(f"Mission {mission_id!r} needs exactly one define block")
        _, definition = definitions[0]
        steps = []
        for path, metadata, world in notes:
            if not world.get("step", True):
                continue
            source = path.relative_to(SITE).as_posix()
            steps.append({
                "id": str(world.get("id") or slug(f"{mission_id}-{source[:-4]}")),
                "phase": str(world.get("phase") or "Project route"),
                "classroom": str(world.get("classroom") or "Website note"),
                "title": str(world.get("title") or metadata.get("title") or path.stem),
                "description": str(world.get("description") or metadata.get("description") or "Open this mission step."),
                "href": "../" + str(Path(source).with_suffix(".html")).replace("\\", "/"),
                "source": source,
                "order": float(world.get("order", 1000)),
            })
        steps.sort(key=lambda item: (item.pop("order"), item["source"]))
        result[mission_id] = {
            "id": mission_id, "course": str(definition["course"]),
            "title": str(definition["title"]), "landmark": str(definition["landmark"]),
            "summary": str(definition["summary"]), "achievement": str(definition["achievement"]),
            "completion_line": str(definition["completion-line"]),
            "characters": definition.get("characters", settings.get("default_characters", [])),
            "steps": steps, "featured": True,
        }
    return result


def build_payload() -> dict[str, Any]:
    settings = yaml.safe_load(SETTINGS.read_text(encoding="utf-8")) or {}
    game = yaml.safe_load(GAME.read_text(encoding="utf-8")) or {}
    graph = json.loads(GRAPH.read_text(encoding="utf-8"))
    lesson_nodes = [node for node in graph["nodes"] if node["kind"] == "lesson"]
    track_nodes = {node["track"]: node for node in graph["nodes"] if node["kind"] == "track"}
    authored = explicit_missions(settings)
    featured_config = game.get("featured_missions", {})

    courses, missions, represented_sources = [], [], set()
    for course_id, course_config in game.get("courses", {}).items():
        course_regions = []
        for index, region in enumerate(course_config.get("regions", []), start=1):
            track_id = str(region["track"])
            lessons = [node for node in lesson_nodes if node["course"] == course_id and node["track"] == track_id]
            lessons.sort(key=lambda node: (node.get("order", 1000), node.get("sequence_index", 1000), node["source"]))
            steps = []
            for lesson in lessons:
                represented_sources.add(lesson["source"])
                steps.append({
                    "id": lesson["id"], "phase": track_nodes[track_id]["title"], "classroom": "Course note",
                    "title": lesson["title"], "description": lesson["summary"], "href": lesson["href"],
                    "source": lesson["source"],
                })
            mission_id = f"region-{course_id}-{track_id}"
            mission = {
                "id": mission_id, "course_id": course_id, "region_id": track_id,
                "course": course_config["course"], "title": region["title"], "landmark": region["landmark"],
                "summary": track_nodes[track_id]["summary"], "achievement": f"{region['title']} route complete",
                "completion_line": f"{region['title']} is now part of your explored world.",
                "characters": settings.get("default_characters", []),
                "map": {"x": region.get("x", 10 + index * 9), "y": region.get("y", 50)},
                "art": region.get("art"), "steps": steps, "featured": False,
            }
            missions.append(mission)
            course_regions.append({**region, "mission_id": mission_id, "note_count": len(steps)})
        courses.append({"id": course_id, **course_config, "regions": course_regions})

    for mission_id, config in featured_config.items():
        if mission_id not in authored:
            raise ValueError(f"Featured mission {mission_id!r} has no learning-world notes")
        mission = authored[mission_id]
        matching_course = next(course for course in courses if any(r["track"] == config["region"] for r in course["regions"]))
        region = next(r for r in matching_course["regions"] if r["track"] == config["region"])
        mission.update({
            "course_id": matching_course["id"], "region_id": config["region"],
            "title": config.get("title", mission["title"]), "art": config.get("art") or region.get("art"),
            "map": {"x": region.get("x", 50), "y": region.get("y", 50)},
        })
        missions.append(mission)

    graph_sources = {node["source"] for node in lesson_nodes}
    missing = sorted(graph_sources - represented_sources)
    if missing:
        raise ValueError(f"Game YAML does not cover {len(missing)} graph notes; first: {missing[0]}")
    return {
        "version": 3, "generated_from": "all course Quarto notes via learning-graph.json plus game-worlds.yml",
        "storage_key": settings.get("storage_key", "technology-commons-pc-eng-world-v3"),
        "courses": courses, "missions": missions, "characters": settings.get("characters", {}),
        "stats": {"unique_notes": len(represented_sources), "regions": sum(len(c["regions"]) for c in courses)},
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args(argv)
    rendered = json.dumps(build_payload(), indent=2, ensure_ascii=False) + "\n"
    if args.check:
        if not OUTPUT.exists() or OUTPUT.read_text(encoding="utf-8") != rendered:
            print(f"Stale generated file: {OUTPUT.relative_to(ROOT)}", file=sys.stderr)
            return 1
        print("PC ENG World manifest is current.")
        return 0
    OUTPUT.write_text(rendered, encoding="utf-8")
    payload = json.loads(rendered)
    print(f"Built PC ENG World: {payload['stats']['unique_notes']} notes, {payload['stats']['regions']} regions, {len(payload['missions'])} routes")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (OSError, ValueError, KeyError, json.JSONDecodeError, yaml.YAMLError) as exc:
        print(exc, file=sys.stderr)
        raise SystemExit(1)
