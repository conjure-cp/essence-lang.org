# essence-lang.org

The community home page for Essence and Conjure.

The site uses Next.js and Tailwind CSS. Edit `app/page.tsx` for the home
page and `app/navigation.tsx` for the shared tabs. The Playground uses
the editor and runner from [essence-tutor](https://github.com/conjure-cp/essence-tutor).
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

Next.js compiles the Playground directly from the neighbouring Tutor checkout.
The `@/` alias in `tsconfig.json` points to Tutor's `src/` directory, and Tailwind
scans both projects. When upgrading React, Next.js or Tailwind, check the
versions in both lockfiles.

## Hosting

Choose **GitHub Actions** in **Settings → Pages** and keep `essence-lang.org`
as the custom domain. The Pages workflow publishes `out/` on pushes to
`main`, nightly at 03:17 UTC and on manual dispatch.

The workflow uses Tutor's `main` by default. To test a particular Playground
revision, set the website's Actions repository variable `ESSENCE_TUTOR_REF`
to its full Tutor commit SHA. Remove the variable to resume tracking `main`.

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
CLI and review the changes to `contributors/github.json` and preview the page.
The scan uses GitHub's commit contributors for every public, non-fork
repository owned by conjure-cp, including archived repositories. It skips
accounts GitHub classifies as bots and anonymous commits. Commit attribution
can miss work such as reviews, issue reports, or contributions under an
unlinked email address. Use `additional_github` in `profiles.json` for known
contributors who should appear in the handle list even when the scan misses them.

CI validates profiles and handles on pushes to main and pull requests. A weekly
or manually dispatched check also scans GitHub and fails on drift, listing
new handles in the log. Maintainers can run the refresh command and submit
the resulting changes for review.
