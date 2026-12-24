"""Read each project's age, commits, people, languages and state from GitHub into hugo/data/project_facts.json.

Usage: python scripts/build/project_facts.py            (needs a signed-in `gh`)
Only public repositories are read: a private one stops the run.
"""
import json
import re
import subprocess
from concurrent.futures import ThreadPoolExecutor
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / "hugo/data"
ME = "antoinebou12"
NEW = ("ReviewHelper", "Spec-Driven-Helper")  # newer than the inventory files
HELPERS = {"claude", "actions-user", "fossabot"}  # automation listed as people


def gh(path: str, *args: str):
    for _ in range(3):  # the API drops a connection now and then
        run = subprocess.run(["gh", "api", path, *args], capture_output=True, text=True, encoding="utf-8")
        if not run.returncode:
            return run.stdout
    raise RuntimeError(f"{path}: {run.stderr.strip()[:200]}")


def total(path: str) -> int:
    """GitHub gives no count, but the last page number of a list with one item per page is the count."""
    out = gh(f"{path}{'&' if '?' in path else '?'}per_page=1", "-i")
    last = re.search(r'[?&]page=(\d+)[^>]*>; rel="last"', out)
    return int(last[1]) if last else len(json.loads(out[out.index("\n[") :] if "\n[" in out else "[]"))


def facts(full_name: str) -> dict:
    repo = json.loads(gh(f"repos/{full_name}"))
    if repo["private"]:
        raise RuntimeError(f"{full_name} is private")
    sizes = json.loads(gh(f"repos/{full_name}/languages"))
    people = [p for p in json.loads(gh(f"repos/{full_name}/contributors?per_page=100")) if p["type"] == "User" and p["login"] not in HELPERS]
    whole = sum(sizes.values()) or 1
    return {
        "url": repo["html_url"],
        "created": repo["created_at"][:10],
        "pushed": min(repo["pushed_at"][:10], date.today().isoformat()),  # GitHub answers in UTC
        "stars": repo["stargazers_count"],
        "forks": repo["forks_count"],
        "archived": repo["archived"],
        "fork_of": repo["parent"]["full_name"] if repo["fork"] else None,
        "license": (repo["license"] or {}).get("spdx_id") if (repo["license"] or {}).get("spdx_id") != "NOASSERTION" else None,
        "commits": total(f"repos/{full_name}/commits"),
        "my_commits": total(f"repos/{full_name}/commits?author={ME}"),
        "people": len(people) if len(people) < 90 else total(f"repos/{full_name}/contributors"),
        "others": [p["login"] for p in people if p["login"] != ME][:6],
        "releases": total(f"repos/{full_name}/releases"),
        "languages": [[name, round(100 * size / whole)] for name, size in list(sizes.items())[:6] if size / whole >= 0.01],
    }


def main() -> None:
    names = {name: f"{ME}/{name}" for name in NEW}
    for file in ("github_inventory.json", "project_org_repositories.json"):
        for repo in json.loads((DATA / file).read_text(encoding="utf-8"))["repositories"]:
            names[repo["name"]] = re.sub(r"^https://github\.com/", "", repo["url"]).strip("/")
    with ThreadPoolExecutor(8) as pool:
        found = dict(zip(names, pool.map(facts, names.values())))
    out = {"checked": date.today().isoformat(), "repositories": dict(sorted(found.items(), key=lambda kv: kv[0].lower()))}
    (DATA / "project_facts.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{len(found)} repositories")


if __name__ == "__main__":
    main()
