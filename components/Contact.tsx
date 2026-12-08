import { nav, site } from "@/lib/content";
import Reveal from "./Reveal";
import { ArrowUpRight, GitHubIcon, LinkedInIcon, PhoneIcon } from "./Icons";

export default function Contact() {
  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="relative overflow-hidden px-5 pb-20 pt-28 sm:px-8 md:pt-40"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-60 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-accent/15 blur-[160px]"
        />
        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
              <span className="relative flex h-2 w-2">
                <span className="ping absolute inline-flex h-full w-full rounded-full bg-accent" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {site.availability} · {site.locationNote}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="contact-title"
              className="mt-8 font-display text-[15vw] font-semibold leading-[0.9] tracking-[-0.04em] sm:text-[12vw] lg:text-[10rem]"
            >
              Let&rsquo;s work <span className="text-accent">together.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <a
              href={`mailto:${site.email}`}
              className="group mt-12 inline-flex max-w-full items-center gap-4 border-b border-line pb-3 font-display text-xl font-medium tracking-tight transition-colors hover:border-accent hover:text-accent sm:text-4xl"
            >
              <span className="truncate">{site.email}</span>
              <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform duration-500 group-hover:rotate-45 sm:h-8 sm:w-8" />
            </a>
          </Reveal>
          <Reveal delay={0.18}>
            <ul className="mt-10 flex flex-wrap gap-3" aria-label="Other ways to reach me">
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm transition-colors hover:border-accent hover:text-accent"
                >
                  <LinkedInIcon /> LinkedIn <span className="sr-only">(opens in new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm transition-colors hover:border-accent hover:text-accent"
                >
                  <GitHubIcon /> GitHub <span className="sr-only">(opens in new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm transition-colors hover:border-accent hover:text-accent"
                >
                  <PhoneIcon /> {site.phone}
                </a>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-line px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>© 2026 {site.name}. Designed &amp; built in Los Angeles.</p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="link-underline pb-0.5 hover:text-ink">
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#top" className="link-underline pb-0.5 hover:text-ink">
                  Back to top ↑
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </footer>
    </>
  );
}
