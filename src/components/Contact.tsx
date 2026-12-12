const channels = [
  {
    label: "Email",
    href: "mailto:eric.abrokwah.dev@gmail.com",
    external: false,
  },
  { label: "GitHub", href: "https://github.com/Icrenice", external: true },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/eric-abrokwah-195b12263/",
    external: true,
  },
  {
    label: "CV (PDF)",
    href: "/cv/Eric_Abrokwah_CV_051026.pdf",
    external: false,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-6 p-3 md:p-5">
      <div className="rounded-2xl bg-ink px-6 pb-8 pt-20 text-paper md:px-12 md:pt-28">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow !text-paper/50">Contact</p>

          <div className="mt-6 flex flex-col justify-between gap-14 lg:flex-row lg:items-end">
            <div>
              <h2 className="max-w-2xl font-serif text-4xl leading-[1.1] tracking-tight md:text-6xl">
                Let&apos;s build something{" "}
                <span className="italic text-accent">useful.</span>
              </h2>
              <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-paper/60">
                I&apos;m open to junior backend and full stack opportunities,
                remote worldwide.
              </p>
              <a
                href="mailto:eric.abrokwah.dev@gmail.com"
                className="mt-10 inline-flex items-center gap-3 rounded-md bg-paper px-5 py-3.5 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-ink transition hover:bg-paper-deep"
              >
                Send an email <span aria-hidden="true">→</span>
              </a>
            </div>

            <ul className="grid min-w-64 gap-0 text-sm">
              {channels.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    {...(channel.external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="flex items-center justify-between gap-8 border-b border-paper/15 py-4 text-paper/80 transition hover:text-paper"
                  >
                    {channel.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <footer className="mt-24 flex flex-col justify-between gap-3 border-t border-paper/15 pt-8 text-xs text-paper/40 sm:flex-row">
            <p>© 2026 Eric Abrokwah</p>
            <p>Next.js · TypeScript · Tailwind CSS · Docker · GitHub Actions</p>
          </footer>
        </div>
      </div>
    </section>
  );
}
