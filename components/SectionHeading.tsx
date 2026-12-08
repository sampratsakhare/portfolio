import Reveal from "./Reveal";

type Props = {
  index: number;
  total: number;
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  id?: string;
  /** Optional link/button under the intro */
  action?: React.ReactNode;
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function SectionHeading({ index, total, eyebrow, title, intro, id, action }: Props) {
  return (
    <div className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:gap-10">
      <Reveal className="md:col-span-3">
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          <span className="text-accent">
            {pad(index)} / {pad(total)}
          </span>
          <span aria-hidden className="h-px w-8 bg-line" />
          {eyebrow}
        </p>
      </Reveal>
      <div className="md:col-span-9">
        <Reveal delay={0.05}>
          <h2
            id={id}
            className="font-display text-4xl font-semibold leading-[1.02] tracking-tight text-balance sm:text-5xl md:text-6xl"
          >
            {title}
          </h2>
        </Reveal>
        {intro && (
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>
          </Reveal>
        )}
        {action && (
          <Reveal delay={0.18} className="mt-6">
            {action}
          </Reveal>
        )}
      </div>
    </div>
  );
}
