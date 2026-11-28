"""Build the teacher-authored Classroom-to-notes pathways used by the site and game."""

from __future__ import annotations

import argparse
import html
import json
import sys
from pathlib import Path
from typing import Any

import yaml

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
SOURCE = SITE / "data" / "classroom-learning-paths.yml"
JSON_OUTPUT = SITE / "assets" / "pc-eng-world" / "classroom-learning-paths.json"
INCLUDE_OUTPUT = SITE / "includes" / "generated" / "classroom-learning-paths.md"


def page_href(source: str) -> str:
    return "../" + str(Path(source).with_suffix(".html")).replace("\\", "/")


def load_catalogue() -> dict[str, Any]:
    data = yaml.safe_load(SOURCE.read_text(encoding="utf-8")) or {}
    if not isinstance(data, dict):
        raise ValueError("Classroom learning paths must be a YAML mapping")
    return data


def validate_and_build(data: dict[str, Any]) -> dict[str, Any]:
    nodes: list[dict[str, Any]] = []
    node_ids: set[str] = set()

    def add_nodes(items: list[dict[str, Any]], pathway: str, strand: str) -> None:
        for item in items:
            node_id = str(item["id"])
            if node_id in node_ids:
                raise ValueError(f"Duplicate learning-path ID: {node_id}")
            node_ids.add(node_id)
            notes = []
            for source in item.get("notes", []):
                note_path = SITE / source
                if not note_path.exists():
                    raise ValueError(f"Missing note for {node_id}: {source}")
                notes.append({"source": source, "href": page_href(source)})
            nodes.append({
                **item,
                "pathway": pathway,
                "strand": strand,
                "notes": notes,
                "requires": [str(value) for value in item.get("requires", [])],
            })

    shared = data.get("shared", {})
    add_nodes(shared.get("nodes", []), "shared", "shared")
    for pathway_id, pathway in data.get("pathways", {}).items():
        for strand in pathway.get("strands", []):
            add_nodes(strand.get("nodes", []), str(pathway_id), str(strand["id"]))

    missions = []
    mission_ids: set[str] = set()
    for mission in data.get("open_missions", []):
        mission_id = str(mission["id"])
        if mission_id in node_ids or mission_id in mission_ids:
            raise ValueError(f"Duplicate mission ID: {mission_id}")
        mission_ids.add(mission_id)
        source = str(mission["href"])
        if not (SITE / source).exists():
            raise ValueError(f"Missing mission page for {mission_id}: {source}")
        missions.append({
            **mission,
            "source": source,
            "href": page_href(source),
            "requires": [str(value) for value in mission.get("requires", [])],
        })

    known_ids = node_ids | mission_ids
    for item in [*nodes, *missions]:
        for requirement in item.get("requires", []):
            if requirement not in known_ids:
                raise ValueError(f"Unknown prerequisite {requirement!r} in {item['id']!r}")

    return {
        "version": int(data.get("version", 1)),
        "reviewed_from_classroom": str(data.get("reviewed_from_classroom", "")),
        "shared": shared,
        "pathways": data.get("pathways", {}),
        "nodes": nodes,
        "open_missions": missions,
        "stats": {
            "classroom_items": sum(node.get("kind") != "checkpoint" for node in nodes),
            "practical_checkpoints": sum(node.get("kind") == "checkpoint" for node in nodes),
            "paired_note_links": sum(len(node["notes"]) for node in nodes),
            "open_missions": len(missions),
        },
    }


def esc(value: Any) -> str:
    return html.escape(str(value), quote=True)


def render_node(node: dict[str, Any], titles: dict[str, str]) -> str:
    kind = str(node.get("kind", "lesson"))
    note_links = "".join(
        f'<a href="{esc(note["href"])}">Open paired note</a>' for note in node["notes"]
    ) or '<span class="pathway-source pathway-source--classroom">Classroom activity</span>'
    requirements = ""
    if node.get("requires"):
        labels = ", ".join(esc(titles[value]) for value in node["requires"])
        requirements = f'<p class="pathway-requires"><strong>Builds on:</strong> {labels}</p>'
    return (
        f'<article class="pathway-node pathway-node--{esc(kind)}" id="{esc(node["id"])}">'
        f'<div class="pathway-node-top"><span class="pathway-kind">{esc(kind.replace("-", " "))}</span>'
        f'<span class="pathway-classroom">{esc(node["classroom"])}</span></div>'
        f'<h4>{esc(node["title"])}</h4><p>{esc(node["summary"])}</p>{requirements}'
        f'<div class="pathway-links">{note_links}</div></article>'
    )


