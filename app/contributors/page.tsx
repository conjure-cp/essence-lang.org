import data from "../../contributors/profiles.json"
import github from "../../contributors/github.json"

export const metadata = { title: "Contributors" }

type Profile = {
  name?: string
  surname?: string
  github?: string
  blurb?: string
  photo?: string
}

const profiles: {
  core: Profile[]
  emeritus: Profile[]
  contributors: Profile[]
} = data

function surnameKey({ name, surname, github }: Profile) {
  const label = name || github || ""
  return (surname || label.trim().split(/\s+/).pop()) + " " + label
}

function GitHubLink({ handle }: { handle: string }) {
  return <a href={`https://github.com/${handle}`}>@{handle}</a>
}

function Profiles({ people, core = false }: { people: Profile[]; core?: boolean }) {
  const sorted = [...people].sort((a, b) =>
    surnameKey(a).localeCompare(surnameKey(b), "en", { sensitivity: "base" })
  )
  return (
    <ul className={core ? "grid gap-3 sm:grid-cols-2" : "space-y-4"}>
      {sorted.map(({ name, github, photo, blurb }) => (
        <li key={github || name} className={`flex gap-3 ${core ? "rounded border-l-3 border-slate-500 bg-slate-50 p-4" : ""}`}>
          {photo && <img className="size-12 rounded object-cover" src={`/contributors/photos/${photo}`} alt="" loading="lazy" />}
          <div>
            <h3 className="font-semibold">
              {name}
              {github && (name ? <> (<GitHubLink handle={github} />)</> : <GitHubLink handle={github} />)}
            </h3>
            {blurb && <p className="mt-1">{blurb}</p>}
          </div>
        </li>
      ))}
    </ul>
  )
}

function otherHandles() {
  const profiled = new Set<string>()
  for (const person of [...profiles.core, ...profiles.emeritus, ...profiles.contributors]) {
    if (person.github) profiled.add(person.github.toLowerCase())
  }
  return github
    .filter(handle => !profiled.has(handle.toLowerCase()))
    .sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }))
}

export default function Contributors() {
  return (
    <main className="copy">
      <header>
        <h1>Contributors</h1>
        <p>The people who designed Essence, built Conjure, and contributed to the tools and examples around them.</p>
      </header>
      <section aria-labelledby="core">
        <h2 id="core">Core team</h2>
        <Profiles people={profiles.core} core />
      </section>
      <section aria-labelledby="emeritus">
        <h2 id="emeritus">Emeritus contributors</h2>
        <Profiles people={profiles.emeritus} />
      </section>
      <section aria-labelledby="contributors">
        <h2 id="contributors">Contributors</h2>
        <p>Contributors are listed alphabetically by surname.</p>
        <p className="mb-4">If you’ve worked on the language, code, documentation, or teaching materials, we’d love to recognise your contributions on this page. <a href="https://github.com/conjure-cp/essence-lang.org#adding-a-contributor-profile">Add your profile in a pull request</a> and tell us what you worked on.</p>
        <Profiles people={profiles.contributors} />
      </section>
      <section aria-labelledby="github">
        <h2 id="github">More contributors on GitHub</h2>
        <p className="mb-4">This list includes people GitHub credits for commits and people whose pull requests were merged across the <a href="https://github.com/conjure-cp">conjure-cp organisation</a>. If you’d like to tell us about your work, <a href="https://github.com/conjure-cp/essence-lang.org#adding-a-contributor-profile">add a short blurb in a pull request</a> and we’ll list your profile above.</p>
        <ul className="columns-2 gap-5 sm:columns-3">
          {otherHandles().map(handle => <li className="break-inside-avoid wrap-anywhere" key={handle}><GitHubLink handle={handle} /></li>)}
        </ul>
      </section>
    </main>
  )
}
