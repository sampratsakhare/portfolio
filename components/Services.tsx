import { services } from "@/lib/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Services({ index, total }: { index: number; total: number }) {
  return (
    <section id="services" aria-labelledby="services-title" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="services-title"
          index={index}
          total={total}
          eyebrow="What I do"
          title="Four ways I can help your data team."
          intro="I'm happiest owning the full path: pipelines that land data reliably, models that make it usable, and dashboards that make it matter."
        />

        <ul className="grid gap-5 md:grid-cols-2">
          {services.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={(i % 2) * 0.1} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-8 transition-[transform,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-accent/40 md:p-10">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-accent/0 blur-3xl transition-colors duration-700 group-hover:bg-accent/20"
                  />
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs text-accent">
                      {String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden
                      className="font-display text-7xl font-semibold leading-none text-white/[0.04] transition-colors duration-500 group-hover:text-accent/15"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight">
                    <span className="link-underline pb-1">{s.title}</span>
                  </h3>
                  <p className="mt-4 leading-relaxed text-muted">{s.body}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-8" aria-label={`${s.title} tools`}>
                    {s.tags.map((t) => (
                      <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
