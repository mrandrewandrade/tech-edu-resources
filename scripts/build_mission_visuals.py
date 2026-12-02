"""Generate a clear concept schematic or system render for every TEJ mission."""

from __future__ import annotations

import argparse
import html
import json
import re
import sys
from pathlib import Path
from typing import Any

import yaml


ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
SOURCE = SITE / "data" / "mission-catalog.yml"
OUTPUT = SITE / "assets" / "missions" / "visuals"
MANIFEST = OUTPUT / "manifest.json"

SCHEMATIC_GROUPS = {"Circuit foundations", "Light, sound, and automotive"}
CONTROL_GROUPS = {"Sensors and water", "Machine control foundations", "Smart systems"}
MACHINE_GROUPS = {"Motion and machines", "Automation Hall"}


def escape(value: object) -> str:
    return html.escape(str(value), quote=True)


def short(value: object, limit: int = 22) -> str:
    text = re.sub(r"\s+", " ", str(value)).strip()
    return text if len(text) <= limit else text[: limit - 1].rstrip() + "…"


def title_lines(value: object, limit: int = 34) -> list[str]:
    words = str(value).split()
    lines: list[str] = []
    current: list[str] = []
    for word in words:
        candidate = " ".join([*current, word])
        if current and len(candidate) > limit:
            lines.append(" ".join(current))
            current = [word]
        else:
            current.append(word)
    if current:
        lines.append(" ".join(current))
    return lines[:2]


def text_block(x: int, y: int, lines: list[str], *, size: int = 24, weight: int = 700, anchor: str = "middle", colour: str = "#172632", gap: int = 30) -> str:
    spans = "".join(
        f'<tspan x="{x}" dy="{0 if index == 0 else gap}">{escape(line)}</tspan>'
        for index, line in enumerate(lines)
    )
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-size="{size}" font-weight="{weight}" fill="{colour}">{spans}</text>'


