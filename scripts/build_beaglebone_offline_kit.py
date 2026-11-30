#!/usr/bin/env python3
from __future__ import annotations

import hashlib
import shutil
import tempfile
import zipfile
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
TEMPLATE = ROOT / "offline-kits" / "beaglebone"
PYTHON_SOURCE = ROOT / "site" / "assets" / "tej-capstone" / "python"
STUDENT_ZIP = ROOT / "site" / "assets" / "tej-capstone" / "TEJ-BeagleBone-Offline-Student-Kit.zip"
TEACHER_SOURCE = ROOT / "teacher-resources" / "beaglebone-offline"
TEACHER_ZIP = ROOT / "output" / "TEJ-BeagleBone-Teacher-Offline-Lock.zip"


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def write_zip(source: Path, destination: Path, top_folder: str) -> None:
    destination.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(destination, "w", compression=zipfile.ZIP_DEFLATED) as archive:
        for path in sorted(source.rglob("*")):
            if path.is_file():
                archive.write(path, Path(top_folder) / path.relative_to(source))


def main() -> None:
    with tempfile.TemporaryDirectory(prefix="tej-beaglebone-kit-") as tmp:
        staging = Path(tmp) / "TEJ-BeagleBone-Offline-Student-Kit"
        shutil.copytree(TEMPLATE, staging)
        shutil.copytree(PYTHON_SOURCE, staging / "python")
        files = [path for path in sorted(staging.rglob("*")) if path.is_file()]
        lines = [f"{sha256(path)}  {path.relative_to(staging).as_posix()}" for path in files]
        (staging / "SHA256SUMS.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")
        write_zip(staging, STUDENT_ZIP, staging.name)

    write_zip(TEACHER_SOURCE, TEACHER_ZIP, "TEJ-BeagleBone-Teacher-Offline-Lock")
    print(STUDENT_ZIP)
    print(TEACHER_ZIP)


if __name__ == "__main__":
    main()
