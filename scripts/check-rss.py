"""Check built RSS on GitHub Pages. Python 3.9+, no network or third-party packages."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import xml.etree.ElementTree as ET

ROOT = Path("dist").resolve()
SITE = "https://dk-qwq.github.io/blog/"
BASE = urlsplit(SITE)
errors = []
seen = set()


def check_url(raw, label, image=False):
    url = urlsplit(raw)
    if url.scheme not in ("https", "http") or not url.netloc:
        errors.append(f"{label}: expected absolute URL, got {raw!r}")
        return
    if image and url.hostname != BASE.hostname:
        return  # Offline: remote images are outside the artifact.
    if (url.scheme, url.netloc) != (BASE.scheme, BASE.netloc) or not url.path.startswith(BASE.path):
        errors.append(f"{label}: outside {SITE}: {raw}")
        return
    path = (ROOT / unquote(url.path[len(BASE.path):], errors="strict")).resolve()
    if not image and path.is_dir():
        path = path / "index.html"
    if not path.is_relative_to(ROOT) or not path.is_file():
        errors.append(f"{label}: missing local file for {raw}")


class Images(HTMLParser):
    def handle_starttag(self, tag, attrs):
        if tag == "img":
            self.count += 1
            check_url(dict(attrs).get("src") or "", f"{self.link} img", image=True)


channel = ET.parse(ROOT / "rss.xml").find("channel")
if channel is None or not channel.findall("item"):
    raise SystemExit("rss.xml: channel or items missing")
if channel.findtext("link") != SITE:
    errors.append(f"channel/link: expected {SITE}, got {channel.findtext('link')!r}")
images = 0
for item in channel.findall("item"):
    link = item.findtext("link", "").strip()
    check_url(link, "item/link")
    if link in seen or item.findtext("guid") != link:
        errors.append(f"duplicate link or guid mismatch: {link}")
    seen.add(link)
    parser = Images()
    parser.link, parser.count = link, 0
    parser.feed(item.findtext("{http://purl.org/rss/1.0/modules/content/}encoded", ""))
    parser.close()
    images += parser.count

if errors:
    raise SystemExit("\n".join(errors))
print(f"RSS OK: {len(seen)} items, {images} image references (offline)")