def labels_for(mission: dict[str, Any]) -> tuple[str, str, str, str]:
    mission_id = str(mission["id"])
    exact: dict[str, tuple[str, str, str, str]] = {
        "git-first-save": ("Working files", "git add + commit", "Saved checkpoint", "Verify with git log"),
        "course-site-starter": ("Markdown + YAML", "Quarto render", "Local website", "Fix the first error"),
        "publish-course-site": ("Tested local site", "Build + publish", "Public website", "Check every link"),
        "ethernet-cable": ("RJ45 end A", "T568B cable", "RJ45 end B", "Cable tester: 1 through 8"),
        "beaglebone-offline-usb": ("USB mission pack", "BeagleBone Black", "Onboard LED", "No Wi-Fi required"),
        "basys3-switch-led": ("Slide switch", "Basys 3 logic", "Onboard LED", "Check the pin constraint"),
        "xbee-series2-serial": ("XBee Series 2", "USB serial adapter", "Terminal data", "Match voltage and port"),
        "breadboard-map": ("Power rails", "Connected rows", "Centre gap", "Prove continuity first"),
        "meter-troubleshooter": ("Known source", "Meter + test points", "Measured value", "Compare expected vs actual"),
        "two-source-kcl-kvl": ("5 V branch", "Shared node", "12 V branch", "Check KCL and both loops"),
        "scope-signal-detective": ("Changing signal", "Probe + ground clip", "Waveform", "Set volts/div and time/div"),
        "reaction-timer": ("Random delay", "Button input", "Elapsed time", "Run five trials"),
        "traffic-light": ("Timed sequence", "State logic", "Red / amber / green", "Only valid states"),
        "sensor-data-logger": ("Sensor samples", "Python logger", "CSV + graph", "Keep units and timestamps"),
        "switch-lan-baseline": ("Computer A", "Ethernet switch", "Computer B", "Link lights + address check"),
        "pi-peer-ping": ("Pi A address", "Ethernet switch", "Pi B address", "Ping both directions"),
        "pi-file-drop": ("Shared file", "Local network", "Second computer", "Verify checksum"),
        "pi-local-web-server": ("HTML file", "Pi web server", "Client browser", "Local network only"),
        "network-fault-hunt": ("Known fault", "Layer-by-layer test", "Working link", "Record the evidence"),
        "plant-guardian": ("Soil moisture", "Threshold controller", "Pump + status", "Dry-safe time limit"),
        "greenhouse-controller": ("Temp + moisture", "State controller", "Fan + pump", "Safe limits + logging"),
        "water-tank-controller": ("Low / high level", "Interlocked control", "Pump / valve", "Never run dry"),
        "security-system": ("Door + motion", "Armed state logic", "Buzzer + indicator", "Entry delay + reset"),
        "intersection-controller": ("Vehicle request", "Timed state logic", "Signal lamps", "No conflicting greens"),
        "networked-status-board": ("Local message", "Pi + LAN", "Status display", "Offline fallback"),
        "elevator-controller": ("Call + limit inputs", "Floor state machine", "Motor + door", "Stop at every limit"),
        "vending-machine": ("Selection + credit", "Vend state machine", "Motor + display", "Refund + out-of-stock"),
        "conveyor-sorter": ("Object sensor", "Sort controller", "Motor + diverter", "Jam timeout"),
        "parking-garage": ("Entry / exit sensors", "Count controller", "Gate + display", "Do not exceed capacity"),
        "automatic-door": ("Presence + limit", "Door state machine", "Motor driver", "Reverse on obstruction"),
        "motorized-blinds": ("Light + buttons", "Position controller", "Motor + limits", "Stop at end travel"),
        "parts-dispenser": ("Request + stock", "Dispense controller", "Motor / solenoid", "One part per cycle"),
        "student-choice": ("Need + constraint", "Prototype", "Test evidence", "Improve one feature"),
    }
    if mission_id in exact:
        return exact[mission_id]

    title = str(mission["title"]).lower()
    if "voltage divider" in title or "soil moisture" in title or "threshold" in title:
        return ("Variable input", "Divider / threshold", "Logic output", "Measure the switching points")
    if "led" in title or "night light" in title:
        return ("Low-voltage source", "Resistor + control", "LED output", "Check polarity and current")
    if "relay" in title:
        return ("Control switch", "Relay coil + diode", "Isolated load", "Measure pickup and dropout")
    if "555" in title or "capacitor" in title:
        return ("Supply + switch", "R-C timing", "LED / sound output", "Compare two time constants")
    if "transistor" in title or "driver" in title or "h-bridge" in title:
        return ("Logic signal", "Protected driver", "External load", "Use a separate load supply")
    if "button" in title or "limit switch" in title:
        return ("Switch input", "Pull resistor + logic", "Clean state", "Test open and closed")
    if "motor" in title or "fan" in title or "stepper" in title or "servo" in title:
        return ("Command / sensor", "Approved driver", "Motor + mechanism", "Measure current before control")
    if "power" in title or "energy" in title or "e-waste" in title:
        return ("Parts / supply", "Measure + classify", "Evidence table", "Keep ratings and units")

    equipment = [short(item) for item in mission.get("equipment", []) if str(item).strip()]
    learns = [short(item) for item in mission.get("learns", []) if str(item).strip()]
    left = equipment[0] if equipment else "Input / source"
    middle = learns[0] if learns else "Build + test"
    right = learns[1] if len(learns) > 1 else "Working output"
    return (left, middle, right, "Predict, test, and record")


def visual_type(mission: dict[str, Any]) -> str:
    group = str(mission.get("group", ""))
    mission_id = str(mission["id"])
    if group in SCHEMATIC_GROUPS:
        return "schematic"
    if mission_id in {"beginner-breadboard-pi-led", "breadboard-map", "beaglebone-offline-usb", "basys3-switch-led", "xbee-series2-serial"}:
        return "wiring diagram"
    if group == "Networking":
        return "network diagram"
    if group in CONTROL_GROUPS:
        return "control diagram"
    if group in MACHINE_GROUPS:
        return "machine diagram"
    if group in {"Course website", "Linux and code"}:
        return "workflow render"
    return "system diagram"


