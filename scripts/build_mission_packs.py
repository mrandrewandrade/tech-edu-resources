"""Build versioned offline TEJ mission packs and the website download index."""

from __future__ import annotations

import argparse
import hashlib
import html
import io
import json
import sys
import zipfile
from pathlib import Path
from typing import Any

import yaml


ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
CATALOG = SITE / "data" / "mission-catalog.yml"
PACKS = SITE / "data" / "mission-packs.yml"
OUTPUT = SITE / "assets" / "mission-packs"
INDEX = OUTPUT / "index.json"
TABLE = SITE / "includes" / "generated" / "mission-packs.md"
MANAGER = ROOT / "student-tools" / "tej-mission-manager.py"
VISUAL_MANIFEST = SITE / "assets" / "missions" / "visuals" / "manifest.json"
DEFAULT_GATE = "Submit Identify, Predict, Represent, and the safety check. Get approval before collecting hardware."


def read_yaml(path: Path) -> dict[str, Any]:
    data = yaml.safe_load(path.read_text(encoding="utf-8")) or {}
    if not isinstance(data, dict):
        raise ValueError(f"{path.name} must contain a YAML mapping")
    return data


def file_hash(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def mission_page(mission: dict[str, Any]) -> bytes:
    title = html.escape(str(mission["title"]))
    summary = html.escape(str(mission["summary"]))
    equipment = "".join(f"<li>{html.escape(str(item))}</li>" for item in mission.get("equipment", []))
    learns = "".join(f"<li>{html.escape(str(item))}</li>" for item in mission.get("learns", []))
    curriculum = ", ".join(html.escape(str(item)) for item in mission.get("curriculum", [])) or "See course map"
    grob = ", ".join(html.escape(str(item)) for item in mission.get("grob_connections", [])) or "Not required"
    gate = html.escape(str(mission.get("theory_gate", DEFAULT_GATE)))
    source = html.escape(str(mission["href"]))
    code = html.escape(str(mission.get("game_code", mission["id"])))
    diagram_alt = html.escape(str(mission.get("diagram_alt", f"{title} concept diagram")))
    diagram_type = html.escape(str(mission.get("diagram_type", "concept diagram")))
    body = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>{title}</title><style>body{{font:18px/1.5 system-ui;max-width:850px;margin:auto;padding:2rem}}h1,h2{{line-height:1.15}}figure{{margin:1rem 0;border:1px solid #b6c2c8;background:#f4f7f8}}figure img{{display:block;width:100%;height:auto}}figcaption{{padding:.65rem .8rem;background:#fff}}.gate{{border:3px solid #8b2f2f;padding:1rem;background:#fff3f1}}code{{background:#eee;padding:.15rem .3rem}}</style></head>
<body><p><a href="../START-HERE.html">Back to this pack</a></p><p><strong>PC Eng mission:</strong> <code>{code}</code></p><h1>{title}</h1><p>{summary}</p>
<figure><img src="../visuals/{html.escape(str(mission['id']))}.svg" alt="{diagram_alt}"><figcaption><strong>{diagram_type.title()}.</strong> Concept visual only. Use the mission instructions for exact values, pins, and safety gates.</figcaption></figure>
<section class="gate"><h2>Theory gate</h2><p>{gate}</p></section>
<h2>Equipment</h2><ul>{equipment}</ul><h2>What you will learn</h2><ul>{learns}</ul>
<h2>Course connections</h2><p><strong>TEJ:</strong> {curriculum}</p><p><strong>Grob:</strong> {grob}</p>
<h2>Mission pattern</h2><ol><li>Identify the exact part or system.</li><li>Predict what should happen.</li><li>Draw the schematic, diagram, state table, or command sequence.</li><li>Simulate when a suitable simulator exists.</li><li>Pass the theory and safety gate.</li><li>Build one stage at a time.</li><li>Measure or test the result.</li><li>Record one fault and its correction.</li></ol>
<p>Full course source: <code>{source}</code></p></body></html>"""
    return body.encode("utf-8")


def start_page(pack: dict[str, Any], missions: list[dict[str, Any]]) -> bytes:
    items = "".join(
        f'<li><a href="missions/{html.escape(str(m["id"]))}.html">{html.escape(str(m["title"]))}</a>: {html.escape(str(m["summary"]))}</li>'
        for m in missions
    )
    title = html.escape(str(pack["title"]))
    description = html.escape(str(pack["description"]))
    body = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>{title}</title><style>body{{font:18px/1.5 system-ui;max-width:950px;margin:auto;padding:2rem}}li{{margin:.75rem 0}}.rule{{border-left:6px solid #226b4b;padding:1rem;background:#eef8f2}}</style></head>
<body><h1>{title}</h1><p>{description}</p><div class="rule"><strong>Before hardware:</strong> submit the mission's theory gate and wait for approval. Return all signed-out equipment in its labelled container.</div>
<h2>Missions</h2><ol>{items}</ol><h2>Offline update</h2><p>Copy a newer pack ZIP and <code>tej-mission-manager.py</code> from the teacher USB drive. Run <code>python3 tej-mission-manager.py install PACK.zip</code>. No Wi-Fi is required.</p></body></html>"""
    return body.encode("utf-8")


def validate(catalog: dict[str, Any], config: dict[str, Any]) -> tuple[dict[str, dict[str, Any]], list[dict[str, Any]]]:
    mission_list = catalog.get("missions", [])
    missions = {str(m["id"]): m for m in mission_list}
    if len(missions) != len(mission_list):
        raise ValueError("Mission ids must be unique")
    packs = config.get("packs", [])
    if not packs or not any(pack.get("ship_on_device") for pack in packs):
        raise ValueError("At least one pack must ship on the device")
    pack_ids: set[str] = set()
    for pack in packs:
        pack_id = str(pack.get("id", ""))
        if not pack_id or pack_id in pack_ids:
            raise ValueError(f"Missing or duplicate pack id: {pack_id!r}")
        pack_ids.add(pack_id)
        for mission_id in pack.get("missions", []):
            if mission_id not in missions:
                raise ValueError(f"{pack_id}: unknown mission {mission_id!r}")
    return missions, packs


def build_pack(pack: dict[str, Any], mission_map: dict[str, dict[str, Any]], visual_map: dict[str, dict[str, Any]]) -> tuple[bytes, dict[str, Any]]:
    missions = []
    for mission_id in pack["missions"]:
        mission = dict(mission_map[mission_id])
        mission.setdefault("theory_gate", DEFAULT_GATE)
        mission.setdefault("curriculum", [])
        mission.setdefault("grob_connections", [])
        visual = visual_map.get(mission_id)
        if not visual:
            raise ValueError(f"{pack['id']}: missing mission visual {mission_id!r}")
        mission["diagram"] = f"visuals/{mission_id}.svg"
        mission["diagram_alt"] = visual["alt"]
        mission["diagram_type"] = visual["type"]
        missions.append(mission)
    files: dict[str, bytes] = {"START-HERE.html": start_page(pack, missions), "tej-mission-manager.py": MANAGER.read_bytes()}
    for mission in missions:
        files[f"missions/{mission['id']}.html"] = mission_page(mission)
        visual_path = SITE / visual_map[str(mission["id"])]["path"]
        files[f"visuals/{mission['id']}.svg"] = visual_path.read_bytes()
        source_name = str(mission["href"]).split("#", 1)[0]
        source_path = SITE / source_name
        if source_path.is_file():
            files[f"sources/{source_name}"] = source_path.read_bytes()
    files["missions.json"] = json.dumps(missions, indent=2, ensure_ascii=False).encode("utf-8") + b"\n"
    manifest = {
        "schema_version": 1,
        "id": pack["id"],
        "version": pack["version"],
        "title": pack["title"],
        "description": pack["description"],
        "ship_on_device": bool(pack.get("ship_on_device")),
        "content_format": "browser cards plus Quarto Markdown sources",
        "mission_ids": pack["missions"],
        "files": [{"path": name, "sha256": file_hash(data)} for name, data in sorted(files.items())],
    }
    files["manifest.json"] = json.dumps(manifest, indent=2, ensure_ascii=False).encode("utf-8") + b"\n"
    stream = io.BytesIO()
    with zipfile.ZipFile(stream, "w", zipfile.ZIP_DEFLATED) as archive:
        for name, data in sorted(files.items()):
            info = zipfile.ZipInfo(name, date_time=(2026, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            archive.writestr(info, data)
    payload = stream.getvalue()
    entry = {
        **{key: pack[key] for key in ("id", "version", "title", "description")},
        "ship_on_device": bool(pack.get("ship_on_device")),
        "missions": pack["missions"],
        "file": f"{pack['id']}-{pack['version']}.zip",
        "bytes": len(payload),
        "sha256": file_hash(payload),
    }
    return payload, entry


def render_table(entries: list[dict[str, Any]]) -> str:
    lines = ["<!-- Generated by scripts/build_mission_packs.py. Do not edit directly. -->", "| Pack | Included | Download |", "|:--|--:|:--|"]
    for item in entries:
        shipped = " Ships on the classroom image." if item["ship_on_device"] else ""
        lines.append(f"| **{item['title']}**: {item['description']}{shipped} | {len(item['missions'])} | [Download v{item['version']}](../../assets/mission-packs/{item['file']}) |")
    lines.append("")
    return "\n".join(lines)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args(argv)
    mission_map, packs = validate(read_yaml(CATALOG), read_yaml(PACKS))
    visual_map = json.loads(VISUAL_MANIFEST.read_text(encoding="utf-8"))["visuals"]
    built = [(*build_pack(pack, mission_map, visual_map), pack) for pack in packs]
    entries = [entry for _, entry, _ in built]
    index_data = json.dumps({"schema_version": 1, "packs": entries}, indent=2, ensure_ascii=False) + "\n"
    table_data = render_table(entries)
    expected = {OUTPUT / entry["file"]: payload for payload, entry, _ in built}
    expected[INDEX] = index_data.encode("utf-8")
    expected[TABLE] = table_data.encode("utf-8")
    if args.check:
        stale = [path for path, data in expected.items() if not path.exists() or path.read_bytes() != data]
        if stale:
            for path in stale:
                print(f"Stale generated file: {path.relative_to(ROOT)}", file=sys.stderr)
            return 1
        print(f"Mission packs are current: {len(entries)} packs")
        return 0
    OUTPUT.mkdir(parents=True, exist_ok=True)
    TABLE.parent.mkdir(parents=True, exist_ok=True)
    for path, data in expected.items():
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)
    print(f"Built {len(entries)} mission packs with {sum(len(item['missions']) for item in entries)} mission placements")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (OSError, ValueError, KeyError, TypeError, yaml.YAMLError) as exc:
        print(exc, file=sys.stderr)
        raise SystemExit(1)
