"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/lib/content";
import { useLenis } from "./SmoothScroll";
import ProjectMedia from "./ProjectMedia";
import PlaceholderTag from "./PlaceholderTag";
import { ArrowUpRight, GitHubIcon } from "./Icons";

type Props = { project: Project | null; number: string; onClose: () => void };

const ease = [0.76, 0, 0.24, 1] as const;

export default function CaseStudyDrawer({ project, number, onClose }: Props) {
  const lenis = useLenis();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    const opener = document.activeElement as HTMLElement | null;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const f = Array.from(panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lenis?.start();
      opener?.focus();
    };
  }, [project, lenis, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[70]" key={project.slug}>
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${project.slug}-drawer-title`}
            data-lenis-prevent
            className="absolute inset-y-0 right-0 flex w-full max-w-[680px] flex-col overflow-y-auto overscroll-contain border-l border-line bg-bg"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.8, ease }}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-bg/85 px-6 py-4 backdrop-blur sm:px-10">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                <span className="text-accent">{number}</span> · {project.type}
              </span>
              <button
                type="button"
                data-autofocus
                onClick={onClose}
                className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent"
              >
                Close
                <span aria-hidden className="relative h-3 w-3">
                  <span className="absolute left-1/2 top-1/2 h-[1.5px] w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-current" />
                  <span className="absolute left-1/2 top-1/2 h-[1.5px] w-3 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-current" />
                </span>
              </button>
            </div>

            <motion.div
              className="px-6 pb-14 pt-8 sm:px-10"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line">
                <ProjectMedia project={project} />
              </div>

              <p className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-muted">{project.category}</p>
              <h2
                id={`${project.slug}-drawer-title`}
                className="mt-3 font-display text-4xl font-semibold leading-[0.95] tracking-tight sm:text-5xl"
              >
                {project.title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">{project.summary}</p>

              <dl
                className={`mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line ${
                  project.metrics.length >= 3 ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-2"
                }`}
              >
                {project.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col-reverse bg-bg p-5">
                    <dt className="mt-2 text-xs text-muted">{m.label}</dt>
                    <dd className="font-display text-3xl font-semibold tracking-tight text-accent">{m.value}</dd>
                  </div>
                ))}
              </dl>

              <h3 className="mt-10 font-mono text-xs uppercase tracking-[0.16em] text-muted">What I built</h3>
              <ul className="mt-4 space-y-4 leading-relaxed text-ink/90">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span aria-hidden className="mt-[0.65em] h-1 w-3 shrink-0 rounded-full bg-accent" />
                    {h}
                  </li>
                ))}
              </ul>

              <h3 className="mt-10 font-mono text-xs uppercase tracking-[0.16em] text-muted">Stack</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3 py-1.5 font-mono text-xs text-muted">
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-8">
                {project.links.map((l) =>
                  l.placeholder ? (
                    <span
                      key={l.label}
                      aria-disabled="true"
                      className="inline-flex items-center gap-2 rounded-full border border-dashed border-line px-5 py-3 text-sm text-faint"
                    >
                      {l.label}
                      <PlaceholderTag label="Coming soon" />
                    </span>
                  ) : (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent"
                    >
                      {l.label === "GitHub" && <GitHubIcon />}
                      {l.label === "GitHub" ? "View code on GitHub" : l.label}
                      <ArrowUpRight />
                      <span className="sr-only">(opens in new tab)</span>
                    </a>
                  ),
                )}
              </div>
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
