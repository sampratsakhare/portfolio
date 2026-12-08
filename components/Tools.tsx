import { tools } from "@/lib/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Tools({ index, total }: { index: number; total: number }) {
  return (
    <section id="tools" aria-labelledby="tools-title" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading id="tools-title" index={index} total={total} eyebrow="Toolbox" title="The stack I reach for." />
        <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
          {tools.map((g, i) => (
            <Reveal key={g.group} delay={(i % 2) * 0.08} className="bg-bg p-8 md:p-10">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-xl font-semibold tracking-tight">{g.group}</h3>
                <span className="font-mono text-xs text-accent">
                  {String(i + 1).padStart(2, "0")} / {String(tools.length).padStart(2, "0")}
                </span>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {g.items.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-ink/85 transition-colors duration-300 hover:border-accent/50 hover:text-accent"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
