import { intro } from "@/lib/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Counter from "./Counter";

export default function About({ index, total }: { index: number; total: number }) {
  return (
    <section id="about" aria-labelledby="about-title" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="about-title"
          index={index}
          total={total}
          eyebrow="About"
          title={
            <>
              Data that&rsquo;s <span className="text-accent">trustworthy</span> at every step, from raw event to
              board-ready dashboard.
            </>
          }
        />

        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="space-y-6 md:col-span-6 md:col-start-4">
            {intro.bio.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-lg leading-relaxed text-muted md:text-xl">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <ul className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
          {intro.values.map((v, i) => (
            <li key={v.title} className="bg-bg">
              <Reveal delay={i * 0.1} className="h-full p-8 md:p-10">
                <span className="font-mono text-xs text-accent">
                  {String(i + 1).padStart(2, "0")} / {String(intro.values.length).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{v.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <dl className="mt-20 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {intro.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="flex flex-col-reverse border-t border-line pt-6">
              <dt className="mt-3 max-w-[14rem] text-sm text-muted">{s.label}</dt>
              <dd className="font-display text-5xl font-semibold tracking-tight sm:text-6xl">
                <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
