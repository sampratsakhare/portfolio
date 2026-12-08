import { education, experience, site } from "@/lib/content";
import { asset } from "@/lib/asset";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { DownloadIcon } from "./Icons";

export default function Experience({ index, total }: { index: number; total: number }) {
  return (
    <section id="experience" aria-labelledby="experience-title" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="experience-title"
          index={index}
          total={total}
          eyebrow="Experience"
          title="Where I've put data to work."
        />

        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <ol className="lg:col-span-8" aria-label="Work experience">
            {experience.map((job, i) => (
              <li key={job.org + job.period} className="group relative border-t border-line py-10 first:pt-10">
                <Reveal delay={i * 0.05}>
                  <div className="grid gap-4 sm:grid-cols-12">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted sm:col-span-4">
                      {job.period}
                      <span className="mt-1 block normal-case tracking-normal text-faint">{job.place}</span>
                    </p>
                    <div className="sm:col-span-8">
                      <h3 className="font-display text-2xl font-semibold tracking-tight">{job.role}</h3>
                      <p className="mt-1 text-accent">{job.org}</p>
                      <ul className="mt-5 space-y-3 text-muted">
                        {job.points.map((pt) => (
                          <li key={pt} className="flex gap-3 leading-relaxed">
                            <span
                              aria-hidden
                              className="mt-[0.7em] h-px w-3 shrink-0 bg-faint transition-colors group-hover:bg-accent"
                            />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <aside className="lg:col-span-4" aria-label="Education and résumé">
            <div className="lg:sticky lg:top-28 space-y-5">
              {education.map((ed) => (
                <Reveal key={ed.school} className="rounded-3xl border border-line bg-surface p-8">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Education</p>
                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight">{ed.degree}</h3>
                  <p className="mt-1 text-muted">{ed.school}</p>
                  <div className="mt-6 flex items-end justify-between border-t border-line pt-5">
                    <span className="font-mono text-xs text-muted">{ed.period}</span>
                    <span className="font-display text-3xl font-semibold text-accent">{ed.detail}</span>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={0.1}>
                <a
                  href={asset(site.resume)}
                  download
                  className="group flex items-center justify-between rounded-3xl bg-accent p-8 text-bg transition-transform duration-500 hover:-translate-y-1"
                >
                  <span>
                    <span className="block font-mono text-xs uppercase tracking-[0.16em] opacity-70">PDF · 1 page</span>
                    <span className="mt-2 block font-display text-2xl font-semibold tracking-tight">
                      Download résumé
                    </span>
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-bg text-accent transition-transform duration-500 group-hover:translate-y-1">
                    <DownloadIcon className="h-5 w-5" />
                  </span>
                </a>
              </Reveal>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
