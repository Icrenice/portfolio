const focus = [
  "Backend & API development",
  "Full stack web applications",
  "Databases & data modelling",
  "Docker, testing & CI/CD",
];

const facts = [
  { label: "Education", value: "BSc ICT" },
  { label: "Based in", value: "The Netherlands" },
  { label: "Availability", value: "Remote, worldwide" },
];

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-7xl scroll-mt-6 px-6 py-24 md:px-12 md:py-32"
    >
      <div className="grid gap-14 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
        <div>
          <p className="eyebrow">About me</p>

          <h2 className="mt-5 max-w-lg font-serif text-4xl leading-[1.12] tracking-tight md:text-[2.75rem]">
            Building reliable software with{" "}
            <span className="italic text-accent">purpose.</span>
          </h2>

          <div className="mt-8 max-w-xl space-y-5 text-[0.95rem] leading-relaxed text-muted">
            <p>
              I&apos;m a Full Stack Developer with a BSc in ICT. I enjoy working
              across the full application lifecycle, from user facing features
              to designing APIs, working with databases and integrating external
              systems.
            </p>
            <p>
              My experience includes PHP and Node.js backend development,
              JavaScript and TypeScript applications, SQL databases and REST
              APIs, alongside Python, C# and Java. I&apos;m especially
              interested in the infrastructure around software: Docker,
              automated testing and CI/CD workflows.
            </p>
          </div>

          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-6 border-t border-stone pt-6">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="eyebrow">{fact.label}</dt>
                <dd className="mt-2 text-sm text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-10 space-y-3">
            {focus.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm text-ink"
              >
                <span className="h-1 w-1 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>

          <a
            href="/cv/Eric_Abrokwah_CV_051026.pdf"
            className="mt-10 inline-flex items-center gap-3 rounded-md bg-ink px-5 py-3.5 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-paper transition hover:bg-ink/85"
          >
            Read my CV <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Desk-style quote card */}
        <div className="relative flex min-h-[460px] items-end overflow-hidden rounded-2xl bg-paper-deep p-8 ring-1 ring-stone/60">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-stone/80 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute right-8 top-8 origin-top-right rotate-90 text-[0.625rem] uppercase tracking-[0.3em] text-muted"
          >
            Principles
          </div>

          <figure className="relative mx-auto w-full max-w-sm">
            <div className="rounded-lg bg-ink p-8 shadow-2xl shadow-ink/30">
              <blockquote className="font-serif text-2xl leading-snug text-paper md:text-[1.75rem]">
                Keep it simple.
                <br />
                Make it reliable.
                <br />
                <span className="italic text-accent">Ship it.</span>
              </blockquote>
              <div className="mt-8 flex gap-1.5" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-paper/30" />
                <span className="h-1.5 w-1.5 rounded-full bg-paper/30" />
                <span className="h-1.5 w-1.5 rounded-full bg-paper/30" />
              </div>
            </div>
            <div aria-hidden="true" className="mx-auto h-8 w-3 bg-ink/80" />
            <div
              aria-hidden="true"
              className="mx-auto h-1.5 w-28 rounded-sm bg-ink/80"
            />
            <figcaption className="sr-only">Working principles</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