def render_include(payload: dict[str, Any]) -> str:
    titles = {node["id"]: node["title"] for node in payload["nodes"]}
    titles.update({mission["id"]: mission["title"] for mission in payload["open_missions"]})
    stats = payload["stats"]
    lines = [
        '<section class="pathway-summary" aria-label="Pathway catalogue summary">',
        f'<div><strong>{stats["classroom_items"]}</strong><span>Classroom activities paired</span></div>',
        f'<div><strong>{stats["practical_checkpoints"]}</strong><span>Teacher-led checkpoints</span></div>',
        f'<div><strong>{stats["paired_note_links"]}</strong><span>Links to course notes</span></div>',
        f'<div><strong>{stats["open_missions"]}</strong><span>Open missions mapped</span></div>',
        '</section>',
        '<section class="pathway-section pathway-section--shared">',
        '<p class="pathway-kicker">THE COMMON ROAD</p>',
        f'<h2>{esc(payload["shared"]["title"])}</h2>',
        f'<p>{esc(payload["shared"]["summary"])}</p>',
        '<div class="pathway-flow">',
    ]
    shared_nodes = [node for node in payload["nodes"] if node["pathway"] == "shared"]
    lines.extend(render_node(node, titles) for node in shared_nodes)
    lines.extend(['</div>', '</section>', '<div class="pathway-split" aria-hidden="true"><span>TAS</span><b></b><span>TEJ</span></div>'])

    for pathway_id, pathway in payload["pathways"].items():
        lines.extend([
            f'<section class="pathway-section pathway-section--{esc(pathway_id)}" style="--pathway-colour:{esc(pathway["colour"])}">',
            f'<p class="pathway-kicker">{esc(pathway_id.upper())} PATHWAY</p>',
            f'<h2>{esc(pathway["title"])}</h2>',
            f'<p>{esc(pathway["summary"])}</p>',
        ])
        for strand in pathway.get("strands", []):
            lines.extend([f'<h3>{esc(strand["title"])}</h3>', '<div class="pathway-flow">'])
            strand_nodes = [
                node for node in payload["nodes"]
                if node["pathway"] == pathway_id and node["strand"] == strand["id"]
            ]
            lines.extend(render_node(node, titles) for node in strand_nodes)
            lines.append('</div>')
        lines.append('</section>')

    lines.extend([
        '<section class="pathway-section pathway-section--missions">',
        '<p class="pathway-kicker">OPEN MISSIONS</p>',
        '<h2>Foundations unlock choices</h2>',
        '<p>Students may inspect every mission. The prerequisite list shows what to finish or revisit in the Foundry before beginning.</p>',
        '<div class="pathway-missions">',
    ])
    for mission in payload["open_missions"]:
        requirements = "".join(
            f'<a href="#{esc(requirement)}">{esc(titles[requirement])}</a>' for requirement in mission["requires"]
        )
        lines.extend([
            f'<article class="pathway-mission pathway-mission--{esc(mission["pathway"])}">',
            f'<span class="pathway-readiness">{esc(mission["readiness"])}</span>',
            f'<h3>{esc(mission["title"])}</h3><p>{esc(mission["summary"])}</p>',
            f'<div class="pathway-prerequisites"><strong>Prerequisites</strong>{requirements}</div>',
            f'<a class="pathway-open" href="{esc(mission["href"])}">Open mission</a>',
            '</article>',
        ])
    lines.extend(['</div>', '</section>'])
    return "\n".join(lines) + "\n"


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args(argv)
    payload = validate_and_build(load_catalogue())
    json_text = json.dumps(payload, indent=2, ensure_ascii=False) + "\n"
    include_text = render_include(payload)
    if args.check:
        stale = []
        for path, expected in ((JSON_OUTPUT, json_text), (INCLUDE_OUTPUT, include_text)):
            if not path.exists() or path.read_text(encoding="utf-8") != expected:
                stale.append(path.relative_to(ROOT).as_posix())
        if stale:
            raise ValueError("Stale generated pathway files: " + ", ".join(stale))
        print("Classroom learning pathways are current.")
        return 0
    JSON_OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    INCLUDE_OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    JSON_OUTPUT.write_text(json_text, encoding="utf-8")
    INCLUDE_OUTPUT.write_text(include_text, encoding="utf-8")
    print(
        "Built classroom pathways: "
        f"{payload['stats']['classroom_items']} Classroom activities, "
        f"{payload['stats']['practical_checkpoints']} practical checkpoints, "
        f"{payload['stats']['open_missions']} open missions"
    )
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (OSError, ValueError, KeyError, TypeError, yaml.YAMLError) as exc:
        print(exc, file=sys.stderr)
        raise SystemExit(1)
