"""Check the static release and optionally build the upload archive."""
from pathlib import Path
import argparse
import json
import re
import shutil
import subprocess
import xml.etree.ElementTree as ET
from urllib.parse import urlsplit
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
site = root / "dist"
parser = argparse.ArgumentParser()
parser.add_argument("--package", action="store_true")
args = parser.parse_args()
base = "https://anonymous020786-dotcom.github.io/sellerkit-india/"
files = [f for f in sorted(site.rglob("*")) if f.is_file()]
urls = set()
titles = set()
tools = 0

for path in files:
    if path.suffix == ".js" and shutil.which("node"):
        subprocess.run(["node", "--check", str(path)], check=True)
    if path.suffix != ".html":
        continue
    page = path.read_text(encoding="utf-8")
    url = base + ("" if path.name == "index.html" else path.name)
    assert re.findall(r'<link rel="canonical" href="([^"]+)"', page) == [url], path
    assert page.count("<h1") == 1, path
    title = re.search(r"<title>(.*?)</title>", page).group(1)
    assert title and title not in titles, path
    titles.add(title)
    urls.add(url)
    graph = json.loads(page.split('application/ld+json">')[1].split("</script>")[0])["@graph"]
    assert any(n.get("url") == url for n in graph), path
    tools += any(n.get("@type") == "WebApplication" for n in graph)
    for ref in re.findall(r'(?:src|href)="([^"]+)"', page):
        link = urlsplit(ref)
        if not link.scheme and link.path:
            assert (site / link.path).is_file(), (path, link.path)

locations = [e.text for e in ET.parse(site / "sitemap.xml").findall(".//{*}loc")]
assert len(locations) == len(urls) and set(locations) == urls
assert base + "sitemap.xml" in (site / "robots.txt").read_text(encoding="utf-8")
assert tools == 47 and len(urls) == 69
print(f"Verified {len(urls)} pages, {tools} tools and {len(files)} site files.")
if args.package:
    target = root / "SellerKit-India.zip"
    with ZipFile(target, "w", ZIP_DEFLATED, compresslevel=9) as archive:
        for path in files:
            archive.write(path, path.relative_to(site))
    with ZipFile(target) as archive:
        assert archive.testzip() is None
    print(target.name)

