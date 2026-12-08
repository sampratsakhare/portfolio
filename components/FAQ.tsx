"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { faq } from "@/lib/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import PlaceholderTag from "./PlaceholderTag";

export default function FAQ({ index, total }: { index: number; total: number }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" aria-labelledby="faq-title" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="faq-title"
          index={index}
          total={total}
          eyebrow="FAQ"
          title="Questions recruiters usually ask."
        />
        <div className="md:ml-[25%]">
          <ul className="border-b border-line">
            {faq.map((item, i) => {
              const isOpen = open === i;
              const btnId = `${baseId}-q${i}`;
              const panelId = `${baseId}-a${i}`;
              return (
                <li key={item.q} className="border-t border-line">
                  <Reveal delay={i * 0.04} y={16}>
                    <h3>
                      <button
                        id={btnId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpen(isOpen ? null : i)}
                        className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                      >
                        <span className="flex items-baseline gap-5">
                          <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                          <span
                            className={`font-display text-xl font-medium tracking-tight transition-colors sm:text-2xl ${
                              isOpen ? "text-ink" : "text-ink/80 group-hover:text-ink"
                            }`}
                          >
                            {item.q}
                          </span>
                        </span>
                        <span
                          aria-hidden
                          className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                            isOpen ? "border-accent bg-accent text-bg" : "border-line group-hover:border-accent"
                          }`}
                        >
                          <span className="absolute h-[1.5px] w-3.5 bg-current" />
                          <motion.span
                            className="absolute h-3.5 w-[1.5px] bg-current"
                            animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
                            transition={{ duration: 0.3 }}
                          />
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={btnId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pb-8 pl-9 leading-relaxed text-muted sm:text-lg">
                            {item.a}
                            {item.placeholder && <PlaceholderTag />}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
