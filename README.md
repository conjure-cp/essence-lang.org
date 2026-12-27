# essence-lang.org

The community home page for Essence and Conjure.

The site uses Next.js and Tailwind CSS. Edit `app/page.tsx` for the home
page and `app/navigation.tsx` for the shared tabs. Set `fullWidth` on each
tab to `true` for a menu that spans the screen (Playground) or `false` to
match the text width (Home and Contributors).

The Playground uses
CodeMirror and the runners from [essence-tutor](https://github.com/conjure-cp/essence-tutor).
The home page links to the [standalone tutorial](https://conjure-cp.github.io/essence-tutor/).

## Preview

Check out both repositories side by side. The Tutor directory must be
named `essence-tutor`. With Node.js 24 and pnpm 10, run these commands
from the website directory.

```sh
(cd ../essence-tutor && pnpm install --frozen-lockfile)
pnpm install --frozen-lockfile
pnpm dev
```

Open <http://localhost:3000>. To check the static export, run
`pnpm build` and then `python3 -m http.server 8000 --directory out`.

Both `pnpm dev` and `pnpm build` run Tutor's `scripts/fetch-conjure.sh` to
download the latest Conjure Oxide nightly for the Playground. This requires
`sh`, `curl` and `unzip`.

Next.js compiles the Playground directly from the neighbouring Tutor checkout.
The `@/` alias in `tsconfig.json` points to Tutor's `src/` directory, and Tailwind
scans both projects. When upgrading React, Next.js or Tailwind, check the
versions in both lockfiles.

## Playground examples

The examples live in `app/playground/examples/`. Add an `.essence` file and
register it in `app/playground/page.tsx`. For a model with parameters, add
a matching `.param` file and pass `true` as the third argument to `example`.
The first entry is the default. Run parameterised models with the Local runner.

## Hosting

Choose **GitHub Actions** in **Settings → Pages** and keep `essence-lang.org`
as the custom domain. The Pages workflow builds from `main` in both repositories
and publishes `out/` on pushes to this site's `main`, nightly at 03:00 UTC
and on manual dispatch.

## Adding a contributor profile

Open a pull request adding an entry to the `contributors` array in
`contributors/profiles.json`. For example:

```json
{"name": "Your full name", "github": "your-handle", "blurb": "Wrote the tutorial on modelling with sets."}
```

All fields are optional except that a profile needs a name or a GitHub handle.
Profiles are sorted by surname. If your surname is more than the last word of
your display name, set `surname` to the name you want to sort under.
For a photo, add a PNG, JPEG, or WebP file in `public/contributors/photos/` and set
`"photo": "your-handle.jpg"` to its filename. A GitHub handle moves your
credit from the automatic list to your profile. Contributions to research,
teaching, and documentation are welcome even without a GitHub account.
Maintainers curate the `core` and `emeritus` arrays. The emeritus section
recognises past contributors whose work has had a lasting influence on the project.

Run `python3 scripts/contributors.py --check` to validate the profiles.
The page at `/contributors/` reads the JSON at build time. Edit
`app/contributors/page.tsx` for the layout.

## Updating GitHub credits

Run `python3 scripts/contributors.py --refresh` with an authenticated GitHub
CLI, review the changes to `contributors/github.json` and preview the page.
The scan includes commit contributors and authors of merged pull requests
across all public, non-fork repositories owned by conjure-cp, including
archived repositories. This credits PR authors even when GitHub cannot
link their commits to their account. The scan skips bots and missing accounts.
For contributions the scan misses, [add a profile](#adding-a-contributor-profile).

CI validates profiles and handles on pushes to `main` and on pull requests.
Every Monday at 06:17 UTC, the **Contributor credits** workflow refreshes
`contributors/github.json`. You can also run it manually on `main`.
If the list changes, the workflow opens a PR assigned to `ozgurakgun` or
updates the existing one. The description lists added and removed handles.
The changes go live once the PR is merged and the site is rebuilt.
