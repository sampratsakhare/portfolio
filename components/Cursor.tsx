"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { asset } from "@/lib/asset";

/**
 * Site-wide custom cursor (mouse / trackpad only; hidden on touch devices).
 * - The crystal arrow IS the pointer: it tracks the mouse with no lag, its tip is the hotspot.
 * - Over links & buttons: the arrow tilts and its crystal glows brighter.
 * - Over [data-cursor="Label"]: an accent bubble with the label trails just behind the arrow.
 * The native cursor is only hidden once this has mounted (html.has-cur).
 */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const el = ref.current;
    const bubble = bubbleRef.current;
    if (!fine.matches || !el || !bubble) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bx = gsap.quickTo(bubble, "x", { duration: reduce ? 0 : 0.35, ease: "power3" });
    const by = gsap.quickTo(bubble, "y", { duration: reduce ? 0 : 0.35, ease: "power3" });
    const root = document.documentElement;
    root.classList.add("has-cur");

    // Arrow: write the position once per frame, exactly at the pointer
    let px = 0;
    let py = 0;
    let raf = 0;
    let first = true;
    // true while the browser is drawing its own pointer (scrollbar, dev overlay, widgets that
    // set their own cursor). The arrow hides then, so there are never two cursors on screen.
    let nativeShown = false;
    const paint = () => {
      raf = 0;
      el.style.transform = `translate3d(${px}px, ${py}px, 0)`;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      px = e.clientX;
      py = e.clientY;
      if (first) {
        gsap.set(bubble, { x: px + 34, y: py + 40 });
        first = false;
      }
      bx(px + 34);
      by(py + 40);
      if (!raf) raf = requestAnimationFrame(paint);
      // over the page's scrollbar strip the OS cursor is shown
      const onScrollbar = px >= root.clientWidth || py >= root.clientHeight;
      const hide = nativeShown || onScrollbar;
      el.classList.toggle("on", !hide);
      if (hide) bubble.classList.remove("show");
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (!t || !t.closest) return;
      // the real element under the pointer, even inside a shadow root (e.g. the Next.js dev badge)
      const inner = (e.composedPath()[0] as Element) || t;
      nativeShown = inner instanceof Element && getComputedStyle(inner).cursor !== "none";
      if (nativeShown) {
        el.classList.remove("on");
        bubble.classList.remove("show");
        return;
      }
      const lab = t.closest<HTMLElement>("[data-cursor]");
      const isLink = !!t.closest("a, button, [role='button'], summary, label, [data-cursor]");
      el.classList.toggle("link", isLink);
      if (lab) {
        setLabel(lab.dataset.cursor || "");
        bubble.classList.add("show");
      } else {
        bubble.classList.remove("show");
      }
    };
    const leave = () => {
      el.classList.remove("on");
      bubble.classList.remove("show");
    };
    // leaving the window (to tabs / address bar): pointerleave isn't always fired, mouseout is
    const out = (e: MouseEvent) => {
      if (!e.relatedTarget) leave();
    };
    const down = () => el.classList.add("down");
    const up = () => el.classList.remove("down");

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    document.addEventListener("mouseout", out);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-cur");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
      document.removeEventListener("mouseout", out);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <>
      {/* outer element is positioned by GSAP; the inner one scales in/out (kept separate so they don't fight) */}
      <div ref={bubbleRef} className="cur-bubble" aria-hidden>
        <span className="cur-bubble-in">{label}</span>
      </div>
      <div ref={ref} className="cur" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="cur-arrow" src={asset("/cursor/arrow.webp")} alt="" width={34} height={34} draggable={false} />
      </div>
    </>
  );
}
