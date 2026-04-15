#!/usr/bin/env python3
"""Preflight checks for publishing codex-vitoldi as static site."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PAGES_DIR = ROOT / "pages"
SCANS_DIR = ROOT / "scans"
VIEWER_FILE = ROOT / "viewer.html"

FILE_RE = re.compile(r"file:\s*'([^']+)'")
SCAN_RE = re.compile(r"\{\s*scan:\s*(\d+),")
MAILMETA_RE = re.compile(r"```mailmeta\s*\n([\s\S]*?)\n```")


def read_text(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def validate_viewer_refs() -> list[str]:
    errors: list[str] = []
    viewer = read_text(VIEWER_FILE)
    files = FILE_RE.findall(viewer)
    scans = SCAN_RE.findall(viewer)

    for rel in files:
        if not (ROOT / rel).exists():
            errors.append(f"Missing markdown referenced in viewer: {rel}")

    for scan in scans:
        img = SCANS_DIR / f"page-{int(scan):03d}.jpg"
        if not img.exists():
            errors.append(f"Missing scan image referenced in viewer: {img.relative_to(ROOT)}")

    if len(files) != len(set(files)):
        errors.append("Duplicate markdown entries found in viewer page index.")

    return errors


def validate_mailmeta() -> list[str]:
    errors: list[str] = []
    for page in sorted(PAGES_DIR.glob("page-*.md")):
        content = read_text(page)
        blocks = MAILMETA_RE.findall(content)
        for index, block in enumerate(blocks, start=1):
            try:
                json.loads(block)
            except json.JSONDecodeError as exc:
                errors.append(f"{page.name} mailmeta #{index} invalid JSON: {exc.msg}")
    return errors


def validate_expected_range() -> list[str]:
    errors: list[str] = []
    expected = [f"page-{n:03d}.md" for n in range(62, 111)]
    existing = {p.name for p in PAGES_DIR.glob("page-*.md")}
    missing = [name for name in expected if name not in existing]
    if missing:
        errors.append(f"Missing expected pages in 62-110 range: {', '.join(missing)}")
    return errors


def main() -> int:
    checks = [
        ("viewer references", validate_viewer_refs),
        ("mailmeta JSON", validate_mailmeta),
        ("expected page range", validate_expected_range),
    ]

    all_errors: list[str] = []
    for label, func in checks:
        errors = func()
        if errors:
            all_errors.extend(errors)
            print(f"[FAIL] {label}: {len(errors)} issue(s)")
        else:
            print(f"[OK]   {label}")

    if all_errors:
        print("\nPublishing preflight failed:\n")
        for err in all_errors:
            print(f"- {err}")
        return 1

    print("\nAll preflight checks passed. Project is ready to publish.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
