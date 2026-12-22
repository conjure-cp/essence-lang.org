export const metadata = {
  description: "Tools, learning materials, demos, and research from the Essence and Conjure community.",
}

export default function Home() {
  return (
    <main className="copy">
      <header>
        <h1>Essence &amp; Conjure</h1>
        <p><strong>Essence</strong> is a language for specifying combinatorial problems. <strong>Conjure</strong> is an automated modelling tool that translates Essence specifications into constraint models for automated solvers. This site brings together tools, learning materials, demos, and research from the Essence and Conjure community.</p>
      </header>

      <section aria-labelledby="demos">
        <h2 id="demos">Playground and demos</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><a href="/playground/"><strong>Conjure playground</strong></a> lets you write and run Essence in your browser using Conjure WebAssembly.</li>
          <li><strong>Essence demos:</strong> Examples of modelling and solving problems in Essence. <span className="text-neutral-600">Coming soon.</span></li>
          <li><strong>Interactive demos:</strong> Point-and-click interfaces to constraint-based applications. <span className="text-neutral-600">Coming soon.</span></li>
        </ul>
      </section>

      <section aria-labelledby="learning">
        <h2 id="learning">Learning and documentation</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><a href="https://conjure-cp.github.io/essence-tutor/"><strong>Essence Tutor</strong></a> (work in progress) introduces modelling with Essence through interactive lessons.</li>
          <li><strong>Documentation:</strong> Language reference, tool documentation, and examples. <span className="text-neutral-600">Coming soon.</span></li>
        </ul>
      </section>

      <section aria-labelledby="research">
        <h2 id="research">Research</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Papers:</strong> Publications about Essence, Conjure, and related work. <span className="text-neutral-600">Coming soon.</span></li>
        </ul>
      </section>

      <section aria-labelledby="community">
        <h2 id="community">Community and development</h2>
        <p>Meet the <a href="/contributors/">core team and contributors</a> behind Essence and Conjure.</p>
        <p>Join the <a href="https://conjure.zulipchat.com/">Conjure Zulip</a> to ask questions, discuss modelling, and follow development.</p>
        <p>Source code and issue trackers are hosted in the <a href="https://github.com/conjure-cp">conjure-cp GitHub organisation</a>. Contributions to the tools, documentation, examples, and <a href="https://github.com/conjure-cp/essence-lang.org">this site</a> are welcome.</p>
      </section>
    </main>
  )
}