def base_svg(mission: dict[str, Any], kind: str, drawing: str, note: str) -> str:
    title = str(mission["title"])
    lines = title_lines(title)
    title_svg = text_block(56, 64, lines, size=34, weight=800, anchor="start", colour="#ffffff", gap=38)
    header_height = 122 if len(lines) > 1 else 96
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540" role="img" aria-labelledby="title desc" font-family="Arial, Helvetica, sans-serif">
<title id="title">{escape(title)} {escape(kind)}</title>
<desc id="desc">{escape(note)}</desc>
<defs>
  <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto" markerUnits="strokeWidth"><path d="M0,0 L0,6 L9,3 z" fill="#315d73"/></marker>
  <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-opacity=".16"/></filter>
</defs>
<rect width="960" height="540" fill="#f4f7f8"/>
<rect width="960" height="{header_height}" fill="#162d3a"/>
{title_svg}
<rect x="734" y="28" width="178" height="38" rx="19" fill="#f0b45c"/>
<text x="823" y="53" text-anchor="middle" font-size="15" font-weight="800" fill="#172632">{escape(kind.upper())}</text>
{drawing}
<rect x="36" y="484" width="888" height="36" rx="4" fill="#e2e9ec"/>
<text x="480" y="508" text-anchor="middle" font-size="17" font-weight="700" fill="#435762">Concept visual. Use the mission page for exact values, pins, and safety gates.</text>
</svg>'''


def box(x: int, y: int, width: int, height: int, label: str, detail: str, colour: str) -> str:
    lines = title_lines(label, 18)
    detail_lines = title_lines(detail, 24)
    return f'''<g filter="url(#shadow)"><rect x="{x}" y="{y}" width="{width}" height="{height}" rx="12" fill="#ffffff" stroke="{colour}" stroke-width="4"/>
