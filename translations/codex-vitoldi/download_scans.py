#!/usr/bin/env python3
"""Download scan images for a Polona item.

Uses Polona's public metadata endpoint to resolve page image services and
downloads full-resolution JPEGs locally so the UI can work against local files.
"""

from __future__ import annotations

import argparse
import json
import sys
import time
from pathlib import Path
from typing import Any
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen


DEFAULT_ITEM_UUID = "2c22525d-275c-4d32-b51d-4151ae972652"
DEFAULT_OUTPUT_DIR = Path(__file__).resolve().parent / "scans"
USER_AGENT = "codex-vitoldi-downloader/1.0"
DEFAULT_FILENAME_OFFSET = 0
DEFAULT_SOURCE_PAGE_OFFSET = 5


def fetch_json(url: str) -> dict[str, Any]:
    request = Request(url, headers={"User-Agent": USER_AGENT})
    with urlopen(request) as response:
        return json.load(response)


def download_file(url: str, destination: Path) -> None:
    request = Request(url, headers={"User-Agent": USER_AGENT})
    with urlopen(request) as response:
        destination.write_bytes(response.read())


def build_api_url(item_uuid: str) -> str:
    return f"https://polona.pl/api/library-object-query/digital-objects/{item_uuid}"


def image_url_from_info(info_url: str) -> str:
    if not info_url.endswith("/info.json"):
        raise ValueError(f"Unexpected IIIF info URL: {info_url}")
    return info_url.removesuffix("/info.json") + "/full/max/0/default.jpg"


def image_url_for_tile(tile: dict[str, Any]) -> str | None:
    info_url = tile.get("info")
    if not info_url:
        return None
    return image_url_from_info(info_url)


def tile_for_polona_page(
    metadata: dict[str, Any],
    page_number: int,
    source_page_offset: int,
) -> dict[str, Any]:
    tiles = metadata.get("tiles") or []
    source_page = page_number + source_page_offset
    if source_page < 1 or source_page > len(tiles):
        raise IndexError(
            f"Polona page {page_number} is out of range for this item "
            f"with source offset {source_page_offset} "
            f"(valid pages: 1-{len(tiles) - source_page_offset})."
        )
    return tiles[source_page - 1]


def iter_tiles(metadata: dict[str, Any]) -> list[tuple[int, dict[str, Any]]]:
    tiles = metadata.get("tiles") or []
    return [(index + 1, tile) for index, tile in enumerate(tiles)]


def filename_for_tile(page_number: int, filename_offset: int) -> str:
    local_page = page_number + filename_offset
    if local_page < 1:
        raise ValueError(
            f"Computed local page is < 1 for Polona page {page_number} "
            f"(offset: {filename_offset})."
        )
    return f"page-{local_page:03d}.jpg"


