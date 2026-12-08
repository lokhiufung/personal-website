from html.parser import HTMLParser
from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
HOME = ROOT / "index.html"
RESUME = ROOT / "resume" / "index.html"
VOID_ELEMENTS = {
    "area", "base", "br", "col", "embed", "hr", "img", "input",
    "link", "meta", "param", "source", "track", "wbr",
}


class Element:
    def __init__(self, tag, attrs):
        self.tag = tag
        self.attrs = {key: value or "" for key, value in attrs}
        self.children = []
        self._content = []

    @property
    def text(self):
        raw = "".join(
            item.text if isinstance(item, Element) else item
            for item in self._content
        )
        return " ".join(raw.split())

    def find_all(self, *, tag=None, cls=None, id=None):
        matches = []
        for child in self.children:
            classes = child.attrs.get("class", "").split()
            if (
                (tag is None or child.tag == tag)
                and (cls is None or cls in classes)
                and (id is None or child.attrs.get("id") == id)
            ):
                matches.append(child)
            matches.extend(child.find_all(tag=tag, cls=cls, id=id))
        return matches


class TreeParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Element("document", [])
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        node = Element(tag, attrs)
        self.stack[-1].children.append(node)
        self.stack[-1]._content.append(node)
        if tag not in VOID_ELEMENTS:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        node = Element(tag, attrs)
        self.stack[-1].children.append(node)
        self.stack[-1]._content.append(node)

    def handle_endtag(self, tag):
        for index in range(len(self.stack) - 1, 0, -1):
            if self.stack[index].tag == tag:
                del self.stack[index:]
                break

    def handle_data(self, data):
        self.stack[-1]._content.append(data)


def parse(path: Path) -> Element:
    parser = TreeParser()
    parser.feed(path.read_text(encoding="utf-8"))
    parser.close()
    return parser.root


class SeoNavContactResumeContract(unittest.TestCase):
    def test_homepage_allows_search_engine_indexing(self):
        home = parse(HOME)
        robots_metas = [
            meta for meta in home.find_all(tag="meta")
            if meta.attrs.get("name", "").lower() == "robots"
        ]
        for meta in robots_metas:
            content = meta.attrs.get("content", "").lower()
            self.assertNotIn("noindex", content)
            self.assertNotIn("nofollow", content)
        self.assertEqual(robots_metas, [])

    def test_homepage_top_nav_includes_resume_link(self):
        home = parse(HOME)
        nav_list = home.find_all(tag="ul", cls="nav-links")[0]
        nav_links = [
            (link.text, link.attrs.get("href"))
            for link in nav_list.find_all(tag="a", cls="nav-link")
        ]
        self.assertIn(("Resume", "resume/index.html"), nav_links)
        self.assertEqual(
            nav_links,
            [
                ("Home", "#home"),
                ("Case Studies", "#case-studies"),
                ("Blog", "#blog"),
                ("Resume", "resume/index.html"),
                ("Contact", "#contact"),
            ],
        )

    def test_homepage_contact_card_includes_email_telegram_and_github(self):
        home = parse(HOME)
        contact = home.find_all(tag="section", id="contact")[0]
        card = contact.find_all(tag="div", cls="card")[0]
        anchors = card.find_all(tag="a")
        self.assertEqual(
            [(a.attrs.get("href"), a.text) for a in anchors],
            [
                ("mailto:lokhiufung123@gmail.com", "lokhiufung123@gmail.com"),
                ("https://t.me/molamolahehe", "Telegram · @molamolahehe"),
                ("https://github.com/lokhiufung", "GitHub · lokhiufung"),
            ],
        )
        telegram_link = anchors[1]
        svgs = telegram_link.find_all(tag="svg")
        self.assertEqual(len(svgs), 1)
        self.assertEqual(svgs[0].attrs.get("aria-hidden"), "true")

    def test_resume_nav_points_to_case_studies_and_valid_homepage_anchors(self):
        home = parse(HOME)
        home_ids = {
            node.attrs["id"]
            for node in home.find_all()
            if node.attrs.get("id")
        }
        resume = parse(RESUME)
        nav_list = resume.find_all(tag="ul", cls="nav-links")[0]
        nav_links = [
            (link.text, link.attrs.get("href"))
            for link in nav_list.find_all(tag="a", cls="nav-link")
        ]
        self.assertIn(("Case Studies", "../index.html#case-studies"), nav_links)
        self.assertNotIn("../index.html#projects", [href for _, href in nav_links])
        for _, href in nav_links:
            if href and href.startswith("../index.html#"):
                fragment = href.split("#", 1)[1]
                self.assertIn(fragment, home_ids, f"Broken anchor {href}")

    def test_resume_bridges_may_2023_to_jun_2025_gap(self):
        resume = parse(RESUME)
        entries = resume.find_all(tag="article", cls="resume-entry")
        dates = [
            entry.find_all(tag="div", cls="resume-entry-heading")[0]
            .find_all(tag="span")[0]
            .text
            for entry in entries
        ]
        self.assertEqual(
            dates[:3],
            ["Jun 2025–Present", "Jun 2023–May 2025", "Oct 2022–May 2023"],
        )

        bridge = entries[1]
        heading = bridge.find_all(tag="div", cls="resume-entry-heading")[0]
        self.assertEqual(
            heading.find_all(tag="h3")[0].text,
            "Founding Quantitative Engineer",
        )
        self.assertEqual(
            bridge.find_all(tag="p", cls="resume-company")[0].text,
            "Algorithmic Trading Ventures (PFund.ai & Systematic Futures R&D)",
        )
        bullets = [li.text for li in bridge.find_all(tag="li")]
        self.assertEqual(
            bullets,
            [
                "Delivered a mean-reversion trading strategy from concept to live capital in 2 weeks (1 week to paper trading, 1 week to live) by running tight MVP deployment loops driven by daily live execution feedback.",
                "Replaced ad-hoc discretionary analysis with reproducible quantitative research by architecting automated historical market-data ingestion pipelines, structured time-series databases, and a modular Python trading framework from scratch.",
                "Converted discretionary futures trading rules into deterministic software across co-founder collaborations, standardizing signal formalization, backtest validation, and order lifecycle handling.",
            ],
        )
        tags = [
            span.text
            for span in bridge.find_all(tag="div", cls="resume-tags")[0].find_all(tag="span")
        ]
        self.assertEqual(
            tags,
            ["Python", "Market Data Pipelines", "Time-Series DB", "Systematic Futures", "Rapid Prototyping"],
        )


if __name__ == "__main__":
    unittest.main()
