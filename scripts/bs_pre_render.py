from __future__ import annotations

import os
import subprocess
import sys
from pathlib import Path


REPO_ROOT = Path(__file__).resolve().parents[1]


def run(command: list[str]) -> None:
    """Run one required build step from the repository root."""
    subprocess.run(command, cwd=REPO_ROOT, check=True)


def main() -> int:
    print("Generating the student equipment catalogue.")
    run(
        [
            sys.executable,
            str(REPO_ROOT / "scripts" / "build_equipment_catalogue.py"),
        ]
    )
    print("Generating a concept schematic or system render for every mission.")
    run(
        [
            sys.executable,
            str(REPO_ROOT / "scripts" / "build_mission_visuals.py"),
        ]
    )
    print("Generating the shared mission catalogue for the website and game.")
    run(
        [
            sys.executable,
            str(REPO_ROOT / "scripts" / "build_mission_catalog.py"),
        ]
    )
    print("Building versioned offline TEJ mission packs.")
    run(
        [
            sys.executable,
            str(REPO_ROOT / "scripts" / "build_mission_packs.py"),
        ]
    )
    print("Generating the TEJ curriculum roadmap.")
    run(
        [
            sys.executable,
            str(REPO_ROOT / "scripts" / "build_tej_curriculum.py"),
        ]
    )
    print("Generating Technology Commons glossary.")
    run(
        [
            sys.executable,
            str(REPO_ROOT / "scripts" / "commons_glossary.py"),
            "generate",
        ]
    )
    print("Generating continuous course-note navigation.")
    run(
        [
            sys.executable,
            str(REPO_ROOT / "scripts" / "course_notes.py"),
            "generate",
        ]
    )
    print("Generating the expandable Learning Worlds graph.")
    run(
        [
            sys.executable,
            str(REPO_ROOT / "scripts" / "build_learning_graph.py"),
        ]
    )
    print("Pairing Google Classroom work with course notes and missions.")
    run(
        [
            sys.executable,
            str(REPO_ROOT / "scripts" / "build_classroom_learning_paths.py"),
        ]
    )
    print("Generating PC ENG World from the complete learning graph.")
    run(
        [
            sys.executable,
            str(REPO_ROOT / "scripts" / "build_pc_eng_world.py"),
        ]
    )
    print("Validating the public laser fabrication catalogue.")
    run(
        [
            sys.executable,
            str(REPO_ROOT / "scripts" / "laser_library.py"),
            "validate",
        ]
    )
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
