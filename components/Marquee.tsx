import { marquee } from "@/lib/content";

export default function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="marquee relative overflow-hidden border-y border-line py-6" aria-label="Core stack">
      <ul className="sr-only">
        {marquee.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
      <div aria-hidden className="marquee-track flex w-max items-center gap-10 pr-10">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-display text-3xl font-medium tracking-tight text-faint sm:text-4xl"
          >
            {item}
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent"
      />
    </div>
  );
}
