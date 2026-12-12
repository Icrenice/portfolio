const groups = [
  {
    title: "Backend",
    items: ["PHP", "Node.js", "REST APIs", "SQL", "API Integrations"],
  },
  {
    title: "Languages",
    items: ["JavaScript / TypeScript", "PHP", "Python", "C#", "Java"],
  },
  {
    title: "Infrastructure & Tools",
    items: ["Docker", "Git", "GitHub Actions", "CI/CD"],
  },
];

export default function Engineering() {
  return (
    <section
      id="engineering"
      className="mx-auto w-full max-w-7xl scroll-mt-6 px-6 py-24 md:px-12 md:py-32"
    >
      <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="eyebrow">Skills</p>
          <h2 className="mt-5 max-w-sm font-serif text-4xl leading-[1.12] tracking-tight md:text-[2.75rem]">
            Technologies I <span className="italic text-accent">work with.</span>
          </h2>
          <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-muted">
            I work across application development, APIs, databases and
            deployment, choosing technologies based on the needs of the system
            rather than a single fixed stack.
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          {groups.map((group, index) => (
            <div key={group.title}>
              <p className="font-serif text-sm text-accent">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 border-b border-stone pb-4 eyebrow">
                {group.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {group.items.map((item) => (
                  <li key={item} className="text-[0.95rem] text-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
