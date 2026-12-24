"""Project pages: GitHub facts, diagram clean-up and the page checker. No remote calls."""

import json
import sys
from pathlib import Path

import pytest

SCRIPTS = Path(__file__).parents[1]
sys.path[:0] = [str(SCRIPTS / "build"), str(SCRIPTS / "verify")]
import check_project_docs as docs  # noqa: E402
import project_diagrams as diagrams  # noqa: E402
import project_facts as facts  # noqa: E402

REPO = {"private": False, "html_url": "https://github.com/a/b", "created_at": "2024-01-02T00:00:00Z", "pushed_at": "2999-01-01T00:00:00Z",
        "stargazers_count": 3, "forks_count": 1, "archived": True, "fork": False, "license": None}


def answers(repo: dict):
    def gh(path: str, *args: str) -> str:
        if path.endswith("/languages"):
            return json.dumps({"Python": 990, "Shell": 9, "Batchfile": 1})
        if "/contributors" in path:
            return json.dumps([{"login": "antoinebou12", "type": "User"}, {"login": "claude", "type": "User"}, {"login": "x[bot]", "type": "Bot"}, {"login": "friend", "type": "User"}])
        return "[]" if "?" in path or path.endswith("/releases") else json.dumps(repo)
    return gh


def test_facts_count_people_not_bots_and_never_date_the_future(monkeypatch):
    monkeypatch.setattr(facts, "gh", answers(REPO))
    monkeypatch.setattr(facts, "total", lambda *a, **k: 7)
    found = facts.facts("a/b")
    assert found["people"] == 2 and found["others"] == ["friend"]
    assert found["archived"] is True
    assert found["pushed"] < "2999"
    assert found["languages"] == [["Python", 99]]


def test_facts_refuse_a_private_repository(monkeypatch):
    monkeypatch.setattr(facts, "gh", answers({**REPO, "private": True}))
    with pytest.raises(RuntimeError, match="private"):
        facts.facts("a/b")


@pytest.mark.parametrize(("body", "expected"), [
    ("start\n:Read;\nstop", "activity"), ("class A", "class"), ("[*] --> Idle", "state"), ("usecase (Play)", "usecase"), ("[API] --> [DB]", "component"),
])
def test_diagram_kind(body, expected):
    assert diagrams.kind(body) == expected


def test_clean_svg_scales_with_the_page_and_repeats_no_id():
    svg = diagrams.clean('<?xml version="1.0"?><svg id="s" width="90px" height="40px" style="background:#fff" viewBox="0 0 90 40"><title>t</title><g id="g"><text font-family="Arial">A</text></g></svg>')
    assert svg.startswith('<svg width="90" height="40" aria-hidden="true"')
    assert " id=" not in svg and "font-family" not in svg and "<title>" not in svg


PAGE = """---
title: "Demo"
description: "A small demo project that exists only to check the page checker, for tests."
docs: true
---
## How
{{< sequence title="t" >}}
actors: A | B
A -> B: hi
{{< /sequence >}}
{{< walk lang="python" file="a.py" url="https://github.com/a/b/blob/0123456789012345678901234567890123456789/a.py#L1-L2" >}}
x = 1
y = 2
===
1-2 | Two lines
{{< /walk >}}
"""


@pytest.fixture
def page(tmp_path, monkeypatch):
    monkeypatch.setattr(docs, "ROOT", tmp_path)
    folder = tmp_path / "notes/demo"
    folder.mkdir(parents=True)
    (tmp_path / "hugo/assets/project-icons").mkdir(parents=True)
    (tmp_path / "hugo/assets/project-icons/demo.svg").write_text("<svg/>")

    def write(en: str = PAGE, fr: str = PAGE):
        (folder / "index.md").write_text(en, encoding="utf-8")
        (folder / "index.fr.md").write_text(fr, encoding="utf-8")
        return docs.check(folder, online=False)
    return write


def test_checker_accepts_a_good_page(page):
    assert page() == []


@pytest.mark.parametrize(("change", "problem"), [
    (("1-2 | Two", "1-9 | Two"), "does not fit"),
    (("## How", "## How\nA seamless tool."), "word to avoid"),
    (("## How", "## How\nHost 192.168.1.4"), "looks private"),
    (("0123456789012345678901234567890123456789", "main"), "walk url"),
    (("## How", "## How\n{{< diagram \"missing\" \"c\" >}}"), "not drawn"),
    (("y = 2", "y = 3"), "quote different code"),
    (("## How", "## How\n## More"), "same parts"),
])
def test_checker_reports(page, change, problem):
    assert any(problem in found for found in page(en=PAGE.replace(*change)))
