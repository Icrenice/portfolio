import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Navbar from "./Navbar";

const stack = ["TypeScript", "Node.js", "React", "PHP", "SQL", "Docker"];

// Add one of these to /public to replace the "EA" panel. Checked at build time.
const portraitFiles = ["profile.jpg", "profile.png", "profile.webp"];

export default function Hero() {
  const portrait = portraitFiles.find((file) =>
    existsSync(join(process.cwd(), "public", file)),
  );

  return (
    <section id="top" className="p-3 md:p-5">
      <div className="relative overflow-hidden rounded-2xl bg-paper shadow-[0_1px_0_rgba(20,20,20,0.04),0_30px_60px_-30px_rgba(20,20,20,0.25)] ring-1 ring-stone/60">
        <div className="grid lg:grid-cols-[1fr_1fr]">
          {/* Left: copy */}
          <div className="flex flex-col">
            <Navbar />

            <div className="flex flex-1 flex-col justify-center px-6 pb-14 pt-10 md:px-12 lg:pb-20 lg:pt-16">
              <p className="eyebrow">Hello, I&apos;m Eric</p>

              <h1 className="mt-6 max-w-xl font-serif text-[2.6rem] leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]">
                Full Stack Developer building from interface to infrastructure.
              </h1>

              <p className="mt-7 max-w-md text-[0.95rem] leading-relaxed text-muted">
                I design and build web applications and backend systems, working
                across APIs, databases, application logic and deployment.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <a
                  href="#work"
                  className="inline-flex items-center gap-3 rounded-md bg-ink px-5 py-3.5 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-paper transition hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  View my work <span aria-hidden="true">→</span>
                </a>

                <a
                  href="/cv/Eric_Abrokwah_CV_051026.pdf"
                  className="inline-flex items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-ink transition hover:text-accent"
                >
                  Download CV <span aria-hidden="true">→</span>
                </a>
              </div>

              <a
                href="#about"
                className="mt-16 hidden items-center gap-3 text-[0.625rem] font-medium uppercase tracking-[0.2em] text-muted transition hover:text-ink lg:inline-flex"
              >
                <span className="h-1 w-1 rounded-full bg-accent" />
                Scroll down <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Right: visual panel */}
          <div className="relative min-h-[520px] overflow-hidden bg-paper-deep lg:min-h-[640px]">
            {portrait ? (
              <Image
                src={`/${portrait}`}
                alt="Portrait of Eric Abrokwah"
                fill
                preload
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-top"
              />
            ) : (
              <>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(115deg,transparent_0%,transparent_38%,rgba(255,255,255,0.55)_44%,transparent_52%,transparent_60%,rgba(255,255,255,0.35)_66%,transparent_74%)]"
                />
                <div
                  aria-hidden="true"
                  className="absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-stone/70 blur-3xl"
                />

                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="select-none font-serif text-[12rem] leading-none tracking-tighter text-ink/[0.07] sm:text-[16rem] lg:text-[20rem]"
                  >
                    EA
                  </span>
                </div>

                <div className="absolute left-6 top-8 md:left-10 md:top-10">
                  <p className="eyebrow">Based in</p>
                  <p className="mt-1 text-sm text-ink">The Netherlands</p>
                </div>

                <ul className="absolute left-6 top-28 hidden space-y-2 md:left-10 sm:block">
                  {stack.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-xs text-ink/70"
                    >
                      <span className="h-px w-4 bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <div className="absolute bottom-6 right-6 w-[17rem] rounded-xl bg-paper/85 p-5 shadow-lg shadow-ink/10 ring-1 ring-white/60 backdrop-blur md:bottom-10 md:right-10">
              <p className="flex items-center gap-2 text-[0.625rem] font-medium uppercase tracking-[0.18em] text-ink">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-600" />
                </span>
                Open to opportunities
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/80">
                Junior backend &amp; full stack roles, remote worldwide.
              </p>
              <a
                href="#contact"
                className="mt-4 inline-flex items-center gap-2 text-[0.625rem] font-medium uppercase tracking-[0.18em] text-ink transition hover:text-accent"
              >
                Get in touch <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
