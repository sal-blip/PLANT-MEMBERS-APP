"""Check a deployed build with JavaScript off. Uses only public GETs."""
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import Request, urlopen
from xml.etree import ElementTree
import argparse
import json


class Head(HTMLParser):
    def __init__(self):
        super().__init__()
        self.fields = {}
        self.in_title = False

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        if tag == "title":
            self.in_title = True
        if tag == "meta":
            key = attr.get("property", attr.get("name"))
            self.fields.setdefault(key, []).append(attr.get("content"))
        if tag == "link" and attr.get("rel") == "canonical":
            self.fields.setdefault("canonical", []).append(attr.get("href"))

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False

    def handle_data(self, value):
        if self.in_title:
            self.fields.setdefault("title", []).append(value)


def fetch(url, mime):
    req = Request(url, headers={"User-Agent": "facebookexternalhit/1.1", "Cache-Control": "no-cache"})
    with urlopen(req, timeout=25) as resp:
        if resp.status != 200 or resp.url != url or mime not in resp.headers.get_content_type():
            raise ValueError(f"Unexpected response from {url}")
        return resp.read(2_000_000), resp.headers.get("X-Robots-Tag", "").lower()


def verify(route):
    title, desc, image = pages[route]
    url = origin + route
    expected = {"canonical": url, "title": title, "description": desc, "og:url": url}
    for key in ["og:", "twitter:"]:
        expected.update({key+"title": title, key+"description": desc, key+"image": image})
    body, policy = fetch(host + route, "text/html")
    head = Head()
    head.feed(body.decode())
    robots = policy + " " + " ".join(head.fields.get("robots", [])).lower()
    if ("noindex" in robots) != preview:
        raise ValueError(f"{route} indexing policy {robots}")
    for key, value in expected.items():
        if head.fields.get(key) != [value]:
            raise ValueError(f"{route} missing, duplicate or stale {key}")
    if not image.startswith(origin + "/social/"):
        raise ValueError(route + " unexpected asset origin")
    data, _ = fetch(host + image[len(origin):], "image/jpeg")
    if not image.endswith("-" + sha256(data).hexdigest()[:12] + ".jpg"):
        raise ValueError(route + " image digest mismatch")
    return route


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("app", choices=["club", "drop"])
    parser.add_argument("--production", action="store_true")
    args = parser.parse_args()
    preview = not args.production
    origin, staging = {
        "club": ("https://app.houseplantclub.com", "https://preview-erblbx.overskill.app"),
        "drop": ("https://app.freeplantdrop.com", "https://preview-erybvr.overskill.app"),
    }[args.app]
    host = staging if preview else origin
    pages = json.loads((Path(__file__).parent / args.app / "src/lib/sharePages.json").read_text())
    sitemap = "/club-sitemap.xml" if preview and args.app == "club" else "/sitemap.xml"
    data, _ = fetch(host + sitemap, "xml")
    urls = [i.text for i in ElementTree.fromstring(data).iter() if i.tag.split("}")[-1] == "loc"]
    if sorted(urls) != sorted(origin + key for key in pages):
        raise ValueError("Sitemap and approved pages differ. Review the page list before release.")
    with ThreadPoolExecutor(max_workers=4) as pool:
        print(host, len(list(pool.map(verify, pages))), "pages and social images passed")
