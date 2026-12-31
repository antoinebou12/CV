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
BRANCH = {"ChitUI": "changes"}  # forks whose page describes a branch other than the default one
GONE = {"ipc-toolkit"}  # my fork was deleted: its last facts stay, with the address of the original project
KINDS = {".js": "JavaScript", ".html": "HTML", ".py": "Python", ".css": "CSS"}
OUTSIDE = re.compile(r"(^|/)(vendor|node_modules|lib)/|\.min\.")  # libraries copied into the repository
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


def branch_facts(full_name: str, branch: str) -> dict:
    """GitHub describes the default branch only. These figures are read from another one."""
    last = json.loads(gh(f"repos/{full_name}/commits/{branch}"))
    tree = json.loads(gh(f"repos/{full_name}/git/trees/{branch}?recursive=1"))["tree"]
    sizes: dict[str, int] = {}
    for file in tree:
        kind = KINDS.get(Path(file["path"]).suffix)
        if kind and not OUTSIDE.search(file["path"]):
            sizes[kind] = sizes.get(kind, 0) + file["size"]
    whole = sum(sizes.values()) or 1
    return {
        "pushed": last["commit"]["committer"]["date"][:10],
        "commits": total(f"repos/{full_name}/commits?sha={branch}"),
        "my_commits": total(f"repos/{full_name}/commits?sha={branch}&author={ME}"),
        "languages": [[k, round(100 * v / whole)] for k, v in sorted(sizes.items(), key=lambda kv: -kv[1])],
    }


def facts(full_name: str) -> dict:
    repo = json.loads(gh(f"repos/{full_name}"))
    if repo["private"]:
        raise RuntimeError(f"{full_name} is private")
    sizes = json.loads(gh(f"repos/{full_name}/languages"))
    people = [p for p in json.loads(gh(f"repos/{full_name}/contributors?per_page=100")) if p["type"] == "User" and p["login"] not in HELPERS]
    whole = sum(sizes.values()) or 1
    found = {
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
    if branch := BRANCH.get(full_name.split("/")[-1]):
        found |= branch_facts(full_name, branch)
        found["people"] = len({*found["others"], ME}) if found["my_commits"] else found["people"]
    return found


def main() -> None:
    names = {name: f"{ME}/{name}" for name in NEW}
    for file in ("github_inventory.json", "project_org_repositories.json"):
        for repo in json.loads((DATA / file).read_text(encoding="utf-8"))["repositories"]:
            names[repo["name"]] = re.sub(r"^https://github\.com/", "", repo["url"]).strip("/")
    last = json.loads((DATA / "project_facts.json").read_text(encoding="utf-8"))["repositories"]
    names = {name: full_name for name, full_name in names.items() if name not in GONE}
    with ThreadPoolExecutor(8) as pool:
        found = dict(zip(names, pool.map(facts, names.values()))) | {name: last[name] for name in GONE}
    out = {"checked": date.today().isoformat(), "repositories": dict(sorted(found.items(), key=lambda kv: kv[0].lower()))}
    (DATA / "project_facts.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{len(found)} repositories")


if __name__ == "__main__":
    main()
