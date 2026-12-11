"""Render the static credits page, optionally refreshing public GitHub credits."""
import argparse
import json
import re
import subprocess
import unicodedata
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIRECTORY = ROOT / "contributors"
SNAPSHOT = DIRECTORY / "github.json"
HANDLE = re.compile(r"[A-Za-z0-9][A-Za-z0-9-]{0,38}")


def api_lines(endpoint, query):
    result = subprocess.run(
        ["gh", "api", "--paginate", endpoint, "--jq", query],
        check=True, stdout=subprocess.PIPE, text=True,
    )
    return result.stdout.splitlines()


def discover():
    repos = api_lines("orgs/conjure-cp/repos?type=public&per_page=100",
                      ".[] | select(.fork == false) | .name")
    handles = {}
    for repo in repos:
        users = api_lines(f"repos/conjure-cp/{repo}/contributors?per_page=100",
                          '.[] | select(.type == "User") | .login')
        handles.update((user.lower(), user) for user in users)
    return [handles[key] for key in sorted(handles)]


def github_link(handle):
    if not HANDLE.fullmatch(handle):
        raise ValueError(f"Invalid GitHub handle: {handle!r}")
    return f'<a href="https://github.com/{handle}">@{handle}</a>'


def profile(person, known):
    handle = person.get("github")
    link = ""
    if handle:
        if handle.lower() in known:
            raise ValueError(f"Duplicate profile for {handle}")
        known.add(handle.lower())
        link = f" ({github_link(handle)})" if person.get("name") else github_link(handle)
    photo = ""
    if "photo" in person:
        filename = person["photo"]
        if (not re.fullmatch(r"[\w-]+\.(?:png|jpe?g|webp)", filename)
                or not (DIRECTORY / "photos" / filename).is_file()):
            raise ValueError(f"Invalid or missing photo: {filename}")
        photo = f'<img class="profile-photo" src="photos/{escape(filename)}" alt="" loading="lazy">'
    name = escape(person.get("name") or "")
    if not (name or handle):
        raise ValueError("A profile needs a name or GitHub handle")
    blurb = f'<p>{escape(person["blurb"])}</p>' if person.get("blurb") else ""
    return f'<li>{photo}<div><h3>{name}{link}</h3>{blurb}</div></li>'


def surname_key(person):
    name = person.get("name") or person.get("github") or ""
    surname = person.get("surname") or name.rsplit(" ", 1)[-1]
    key = unicodedata.normalize("NFD", f"{surname} {name}".casefold())
    return "".join(char for char in key if not unicodedata.combining(char))


def render(handles):
    profiles = json.loads((DIRECTORY / "profiles.json").read_text())
    known = set()
    page = (DIRECTORY / "template.html").read_text()
    for group in ("core", "emeritus", "contributors"):
        entries = [profile(person, known) for person in sorted(profiles[group], key=surname_key)]
        page = page.replace("{{" + group + "}}", "\n".join(entries))
    credits = {user.lower(): user for user in profiles["additional_github"] + handles}
    others = [f"<li>{github_link(credits[key])}</li>" for key in sorted(credits.keys() - known)]
    return page.replace("{{github}}", "\n".join(others))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--refresh", action="store_true", help="scan public repositories with gh")
    parser.add_argument("--check", action="store_true", help="report changes without writing")
    args = parser.parse_args()
    old = json.loads(SNAPSHOT.read_text())
    handles = discover() if args.refresh else old
    added = sorted(set(handles) - set(old), key=str.lower)
    if added:
        print("New GitHub credits:", ", ".join(added))
    outputs = {DIRECTORY / "index.html": render(handles)}
    if args.refresh:
        outputs[SNAPSHOT] = json.dumps(handles, indent=2) + "\n"
    for path, content in outputs.items():
        if not path.exists() or path.read_text() != content:
            if args.check:
                raise SystemExit(f"{path.name} needs updating. Run python3 scripts/contributors.py"
                                 + (" --refresh" if args.refresh else ""))
            path.write_text(content)


if __name__ == "__main__":
    main()