def save_manifest(
    metadata: dict[str, Any],
    output_dir: Path,
    filename_offset: int,
) -> Path:
    manifest = []
    for page_number, tile in iter_tiles(metadata):
        manifest.append(
            {
                "polonaPage": page_number,
                "label": ((tile.get("label") or {}).get("pl")),
                "uuid": tile.get("uuid"),
                "infoUrl": tile.get("info"),
                "imageUrl": image_url_for_tile(tile),
                "fileName": filename_for_tile(page_number, filename_offset),
            }
        )

    manifest_path = output_dir / "manifest.json"
    manifest_path.write_text(
        json.dumps(
            {
                "itemUuid": metadata.get("uuid"),
                "apiUrl": build_api_url(metadata["uuid"]),
                "totalPages": len(manifest),
                "pages": manifest,
            },
            ensure_ascii=False,
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )
    return manifest_path


def download_pages(
    metadata: dict[str, Any],
    output_dir: Path,
    page_numbers: list[int],
    delay_seconds: float,
    filename_offset: int,
    source_page_offset: int,
    force_overwrite: bool,
) -> tuple[list[Path], list[Path]]:
    downloaded: list[Path] = []
    skipped_existing: list[Path] = []
    for position, page_number in enumerate(page_numbers):
        tile = tile_for_polona_page(metadata, page_number, source_page_offset)
        destination = output_dir / filename_for_tile(page_number, filename_offset)
        image_url = image_url_for_tile(tile)
        if not image_url:
            raise ValueError(f"Polona page {page_number} does not expose an image URL.")
        if destination.exists() and not force_overwrite:
            skipped_existing.append(destination)
            continue
        download_file(image_url, destination)
        downloaded.append(destination)
        if delay_seconds > 0 and position < len(page_numbers) - 1:
            time.sleep(delay_seconds)
    return downloaded, skipped_existing


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Download scan images for a Polona item."
    )
    parser.add_argument(
        "--item-uuid",
        default=DEFAULT_ITEM_UUID,
        help=f"Polona item UUID. Default: {DEFAULT_ITEM_UUID}",
    )
    parser.add_argument(
        "--page",
        type=int,
        action="append",
        help="Polona page number to download. Repeat to fetch multiple pages.",
    )
    parser.add_argument(
        "--all",
        action="store_true",
        help="Download all pages for the item.",
    )
    parser.add_argument(
        "--output-dir",
        type=Path,
        default=DEFAULT_OUTPUT_DIR,
        help=f"Directory for downloaded scans. Default: {DEFAULT_OUTPUT_DIR}",
    )
    parser.add_argument(
        "--delay",
        type=float,
        default=0.2,
        help="Delay between downloads in seconds when fetching multiple pages.",
    )
    parser.add_argument(
        "--filename-offset",
        type=int,
        default=DEFAULT_FILENAME_OFFSET,
        help=(
            "Offset applied to local filename page numbers. "
            f"Default: {DEFAULT_FILENAME_OFFSET}."
        ),
    )
    parser.add_argument(
        "--source-page-offset",
        type=int,
        default=DEFAULT_SOURCE_PAGE_OFFSET,
        help=(
            "Offset applied when mapping --page N to Polona tiles. "
            f"Default: {DEFAULT_SOURCE_PAGE_OFFSET} (N -> tile N+{DEFAULT_SOURCE_PAGE_OFFSET})."
        ),
    )
    parser.add_argument(
        "--write-manifest",
        action="store_true",
        help="Also write manifest.json with resolved IIIF URLs.",
    )
    parser.add_argument(
        "--force",
        action="store_true",
        help="Overwrite existing local files instead of skipping them.",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    if not args.all and not args.page:
        print("Specify --page N or --all.", file=sys.stderr)
        return 2

    output_dir = args.output_dir.resolve()
    output_dir.mkdir(parents=True, exist_ok=True)

    try:
        metadata = fetch_json(build_api_url(args.item_uuid))
        manifest_path: Path | None = None
        if args.write_manifest:
            manifest_path = save_manifest(
                metadata=metadata,
                output_dir=output_dir,
                filename_offset=args.filename_offset,
            )

        page_numbers = sorted(set(args.page or []))
        if args.all:
            max_page = len(metadata.get("tiles") or []) - args.source_page_offset
            page_numbers = list(range(1, max_page + 1))

        downloaded, skipped_existing = download_pages(
            metadata=metadata,
            output_dir=output_dir,
            page_numbers=page_numbers,
            delay_seconds=max(args.delay, 0.0),
            filename_offset=args.filename_offset,
            source_page_offset=args.source_page_offset,
            force_overwrite=args.force,
        )
    except IndexError as error:
        print(str(error), file=sys.stderr)
        return 2
    except (HTTPError, URLError, ValueError) as error:
        print(f"Download failed: {error}", file=sys.stderr)
        return 1

    if manifest_path is not None:
        print(f"Wrote manifest: {manifest_path}")
    for path in downloaded:
        print(f"downloaded: {path}")
    for path in skipped_existing:
        print(f"skipped (exists): {path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
