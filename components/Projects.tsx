"use client";

import { useCallback, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects, site, type Project } from "@/lib/content";
import SectionHeading from "./SectionHeading";
import ProjectMedia from "./ProjectMedia";
import CaseStudyDrawer from "./CaseStudyDrawer";
import { ArrowUpRight, GitHubIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const pad = (n: number) => String(n).padStart(2, "0");
/** Sticky offset below the fixed header. Keep in sync with `.wk-card { top }` in globals.css. */
const STICK_TOP = 96;

export default function Projects({ index, total }: { index: number; total: number }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<Project | null>(null);
  const close = useCallback(() => setActive(null), []);

  // Stacking cards: as the next card slides up over the current one,
  // the current card scales down and dims, scrubbed to scroll position.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1001px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".wk-card");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          const scrollTrigger = { trigger: next, start: "top bottom", end: `top ${STICK_TOP}px`, scrub: true };
          gsap.to(card.querySelector(".wk-inner"), { scale: 0.93, ease: "none", scrollTrigger });
          gsap.to(card.querySelector(".wk-dim"), { opacity: 0.55, ease: "none", scrollTrigger: { ...scrollTrigger } });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const activeIndex = active ? projects.findIndex((p) => p.slug === active.slug) : -1;

  return (
    <section ref={root} id="work" aria-labelledby="work-title" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="work-title"
          index={index}
          total={total}
          eyebrow="Work"
          title={
            <>
              Selected work
              <sup className="ml-1 align-super font-mono text-base font-normal tracking-normal text-accent sm:text-lg">
                ({pad(projects.length)})
              </sup>
            </>
          }
          intro="End-to-end data projects, from event ingestion and warehouse modeling to ML evaluation and the dashboard at the end."
          action={
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink"
            >
              <span className="link-underline pb-1">All repositories on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
              <span className="sr-only">(opens in new tab)</span>
            </a>
          }
        />

        <ol className="wk-stack">
          {projects.map((p, i) => {
            const light = i % 2 === 1;
            const github = p.links.find((l) => l.label === "GitHub" && !l.placeholder);
            const longTitle = p.title.length > 22;
            return (
              <li key={p.slug} className="wk-card" style={{ zIndex: i + 1 }}>
                <article aria-labelledby={`${p.slug}-title`} className={`wk-inner ${light ? "wk-light" : "wk-dark"}`}>
                  <div className="wk-tx">
                    <div className="wk-mono flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.14em]">
                      <span className="flex items-center gap-3">
                        <span className="text-accent">
                          {pad(i + 1)} / {pad(projects.length)}
                        </span>
                        {p.flagship && (
                          <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] text-bg">
                            Flagship
                          </span>
                        )}
                      </span>
                      <span>{p.type}</span>
                    </div>

                    <div>
                      <h3
                        id={`${p.slug}-title`}
                        className={`font-display font-semibold ${
                          longTitle
                            ? "text-[clamp(2.2rem,1rem+2.6vw,4.2rem)] leading-[0.92] tracking-[-0.05em]"
                            : "text-[clamp(2.8rem,1rem+4.2vw,6.4rem)] leading-[0.88] tracking-[-0.06em]"
                        }`}
                      >
                        {p.title}
                      </h3>
                      <p className="wk-mono mt-3.5 font-mono text-xs">{p.subtitle}</p>
                      <p className="wk-desc mt-5 max-w-[38ch] text-[clamp(16px,0.4vw+12px,19px)] leading-[1.45] tracking-[-0.016em]">
                        {p.blurb}
                      </p>
                      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Key tools">
                        {p.cardTags.map((t) => (
                          <li
                            key={t}
                            className="wk-tag rounded-full border px-3 py-2 text-[12.5px] font-medium leading-none"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="wk-bot flex flex-wrap items-end justify-between gap-5 border-t pt-5">
                      <div>
                        <b className="block font-display text-[clamp(2.6rem,1rem+2.8vw,4.6rem)] font-semibold leading-[0.85] tracking-[-0.06em] text-accent">
                          {p.heroMetric.value}
                        </b>
                        <span className="wk-mono mt-2 block max-w-[24ch] font-mono text-xs">{p.heroMetric.label}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {github && (
                          <a
                            href={github.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${p.title} on GitHub (opens in new tab)`}
                            className="wk-ghost grid h-11 w-11 place-items-center rounded-full border transition-colors hover:border-accent hover:text-accent"
                          >
                            <GitHubIcon />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => setActive(p)}
                          className="wk-btn group/btn inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-sm font-medium"
                        >
                          Read case study
                          <span className="wk-btn-ic relative grid h-8 w-8 place-items-center overflow-hidden rounded-full">
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:-translate-y-6 group-hover/btn:translate-x-6" />
                            <ArrowUpRight className="absolute h-3.5 w-3.5 -translate-x-6 translate-y-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0" />
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Image: mouse users get the "View case" cursor bubble; keyboard users use the button above */}
                  <div className="wk-img" data-cursor="View case" aria-hidden onClick={() => setActive(p)}>
                    <div className="wk-zoom">
                      <ProjectMedia project={p} />
                    </div>
                  </div>

                  <span className="wk-dim" aria-hidden />
                </article>
              </li>
            );
          })}
        </ol>
      </div>

      <CaseStudyDrawer
        project={active}
        number={activeIndex >= 0 ? `${pad(activeIndex + 1)} / ${pad(projects.length)}` : ""}
        onClose={close}
      />
    </section>
  );
}
