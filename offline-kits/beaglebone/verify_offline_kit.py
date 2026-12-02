#!/usr/bin/env python3
from __future__ import annotations

import hashlib
import platform
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parent


def main() -> int:
    print("TEJ BeagleBone offline kit check")
    print(f"Python: {platform.python_version()}")
    required = [
        ROOT / "START-HERE.html",
        ROOT / "VERSION.txt",
        ROOT / "SHA256SUMS.txt",
        ROOT / "python" / "simulate.py",
        ROOT / "python" / "tests" / "test_adapters.py",
    ]
    failed = False
    for path in required:
        ok = path.is_file()
        print(f"{'PASS' if ok else 'FAIL'}  {path.relative_to(ROOT)}")
        failed = failed or not ok

    manifest = ROOT / "SHA256SUMS.txt"
    if manifest.is_file():
        for line in manifest.read_text(encoding="utf-8").splitlines():
            if not line.strip():
                continue
            expected, relative = line.split("  ", 1)
            path = ROOT / relative
            if path.name == "SHA256SUMS.txt":
                continue
            actual = hashlib.sha256(path.read_bytes()).hexdigest() if path.is_file() else "missing"
            ok = actual == expected
            print(f"{'PASS' if ok else 'FAIL'}  checksum {relative}")
            failed = failed or not ok

    if failed:
        print("\nFAIL: stop and show the teacher.")
        return 1
    print("\nPASS: the offline kit is complete. No download is needed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
