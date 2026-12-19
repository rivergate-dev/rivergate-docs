#!/usr/bin/env python3
"""Check local links and assets in the standalone RiverGate docs site."""

from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]


class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.references = []

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if name in ("href", "src") and value:
                self.references.append(value.strip())


def main():
    missing = []
    for page in sorted(ROOT.glob("*.html")):
        parser = LinkParser()
        parser.feed(page.read_text(encoding="utf-8"))
        for reference in parser.references:
            parsed = urlsplit(reference)
            if parsed.scheme or parsed.netloc or not parsed.path:
                continue
            local_path = unquote(parsed.path)
            target = ROOT / local_path.lstrip("/") if local_path.startswith("/") else page.parent / local_path
            if target.is_dir():
                target /= "index.html"
            if not target.exists():
                missing.append((page.relative_to(ROOT), reference))

    if missing:
        for page, reference in missing:
            print(f"{page}: missing local target {reference}")
        return 1

    print(f"Checked {len(list(ROOT.glob('*.html')))} HTML pages; all local links and assets exist.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
