"""Build PC ENG World from learning-world metadata in Quarto notes.

The generated JSON is deliberately disposable. A note joins a mission by adding
this small front-matter block:

learning-world:
  mission: stamp-forge
  phase: Design missions
  order: 30

One note per mission also contains a ``define`` mapping. That mapping supplies
the overworld name, completion message, map position, and optional mission art.
Titles, descriptions, and lesson URLs always come from the notes themselves.
"""

from __future__ import annotations

import argparse
import json
import posixpath
import re
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Any

import yaml


ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
WORLD_DIR = SITE / "assets" / "pc-eng-world"
SETTINGS = WORLD_DIR / "pc-eng-world-settings.yml"
OUTPUT = WORLD_DIR / "pc-eng-world.json"
LEARNING_WORLDS_DIR = SITE / "learning-worlds"


@dataclass(frozen=True)
class WorldNote:
    source: Path
    metadata: dict[str, Any]
    world: dict[str, Any]


def read_front_matter(path: Path) -> dict[str, Any]:
    text = path.read_text(encoding="utf-8")
    if not text.startswith("---"):
        return {}
    match = re.match(r"\A---\s*\r?\n(.*?)\r?\n---\s*(?:\r?\n|\Z)", text, re.DOTALL)
    if not match:
        raise ValueError(f"Unclosed YAML front matter: {path.relative_to(ROOT)}")
    payload = yaml.safe_load(match.group(1)) or {}
    if not isinstance(payload, dict):
        raise ValueError(f"Front matter must be a mapping: {path.relative_to(ROOT)}")
    return payload


def normalise_world(value: Any) -> dict[str, Any] | None:
    if isinstance(value, str):
        return {"mission": value}
    if isinstance(value, dict):
        return value
    if value is None:
        return None
    raise ValueError("learning-world must be a mission id or mapping")


def discover_notes() -> list[WorldNote]:
    notes: list[WorldNote] = []
    for path in sorted(SITE.rglob("*.qmd")):
        if "_site" in path.parts:
            continue
        metadata = read_front_matter(path)
        world = normalise_world(metadata.get("learning-world"))
        if world and world.get("enabled", True):
            if not world.get("mission"):
                raise ValueError(f"learning-world.mission is required: {path.relative_to(ROOT)}")
            notes.append(WorldNote(path, metadata, world))
    return notes


def slug(value: str) -> str:
    value = re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")
    return value or "lesson"


def html_href(source: Path) -> str:
    relative = posixpath.relpath(source.as_posix(), LEARNING_WORLDS_DIR.as_posix())
    return str(Path(relative).with_suffix(".html")).replace("\\", "/")


def default_phase(source: Path) -> str:
    name = source.parent.name.replace("-", " ").strip()
    return name.title() if name else "Mission route"


def build_step(note: WorldNote) -> dict[str, Any]:
    title = note.world.get("title") or note.metadata.get("title")
    description = note.world.get("description") or note.metadata.get("description")
    if not title or not description:
        raise ValueError(
            f"World notes need title and description: {note.source.relative_to(ROOT)}"
        )
    relative = note.source.relative_to(SITE).as_posix()
    return {
        "id": note.world.get("id") or slug(f"{note.world['mission']}-{relative[:-4]}"),
        "phase": note.world.get("phase") or default_phase(note.source),
        "classroom": str(note.world.get("classroom") or "Website note"),
        "title": str(title),
        "description": str(description),
        "href": html_href(note.source),
        "source": relative,
        "order": float(note.world.get("order", 1000)),
    }


def require_definition(mission_id: str, notes: list[WorldNote]) -> tuple[WorldNote, dict[str, Any]]:
    definitions = [(note, note.world.get("define")) for note in notes if note.world.get("define")]
    if len(definitions) != 1:
        paths = ", ".join(str(note.source.relative_to(ROOT)) for note, _ in definitions) or "none"
        raise ValueError(f"Mission {mission_id!r} needs exactly one define block; found {paths}")
    note, definition = definitions[0]
    if not isinstance(definition, dict):
        raise ValueError(f"learning-world.define must be a mapping: {note.source.relative_to(ROOT)}")
    required = {"course", "title", "landmark", "summary", "achievement", "completion-line"}
    missing = sorted(required - definition.keys())
    if missing:
        raise ValueError(f"Mission {mission_id!r} definition is missing: {', '.join(missing)}")
    return note, definition


def build_payload() -> dict[str, Any]:
    settings = yaml.safe_load(SETTINGS.read_text(encoding="utf-8")) or {}
    notes = discover_notes()
    grouped: dict[str, list[WorldNote]] = {}
    for note in notes:
        grouped.setdefault(str(note.world["mission"]), []).append(note)

    missions = []
    for mission_id, mission_notes in grouped.items():
        definition_note, definition = require_definition(mission_id, mission_notes)
        steps = [build_step(note) for note in mission_notes if note.world.get("step", True)]
        steps.sort(key=lambda item: (item.pop("order"), item["source"]))
        if not steps:
            raise ValueError(f"Mission {mission_id!r} contains no steps")
        mission = {
            "id": mission_id,
            "course": str(definition["course"]),
            "title": str(definition["title"]),
            "landmark": str(definition["landmark"]),
            "summary": str(definition["summary"]),
            "achievement": str(definition["achievement"]),
            "completion_line": str(definition["completion-line"]),
            "characters": definition.get("characters", settings.get("default_characters", [])),
            "map": definition.get("map", {}),
            "art": definition.get("art"),
            "defined_by": definition_note.source.relative_to(SITE).as_posix(),
            "steps": steps,
        }
        missions.append(mission)

    missions.sort(key=lambda item: (float(item["map"].get("order", 1000)), item["id"]))
    return {
        "version": 2,
        "generated_from": "learning-world front matter in site/**/*.qmd",
        "storage_key": settings.get("storage_key", "technology-commons-pc-eng-world"),
        "missions": missions,
        "characters": settings.get("characters", {}),
    }


def serialise(payload: dict[str, Any]) -> str:
    return json.dumps(payload, indent=2, ensure_ascii=False) + "\n"


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Fail when generated JSON is stale")
    args = parser.parse_args(argv)
    rendered = serialise(build_payload())
    if args.check:
        current = OUTPUT.read_text(encoding="utf-8") if OUTPUT.exists() else ""
        if current != rendered:
            print(f"Stale generated file: {OUTPUT.relative_to(ROOT)}", file=sys.stderr)
            return 1
        print("PC ENG World manifest is current.")
        return 0
    OUTPUT.write_text(rendered, encoding="utf-8")
    payload = json.loads(rendered)
    print(f"Built PC ENG World: {len(payload['missions'])} missions, "
          f"{sum(len(mission['steps']) for mission in payload['missions'])} notes")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (OSError, ValueError, yaml.YAMLError) as exc:
        print(exc, file=sys.stderr)
        raise SystemExit(1)
