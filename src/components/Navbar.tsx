const links = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#engineering" },
  { label: "Contact", href: "#contact" },
];

const linkClass =
  "relative py-1 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-ink/70 transition hover:text-ink";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between gap-4 px-6 py-6 md:px-12">
      <a
        href="#top"
        className="shrink-0 whitespace-nowrap font-serif text-[1.375rem] font-bold leading-none tracking-[-0.02em]"
        aria-label="Eric Abrokwah, back to top"
      >
        E.A.
      </a>

      <nav aria-label="Main" className="hidden items-center gap-8 md:flex lg:gap-4 xl:gap-5 2xl:gap-7">
        {links.map((link) => (
          <a key={link.href} href={link.href} className={linkClass}>
            {link.label}
          </a>
        ))}
      </nav>

      <a
        href="#contact"
        className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-ink px-4 py-2.5 text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-paper transition hover:bg-ink/85 md:inline-flex lg:hidden min-[85rem]:inline-flex"
      >
        Let&apos;s talk <span aria-hidden="true">→</span>
      </a>

      <details className="group relative md:hidden">
        <summary
          className="flex h-10 w-10 cursor-pointer list-none flex-col items-center justify-center gap-1.5 [&::-webkit-details-marker]:hidden"
          aria-label="Open menu"
        >
          <span className="h-px w-6 bg-ink transition group-open:translate-y-[3.5px] group-open:rotate-45" />
          <span className="h-px w-6 bg-ink transition group-open:-translate-y-[3.5px] group-open:-rotate-45" />
        </summary>

        <nav
          aria-label="Mobile"
          className="absolute right-0 top-12 z-20 flex w-56 flex-col gap-1 rounded-xl border border-stone bg-paper p-3 shadow-xl shadow-ink/10"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-ink/80 hover:bg-paper-deep"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-2 rounded-md bg-ink px-3 py-2.5 text-center text-xs font-medium uppercase tracking-[0.14em] text-paper"
          >
            Let&apos;s talk →
          </a>
        </nav>
      </details>
    </header>
  );
}
