"""Check contributor profiles and optionally refresh public GitHub credits."""
import argparse
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIRECTORY = ROOT / "contributors"
SNAPSHOT = DIRECTORY / "github.json"
HANDLE = re.compile(r"[A-Za-z0-9][A-Za-z0-9-]{0,38}")

# gh api --paginate uses endCursor and pageInfo to fetch every page.
MERGED_AUTHORS = """
query($repo: String!, $endCursor: String) {
  repository(owner: "conjure-cp", name: $repo) {
    pullRequests(states: MERGED, first: 100, after: $endCursor) {
      nodes { author { ... on User { login } } }
      pageInfo { hasNextPage endCursor }
    }
  }
}
"""


def api_lines(endpoint, query, *args):
    result = subprocess.run(
        ["gh", "api", "--paginate", endpoint, "--jq", query, *args],
        check=True, stdout=subprocess.PIPE, text=True,
    )
    return result.stdout.splitlines()


def discover():
    repos = api_lines("orgs/conjure-cp/repos?type=public&per_page=100",
                      ".[] | select(.fork == false) | .name")
    handles = {}
    for repo in repos:
        contributors = api_lines(f"repos/conjure-cp/{repo}/contributors?per_page=100",
                                 '.[] | select(.type == "User") | .login')
        authors = api_lines("graphql", ".data.repository.pullRequests.nodes[].author.login // empty",
                            "-f", f"query={MERGED_AUTHORS}", "-f", f"repo={repo}")
        handles.update((user.lower(), user) for user in contributors + authors)
    return [handles[key] for key in sorted(handles)]


def validate(handles):
    profiles = json.loads((DIRECTORY / "profiles.json").read_text())
    known = set()
    for group in ("core", "emeritus", "contributors"):
        for person in profiles[group]:
            handle = person.get("github")
            if not (person.get("name") or handle):
                raise ValueError("A profile needs a name or github handle")
            if handle:
                if not HANDLE.fullmatch(handle):
                    raise ValueError(f"Invalid GitHub handle: {handle!r}")
                if handle.lower() in known:
                    raise ValueError(f"Duplicate profile for {handle}")
                known.add(handle.lower())
            if person.get("photo"):
                photo = person["photo"]
                if (not re.fullmatch(r"[\w-]+\.(?:png|jpe?g|webp)", photo)
                        or not (ROOT / "public" / "contributors" / "photos" / photo).is_file()):
                    raise ValueError(f"Invalid or missing photo: {photo!r}")
    for handle in handles:
        if not HANDLE.fullmatch(handle):
            raise ValueError(f"Invalid GitHub handle: {handle!r}")


def report_changes(old, handles):
    """The refresh workflow uses this output as the pull request description."""
    added = set(handles) - set(old)
    removed = set(old) - set(handles)
    print("This updates the GitHub credits on the Contributors page using the latest commit data from conjure-cp.")
    for heading, changes in [("Added", added), ("Removed", removed)]:
        if changes:
            names = ", ".join(f"`{name}`" for name in sorted(changes, key=str.lower))
            print(f"\n**{heading}** {names}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--refresh", action="store_true", help="scan public repositories with gh")
    parser.add_argument("--check", action="store_true", help="validate profiles and report changes without writing")
    args = parser.parse_args()
    old = json.loads(SNAPSHOT.read_text())
    handles = discover() if args.refresh else old
    validate(handles)
    if args.refresh:
        content = json.dumps(handles, indent=2) + "\n"
        if content == SNAPSHOT.read_text():
            return
        report_changes(old, handles)
        if args.check:
            raise SystemExit("github.json needs updating. Run python3 scripts/contributors.py --refresh")
        SNAPSHOT.write_text(content)


if __name__ == "__main__":
    main()