<rect x="{x}" y="{y}" width="{width}" height="14" rx="7" fill="{colour}"/>
{text_block(x + width // 2, y + 58, lines, size=24, weight=800, gap=27)}
{text_block(x + width // 2, y + 119, detail_lines, size=16, weight=600, colour="#5a6a73", gap=20)}</g>'''


def block_diagram(mission: dict[str, Any], kind: str) -> str:
    left, middle, right, note = labels_for(mission)
    colours = ("#3d7c91", "#c47a22", "#5f568b")
    y = 174
    items = [
        box(52, y, 230, 220, left, "INPUT / SOURCE", colours[0]),
        box(365, y, 230, 220, middle, "PROCESS / CONTROL", colours[1]),
        box(678, y, 230, 220, right, "OUTPUT / EVIDENCE", colours[2]),
        '<path d="M282 284 H351" stroke="#315d73" stroke-width="6" fill="none" marker-end="url(#arrow)"/>',
        '<path d="M595 284 H664" stroke="#315d73" stroke-width="6" fill="none" marker-end="url(#arrow)"/>',
        f'<text x="480" y="445" text-anchor="middle" font-size="20" font-weight="800" fill="#315d73">{escape(note)}</text>',
    ]
    return base_svg(mission, kind, "".join(items), f"{left} connects through {middle} to {right}. {note}")


def network_diagram(mission: dict[str, Any]) -> str:
    left, middle, right, note = labels_for(mission)
    drawing = f'''
<path d="M210 278 H415 M545 278 H750" stroke="#315d73" stroke-width="8"/>
<path d="M480 343 V414" stroke="#315d73" stroke-width="6" stroke-dasharray="12 9" marker-end="url(#arrow)"/>
<g filter="url(#shadow)"><rect x="78" y="193" width="210" height="170" rx="14" fill="#fff" stroke="#3d7c91" stroke-width="4"/><rect x="110" y="222" width="146" height="88" rx="8" fill="#dbeaf0" stroke="#315d73" stroke-width="3"/><rect x="145" y="326" width="76" height="8" fill="#315d73"/></g>
<g filter="url(#shadow)"><rect x="390" y="215" width="180" height="126" rx="14" fill="#fff" stroke="#c47a22" stroke-width="4"/><g fill="#315d73">{''.join(f'<rect x="{410 + i*27}" y="250" width="17" height="12" rx="2"/>' for i in range(6))}</g><circle cx="425" cy="303" r="6" fill="#3e9b65"/><circle cx="447" cy="303" r="6" fill="#3e9b65"/></g>
<g filter="url(#shadow)"><rect x="672" y="193" width="210" height="170" rx="14" fill="#fff" stroke="#5f568b" stroke-width="4"/><rect x="704" y="222" width="146" height="88" rx="8" fill="#e5e0f1" stroke="#5f568b" stroke-width="3"/><rect x="739" y="326" width="76" height="8" fill="#5f568b"/></g>
{text_block(183, 388, title_lines(left, 20), size=21, gap=24)}
{text_block(480, 374, title_lines(middle, 18), size=21, gap=24)}
{text_block(777, 388, title_lines(right, 20), size=21, gap=24)}
<text x="480" y="454" text-anchor="middle" font-size="19" font-weight="800" fill="#315d73">{escape(note)}</text>'''
    return base_svg(mission, "network diagram", drawing, f"{left} connects through {middle} to {right}. {note}")


def schematic_diagram(mission: dict[str, Any]) -> str:
    left, middle, right, note = labels_for(mission)
    mission_id = str(mission["id"])
    title = str(mission["title"]).lower()
    if mission_id == "two-source-kcl-kvl":
        drawing = '''
<path d="M110 220 H240 L290 190 L340 250 L390 190 L440 250 L490 220 H590" stroke="#172632" stroke-width="5" fill="none"/>
<path d="M110 220 V270 M110 360 V405 H840 V360 M840 270 V220" stroke="#172632" stroke-width="5" fill="none"/>
<path d="M590 220 H640 L675 190 L710 250 L745 190 L780 250 L815 220 H840" stroke="#172632" stroke-width="5" fill="none"/>
<path d="M590 220 V250 L560 275 L620 305 L560 335 L620 365 L590 390 V405" stroke="#172632" stroke-width="5" fill="none"/>
<circle cx="110" cy="315" r="38" fill="#fff" stroke="#3d7c91" stroke-width="5"/><text x="110" y="322" text-anchor="middle" font-size="23" font-weight="800">5 V</text>
<circle cx="840" cy="315" r="38" fill="#fff" stroke="#c47a22" stroke-width="5"/><text x="840" y="322" text-anchor="middle" font-size="21" font-weight="800">12 V</text>
<circle cx="590" cy="220" r="9" fill="#172632"/><text x="590" y="170" text-anchor="middle" font-size="20" font-weight="800">KCL node</text>
<text x="365" y="282" text-anchor="middle" font-size="21" font-weight="800">R1</text><text x="730" y="282" text-anchor="middle" font-size="21" font-weight="800">R2</text><text x="635" y="325" font-size="21" font-weight="800">R3</text>
<path d="M235 150 H455" stroke="#3d7c91" stroke-width="4" marker-end="url(#arrow)"/><text x="345" y="135" text-anchor="middle" font-size="18" font-weight="800">I1</text>
<path d="M805 150 H650" stroke="#c47a22" stroke-width="4" marker-end="url(#arrow)"/><text x="730" y="135" text-anchor="middle" font-size="18" font-weight="800">I2</text>
<path d="M690 270 V365" stroke="#5f568b" stroke-width="4" marker-end="url(#arrow)"/><text x="710" y="325" font-size="18" font-weight="800">I3</text>'''
    elif "voltage divider" in title or "moisture" in title or "threshold" in title:
        drawing = f'''
<path d="M170 180 H480 V215" stroke="#172632" stroke-width="5" fill="none"/><path d="M480 215 L450 240 L510 265 L450 290 L510 315 L480 340 V405 H760" stroke="#172632" stroke-width="5" fill="none"/>
<circle cx="480" cy="340" r="9" fill="#172632"/><path d="M480 340 H735" stroke="#315d73" stroke-width="5" marker-end="url(#arrow)"/>
<circle cx="170" cy="292" r="46" fill="#fff" stroke="#3d7c91" stroke-width="5"/><text x="170" y="300" text-anchor="middle" font-size="22" font-weight="800">SOURCE</text>
<text x="530" y="245" font-size="22" font-weight="800">R1</text><text x="530" y="382" font-size="22" font-weight="800">R2 / SENSOR</text>
<rect x="735" y="292" width="150" height="96" rx="12" fill="#fff" stroke="#5f568b" stroke-width="4"/><text x="810" y="331" text-anchor="middle" font-size="20" font-weight="800">MEASURE</text><text x="810" y="358" text-anchor="middle" font-size="17">{escape(short(right, 18))}</text>
<text x="480" y="451" text-anchor="middle" font-size="19" font-weight="800" fill="#315d73">{escape(note)}</text>'''
    else:
        load_symbol = '<path d="M735 247 l42 0 l-21 42 z" fill="#fff" stroke="#172632" stroke-width="4"/><path d="M786 240 l22 -18 M791 261 l28 -8" stroke="#c47a22" stroke-width="4" marker-end="url(#arrow)"/>'
        if any(word in title for word in ("motor", "fan", "relay", "driver", "h-bridge")):
            load_symbol = '<circle cx="760" cy="265" r="44" fill="#fff" stroke="#5f568b" stroke-width="5"/><text x="760" y="274" text-anchor="middle" font-size="25" font-weight="900">LOAD</text>'
        drawing = f'''
<path d="M120 205 H260" stroke="#172632" stroke-width="5"/>
<path d="M260 205 L290 177 L320 233 L350 177 L380 233 L410 205 H560" stroke="#172632" stroke-width="5" fill="none"/>
<path d="M560 205 H760 V221 M760 309 V405 H120 V205" stroke="#172632" stroke-width="5" fill="none"/>
<circle cx="120" cy="305" r="45" fill="#fff" stroke="#3d7c91" stroke-width="5"/><text x="120" y="298" text-anchor="middle" font-size="19" font-weight="800">LOW</text><text x="120" y="323" text-anchor="middle" font-size="19" font-weight="800">VOLTAGE</text>
<path d="M485 205 v-48 h70" stroke="#315d73" stroke-width="4"/><circle cx="575" cy="157" r="9" fill="#fff" stroke="#315d73" stroke-width="4"/>
{load_symbol}
<text x="335" y="270" text-anchor="middle" font-size="21" font-weight="800">RESIST / CONTROL</text>
<text x="575" y="142" text-anchor="middle" font-size="17" font-weight="800">TEST POINT</text>
<text x="480" y="451" text-anchor="middle" font-size="19" font-weight="800" fill="#315d73">{escape(note)}</text>'''
    return base_svg(mission, "schematic", drawing, f"Concept circuit for {mission['title']}. {note}")


def wiring_diagram(mission: dict[str, Any]) -> str:
    left, middle, right, note = labels_for(mission)
    drawing = f'''
<g filter="url(#shadow)"><rect x="52" y="176" width="360" height="230" rx="18" fill="#fff" stroke="#3d7c91" stroke-width="4"/>
<rect x="82" y="208" width="300" height="166" rx="10" fill="#e8eef0" stroke="#a7b5bc" stroke-width="3"/>
{''.join(f'<circle cx="{112 + col*30}" cy="{236 + row*28}" r="4" fill="#81929b"/>' for row in range(5) for col in range(9))}
<path d="M112 340 H352" stroke="#b64d42" stroke-width="5"/><path d="M112 355 H352" stroke="#315d73" stroke-width="5"/></g>
<g filter="url(#shadow)"><rect x="590" y="176" width="310" height="230" rx="18" fill="#fff" stroke="#5f568b" stroke-width="4"/><rect x="635" y="215" width="220" height="130" rx="12" fill="#24668a"/><g fill="#d8b650">{''.join(f'<circle cx="{655 + col*26}" cy="{235 + row*90}" r="5"/>' for row in range(2) for col in range(8))}</g><rect x="690" y="365" width="110" height="14" fill="#5f568b"/></g>
<path d="M352 235 C470 160 520 160 655 235" stroke="#b64d42" stroke-width="6" fill="none"/>
<path d="M352 355 C470 430 520 430 655 325" stroke="#315d73" stroke-width="6" fill="none"/>
{text_block(232, 445, title_lines(left, 24), size=20, gap=23)}
{text_block(745, 445, title_lines(right, 24), size=20, gap=23)}
<text x="480" y="150" text-anchor="middle" font-size="20" font-weight="800" fill="#315d73">{escape(middle)}</text>'''
    return base_svg(mission, "wiring diagram", drawing, f"Concept wiring map connecting {left} through {middle} to {right}. {note}")


def build_visual(mission: dict[str, Any]) -> tuple[str, str]:
    kind = visual_type(mission)
    if kind == "schematic":
        svg = schematic_diagram(mission)
    elif kind == "network diagram":
        svg = network_diagram(mission)
    elif kind == "wiring diagram":
        svg = wiring_diagram(mission)
    else:
        svg = block_diagram(mission, kind)
    return kind, svg + "\n"


def build_expected() -> tuple[dict[Path, bytes], dict[str, Any]]:
    data = yaml.safe_load(SOURCE.read_text(encoding="utf-8")) or {}
    missions = data.get("missions", [])
    if not isinstance(missions, list) or not missions:
        raise ValueError("Mission catalogue has no missions")
    files: dict[Path, bytes] = {}
    entries: dict[str, Any] = {}
    for mission in missions:
        mission_id = str(mission["id"])
        kind, svg = build_visual(mission)
        path = OUTPUT / f"{mission_id}.svg"
        relative = path.relative_to(SITE).as_posix()
        files[path] = svg.encode("utf-8")
        entries[mission_id] = {
            "path": relative,
            "type": kind,
            "alt": f"{mission['title']} {kind} showing the main inputs, process, output, and test evidence.",
            "caption": f"{kind.title()} for the {mission['title']} mission. Verify exact values and connections on the mission page.",
        }
    manifest = {
        "schema_version": 1,
        "generated_from": "site/data/mission-catalog.yml",
        "mission_count": len(entries),
        "visuals": entries,
    }
    files[MANIFEST] = (json.dumps(manifest, indent=2, ensure_ascii=False) + "\n").encode("utf-8")
    return files, manifest


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args(argv)
    expected, manifest = build_expected()
    stale = [path for path, payload in expected.items() if not path.is_file() or path.read_bytes() != payload]
    if args.check:
        if stale:
            for path in stale:
                print(f"Stale generated file: {path.relative_to(ROOT)}", file=sys.stderr)
            return 1
        print(f"Mission visuals are current: {manifest['mission_count']} missions")
        return 0
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for path, payload in expected.items():
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(payload)
    expected_names = {path.name for path in expected if path.parent == OUTPUT}
    for path in OUTPUT.glob("*.svg"):
        if path.name not in expected_names:
            path.unlink()
    print(f"Built concept visuals for {manifest['mission_count']} missions")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (OSError, ValueError, KeyError, TypeError, yaml.YAMLError) as exc:
        print(exc, file=sys.stderr)
        raise SystemExit(1)
