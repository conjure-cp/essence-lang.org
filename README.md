# essence-lang.org

The community home page for Essence and Conjure.

This is a static site using Bootstrap CSS, with no build step. Both pages load GoatCounter analytics asynchronously.
Edit `index.html` for content and `assets/site.css` for local styles.
Bootstrap 5.3.3 is vendored in `assets/bootstrap.min.css`, with its MIT
licence in `assets/bootstrap.LICENSE`.

## Preview

Run `python3 -m http.server 8000` from this directory and open
<http://localhost:8000>.

## Hosting

GitHub Pages serves the root of the `main` branch. `CNAME` configures the
custom domain `essence-lang.org`.

## Adding a contributor profile

Open a pull request adding an entry to the `contributors` array in
`contributors/profiles.json`. For example:

```json
{"name": "Your full name", "github": "your-handle", "blurb": "Wrote the tutorial on modelling with sets."}
```

All fields are optional except that a profile needs a name or a GitHub handle.
Profiles are sorted by surname. If your surname is more than the last word of
your display name, set `surname` to the name you want to sort under.
For a photo, add a PNG, JPEG, or WebP file in `contributors/photos/` and set
`"photo": "your-handle.jpg"` to its filename. A GitHub handle moves your
credit from the automatic list to your profile. Contributions to research,
teaching, and documentation are welcome even without a GitHub account.
Maintainers curate the `core` and `emeritus` arrays. The emeritus section
recognises past contributors whose work has had a lasting influence on the project.

Run `python3 scripts/contributors.py` and include the updated
`contributors/index.html` in your PR. Preview at `/contributors/` using the
local server above. Edit `contributors/template.html` for page layout.

## Updating GitHub credits

Run `python3 scripts/contributors.py --refresh` with an authenticated GitHub
CLI and review the changes to `contributors/github.json` and the page.
The scan uses GitHub's commit contributors for every public, non-fork
repository owned by conjure-cp, including archived repositories. It skips
accounts GitHub classifies as bots and anonymous commits. Commit attribution
can miss work such as reviews, issue reports, or contributions under an
unlinked email address. Use `additional_github` in `profiles.json` for known
contributors who should appear in the handle list even when the scan misses them.

CI verifies the rendered page on pushes to main and pull requests. A weekly
or manually dispatched check also scans GitHub and fails on drift, listing
new handles in the log. Maintainers can run the refresh command and submit
the resulting changes for review.
