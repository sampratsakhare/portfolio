"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { processSteps } from "@/lib/content";
import SectionHeading from "./SectionHeading";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Process({ index, total }: { index: number; total: number }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ desktop: "(min-width: 768px)", motion: "(prefers-reduced-motion: no-preference)" }, (ctx) => {
        const { desktop, motion } = ctx.conditions as { desktop: boolean; motion: boolean };
        if (!motion) return;
        // Progress rail fills as you scroll through the steps
        const axis = desktop ? "scaleX" : "scaleY";
        gsap.fromTo(
          ".process-progress",
          { [axis]: 0 },
          {
            [axis]: 1,
            ease: "none",
            scrollTrigger: { trigger: ".process-list", start: "top 75%", end: "bottom 60%", scrub: 0.6 },
          },
        );
        // Each step lights up in sequence
        gsap.utils.toArray<HTMLElement>(".process-step").forEach((step) => {
          gsap.fromTo(
            step,
            { opacity: 0.25, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "expo.out",
              scrollTrigger: { trigger: step, start: "top 82%", once: true },
            },
          );
          const dot = step.querySelector(".process-dot");
          if (dot)
            gsap.fromTo(
              dot,
              { backgroundColor: "#18181b", scale: 0.6 },
              {
                backgroundColor: "#ff8a3d",
                scale: 1,
                duration: 0.6,
                ease: "back.out(2)",
                scrollTrigger: { trigger: step, start: "top 70%", once: true },
              },
            );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="process" aria-labelledby="process-title" className="px-5 py-24 sm:px-8 md:py-32">
      <div ref={root} className="mx-auto max-w-7xl">
        <SectionHeading
          id="process-title"
          index={index}
          total={total}
          eyebrow="How I work"
          title="Ingest. Model. Analyze. Ship."
          intro="The same four-step loop behind every project, built so each step can be rerun, tested, and trusted."
        />

        <div className="process-list relative">
          {/* Rail: vertical on mobile, horizontal on desktop */}
          <div
            aria-hidden
            className="absolute bottom-2 left-[11px] top-2 w-px bg-line md:bottom-auto md:left-0 md:right-0 md:top-[11px] md:h-px md:w-auto"
          >
            <div className="process-progress h-full w-full origin-top bg-accent md:origin-left" />
          </div>
          <ol className="relative grid gap-12 pl-10 md:grid-cols-4 md:gap-8 md:pl-0 md:pt-14">
            {processSteps.map((step, i) => (
              <li key={step.title} className="process-step relative">
                <span
                  aria-hidden
                  className="process-dot absolute -left-10 top-1 grid h-[23px] w-[23px] place-items-center rounded-full border-4 border-bg bg-accent md:-top-14 md:left-0"
                />
                <span className="font-mono text-xs text-accent">
                  Step {String(i + 1).padStart(2, "0")} / {String(processSteps.length).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-4xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-4 leading-relaxed text-muted">{step.body}</p>
                <p className="mt-5 font-mono text-xs text-faint">{step.tools}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
