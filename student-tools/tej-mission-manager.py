#!/usr/bin/env python3
"""Install and inspect offline TEJ mission packs without administrator access."""

from __future__ import annotations

import argparse
import hashlib
import json
import shutil
import sys
import zipfile
from pathlib import Path


INSTALL_ROOT = Path.home() / "TEJ-Missions"


def safe_member(name: str) -> bool:
    path = Path(name)
    return not path.is_absolute() and ".." not in path.parts


def load_manifest(archive: zipfile.ZipFile) -> dict:
    try:
        manifest = json.loads(archive.read("manifest.json"))
    except (KeyError, json.JSONDecodeError) as exc:
        raise ValueError("This is not a valid TEJ mission pack.") from exc
    if manifest.get("schema_version") != 1:
        raise ValueError("This mission pack uses an unsupported format.")
    return manifest


def verify_archive(archive: zipfile.ZipFile, manifest: dict) -> None:
    names = set(archive.namelist())
    if any(not safe_member(name) for name in names):
        raise ValueError("The pack contains an unsafe file path.")
    for item in manifest.get("files", []):
        name = item.get("path", "")
        if name not in names:
            raise ValueError(f"The pack is missing {name}.")
        actual = hashlib.sha256(archive.read(name)).hexdigest()
        if actual != item.get("sha256"):
            raise ValueError(f"The checksum for {name} does not match.")


def install(pack_path: Path, root: Path) -> None:
    with zipfile.ZipFile(pack_path) as archive:
        manifest = load_manifest(archive)
        verify_archive(archive, manifest)
        pack_id = manifest["id"]
        version = manifest["version"]
        destination = root / "packs" / pack_id / version
        if destination.exists():
            shutil.rmtree(destination)
        destination.mkdir(parents=True)
        archive.extractall(destination)
        current = root / "packs" / pack_id / "CURRENT"
        current.write_text(version + "\n", encoding="utf-8")
    print(f"Installed {manifest['title']} {version}")
    print(f"Open: {destination / 'START-HERE.html'}")


def list_installed(root: Path) -> None:
    packs = root / "packs"
    if not packs.exists():
        print("No mission packs are installed yet.")
        return
    for directory in sorted(path for path in packs.iterdir() if path.is_dir()):
        current = directory / "CURRENT"
        version = current.read_text(encoding="utf-8").strip() if current.exists() else "unknown"
        print(f"{directory.name}: {version}")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=INSTALL_ROOT)
    subparsers = parser.add_subparsers(dest="command", required=True)
    install_parser = subparsers.add_parser("install", help="Install or update a mission pack ZIP")
    install_parser.add_argument("pack", type=Path)
    subparsers.add_parser("list", help="List installed mission packs")
    args = parser.parse_args()
    try:
        if args.command == "install":
            install(args.pack.resolve(), args.root.resolve())
        else:
            list_installed(args.root.resolve())
    except (OSError, ValueError, KeyError, zipfile.BadZipFile) as exc:
        print(f"Mission pack error: {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
