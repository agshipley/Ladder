"""Build a private preview copy of the site for a claude.ai artifact.

Usage: python3 docs/website/make-preview.py site /path/to/empty/output/folder

The preview differs from the published site in two ways. Fonts load from
Google Fonts, because an artifact cannot carry the font files. Each page gets
a one-line description that the artifact viewer asks for. Links to the home page name
index.html, because the viewer does not serve a folder address. Nothing else changes.
The published site is never built from this output.
"""
import pathlib
import re
import shutil
import sys

SEARCH = {
    "index.html": "Draft of the Ladder company website. The home page opens on a large headline about the senior hires a small company lacks, with three product stages drawn as rising steps: Ladder learns the company, tells it what it should have and helps create it, and helps automate what is ready. Sections follow for each stage with a sample company brain, a maturity board explored function by function, and an automation menu, then common questions and a contact band.",
    "demo.html": "Five-step clickable product demo for Ladder on an invented sample company. A viewer steps through connected sources, a question answered from the company brain with its sources, a maturity board of tiles showing what is missing, a drafted document with a decision to make, and what changed afterwards including an automation menu.",
    "docs.html": "Documentation page for Ladder. It lists where to read how the product works: the overview and the reference model on GitHub, and a background essay on the site.",
    "can-your-company-be-read.html": "The essay Can Your Company Be Read?, set as a long-form article page with serif type, footnotes and a link to the Ladder demo.",
}
FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600;700&family=Spectral:ital,wght@0,400;0,500;0,600;1,400&display=swap">'


def main(src, out):
    src, out = pathlib.Path(src), pathlib.Path(out)
    (out / "assets").mkdir(parents=True, exist_ok=True)
    for name, text in SEARCH.items():
        html = (src / name).read_text(encoding="utf-8")
        html, n = re.subn(r'(<link rel="preload"[^>]*as="font"[^>]*>\n)+', FONTS + "\n", html, count=1)
        if n != 1:
            sys.exit(name + ": font preload lines not found")
        marker = '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
        if marker not in html:
            sys.exit(name + ": viewport line not found")
        html = html.replace(marker, marker + '<meta name="claude:search" content="' + text + '">\n', 1)
        html = html.replace('href="./#', 'href="index.html#').replace('href="./"', 'href="index.html"')
        (out / name).write_text(html, encoding="utf-8")
    css = (src / "assets" / "site.css").read_text(encoding="utf-8")
    css = "".join(line for line in css.splitlines(keepends=True) if not line.startswith("@font-face"))
    (out / "assets" / "site.css").write_text(css, encoding="utf-8")
    for name in ("site.js", "sample.js", "logo.svg"):
        shutil.copyfile(src / "assets" / name, out / "assets" / name)
    demo = (src / "assets" / "demo.js").read_text(encoding="utf-8").replace('href="./#', 'href="index.html#')
    (out / "assets" / "demo.js").write_text(demo, encoding="utf-8")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
