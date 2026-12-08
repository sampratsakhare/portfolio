"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { site } from "@/lib/content";
import { asset } from "@/lib/asset";
import { ArrowDown, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function LocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: site.timezone });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 15_000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{time ?? "--:--"}</span>;
}

/** Splits a word into letter spans that rise one after another (50ms stagger). */
function Letters({ text, start, accentLast = false }: { text: string; start: number; accentLast?: boolean }) {
  return (
    <>
      {text.split("").map((ch, i) => (
        <span
          key={i}
          className={`hx-l ${accentLast && i === text.length - 1 ? "text-accent" : ""}`}
          style={{ "--i": start + i } as React.CSSProperties}
        >
          {ch}
        </span>
      ))}
    </>
  );
}

const FIRST = "Samprat";
const LAST = "Sakhare.";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const parRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  // Intro: once fonts + portrait are ready, add `is-in` and let CSS transitions play
  // (letters rise, portrait slides up from the bottom edge, details fade in).
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      requestAnimationFrame(() => el.classList.add("is-in"));
    };
    const img = imgRef.current;
    const imgReady = img
      ? img.complete
        ? Promise.resolve()
        : new Promise<void>((r) => {
            img.addEventListener("load", () => r(), { once: true });
            img.addEventListener("error", () => r(), { once: true });
          })
      : Promise.resolve();
    Promise.race([
      Promise.all([document.fonts?.ready ?? Promise.resolve(), imgReady]),
      new Promise((r) => setTimeout(r, 2500)),
    ]).then(go);
  }, []);

  // Pointer follow: the portrait eases toward the cursor (same 0.06 lerp / ±10px drift as the
  // reference), plus a slight 3D turn as a stand-in for a frame-by-frame head turn.
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const par = parRef.current;
    const glow = glowRef.current;
    if (!fine || reduce || !par) return;

    let target = 0;
    let cur = 0;
    let raf = 0;
    const tick = () => {
      cur += (target - cur) * 0.06;
      if (Math.abs(target - cur) < 0.0005) cur = target;
      const desktop = window.innerWidth > 900;
      par.style.transform = desktop ? `translateX(${cur * 10}px) rotateY(${cur * 9}deg)` : "";
      if (glow) glow.style.translate = desktop ? `${cur * -24}px 0` : "";
      raf = cur !== target ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      target = e.clientX / window.innerWidth - 0.5;
      kick();
    };
    const onLeave = () => {
      target = 0;
      kick();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // Name drifts up slightly as you scroll away
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".hero-name", {
          yPercent: -10,
          opacity: 0.4,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="top"
      ref={root}
      aria-labelledby="hero-title"
      className="hero relative flex min-h-[100svh] flex-col overflow-hidden px-5 pt-32 sm:px-8 md:pt-36 lg:pb-8 lg:pt-24"
    >
      {/* Ambient background: faint data grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "88px 88px",
            maskImage: "radial-gradient(ellipse at 70% 30%, black 0%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse at 70% 30%, black 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col">
        <div
          className="hx-fade relative z-[3] flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted"
          style={{ "--d": ".5s" } as React.CSSProperties}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3 py-1.5 text-accent">
            <span className="relative flex h-2 w-2">
              <span className="ping absolute inline-flex h-full w-full rounded-full bg-accent" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {site.availability}
          </span>
          <span>
            {site.location} · {site.locationNote}
          </span>
        </div>

        {/* Giant name: sits BEHIND the portrait, like the reference */}
        <div className="relative z-[1] mt-10 self-start lg:mt-9">
          <span
            aria-hidden
            className="hx-tag absolute -top-5 left-1 font-mono text-[10px] tracking-[0.04em] text-muted"
          >
            &lt;h1&gt;
          </span>
          <h1
            id="hero-title"
            className="hero-name font-display font-semibold leading-[0.86] tracking-[-0.045em] text-[19vw] sm:text-[16vw] lg:text-[min(11.5rem,17.5svh)] xl:text-[min(12.5rem,18.5svh)]"
          >
            <span className="sr-only">
              {site.name}, {site.title}
            </span>
            <span aria-hidden className="block overflow-hidden pb-[0.07em]">
              <Letters text={FIRST} start={0} />
            </span>
            <span aria-hidden className="block overflow-hidden pb-[0.07em]">
              <Letters text={LAST} start={FIRST.length} accentLast />
            </span>
          </h1>
          <span
            aria-hidden
            className="hx-tag absolute -bottom-3 right-0 font-mono text-[10px] tracking-[0.04em] text-muted"
          >
            &lt;/h1&gt;
          </span>
        </div>

        {/* Portrait: in-flow on mobile, pinned to the hero's bottom-right on desktop */}
        <div className="hx-stage relative z-[2] -mx-5 mt-6 h-[min(84vw,460px)] overflow-hidden sm:-mx-8 lg:absolute lg:bottom-[-2rem] lg:right-[calc(50%-50vw)] lg:mx-0 lg:mt-0 lg:h-auto lg:w-[min(50vw,74svh*1.1,880px)] lg:overflow-visible">
          <div ref={glowRef} aria-hidden className="hx-glow" />
          <div className="hx-persp h-full lg:h-auto">
            <div ref={parRef} className="hx-par h-full lg:h-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={imgRef}
                src={asset("/hero/samprat.webp")}
                width={855}
                height={779}
                alt={`Illustrated portrait of ${site.name.split(" ")[0]} in sunglasses and a printed shirt`}
                fetchPriority="high"
                decoding="async"
                className="hx-cut mx-auto block h-full w-auto max-w-none lg:h-auto lg:w-full"
              />
            </div>
          </div>
        </div>

        <div className="hx-rule relative z-[1] h-px origin-left bg-line lg:mt-8" />

        <div className="relative z-[3] mt-8 max-w-xl lg:mt-6 lg:max-w-[min(44vw,36rem)]">
          <p
            className="hx-fade font-display text-2xl font-medium tracking-tight sm:text-3xl"
            style={{ "--d": ".6s" } as React.CSSProperties}
          >
            {site.title.split("&")[0]}
            <span className="text-accent">&amp;</span>
            {site.title.split("&")[1]}
          </p>
          <p
            className="hx-fade mt-4 text-lg leading-relaxed text-muted lg:mt-3"
            style={{ "--d": ".7s" } as React.CSSProperties}
          >
            {site.tagline}
          </p>
          <ul
            className="hx-fade mt-7 flex flex-wrap gap-2 lg:mt-6"
            aria-label="Contact links"
            style={{ "--d": ".8s" } as React.CSSProperties}
          >
            <li>
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-accent"
              >
                <MailIcon /> Email me
              </a>
            </li>
            <li>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/40 px-4 py-2.5 text-sm backdrop-blur transition-colors hover:border-accent hover:text-accent"
              >
                <LinkedInIcon /> LinkedIn <span className="sr-only">(opens in new tab)</span>
              </a>
            </li>
            <li>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/40 px-4 py-2.5 text-sm backdrop-blur transition-colors hover:border-accent hover:text-accent"
              >
                <GitHubIcon /> GitHub <span className="sr-only">(opens in new tab)</span>
              </a>
            </li>
          </ul>
          <dl
            className="hx-fade mt-7 grid lg:hidden grid-cols-2 gap-6 font-mono text-xs uppercase tracking-[0.16em] text-faint"
            style={{ "--d": ".9s" } as React.CSSProperties}
          >
            <div>
              <dt>Local time · LA</dt>
              <dd className="mt-1 text-sm normal-case tracking-normal text-ink">
                <LocalTime />
              </dd>
            </div>
            <div>
              <dt>Currently</dt>
              <dd className="mt-1 text-sm normal-case tracking-normal text-ink">{site.currently}</dd>
            </div>
          </dl>
        </div>

        <div
          className="hx-fade relative z-[3] mt-auto flex items-end gap-12 pb-10 pt-12 lg:max-w-[min(44vw,36rem)] lg:pb-0 lg:pt-8"
          style={{ "--d": "1.1s" } as React.CSSProperties}
        >
          <a
            href="#about"
            className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted hover:text-ink lg:hidden"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full border border-line bg-bg/40 backdrop-blur transition-colors group-hover:border-accent group-hover:text-accent">
              <ArrowDown className="h-4 w-4 transition-transform duration-500 group-hover:translate-y-0.5" />
            </span>
            Scroll to explore
          </a>
          <dl className="hidden w-full grid-cols-[auto_minmax(0,1fr)] gap-10 lg:grid font-mono text-xs uppercase tracking-[0.16em] text-faint">
            <div>
              <dt>Local time · LA</dt>
              <dd className="mt-1 text-sm normal-case tracking-normal text-ink">
                <LocalTime />
              </dd>
            </div>
            <div>
              <dt>Currently</dt>
              <dd className="mt-1 text-sm normal-case tracking-normal text-ink">{site.currently}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
