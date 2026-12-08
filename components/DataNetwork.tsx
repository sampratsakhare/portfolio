"use client";

import { useEffect, useRef } from "react";

/**
 * Whole-page background: a faint, drifting data graph.
 * - Nodes drift slowly and link to neighbours within LINK px (blue → amber tint across the screen).
 * - Nodes near the mouse light up and connect to it with crystal-blue lines.
 * - Small amber "packets" hop along links, like records moving through a pipeline.
 * - Slight parallax on scroll. Reduced motion: one static frame, no animation.
 */

type Node = { x: number; y: number; vx: number; vy: number; r: number };
type Packet = { a: number; b: number; p: number; hops: number };

const BLUE: [number, number, number] = [86, 196, 255];
const AMBER: [number, number, number] = [255, 138, 61];
const LINK = 150;
const MOUSE_R = 190;
const PARALLAX = 0.06;

const mix = (t: number) => BLUE.map((b, i) => Math.round(b + (AMBER[i] - b) * t)).join(",");

export default function DataNetwork() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let w = 0;
    let h = 0;
    let raf = 0;
    let nodes: Node[] = [];
    let packets: Packet[] = [];
    let lastPacket = 0;
    const mouse = { x: -9999, y: -9999 };
    const sx: number[] = [];
    const sy: number[] = [];

    const spawn = (): Node => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.3 + 0.7,
    });

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(Math.min(95, Math.max(28, (w * h) / 19000)));
      nodes.forEach((n) => {
        n.x = Math.min(n.x, w);
        n.y = Math.min(n.y, h);
      });
      while (nodes.length < target) nodes.push(spawn());
      nodes.length = target;
      packets = [];
      if (reduce) draw(0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      const off = (window.scrollY * PARALLAX) % h;
      const n = nodes.length;

      // screen positions (wrapped vertically for the scroll parallax)
      for (let i = 0; i < n; i++) {
        sx[i] = nodes[i].x;
        sy[i] = (((nodes[i].y - off) % h) + h) % h;
      }

      // links between neighbours
      const links: [number, number][] = [];
      ctx.lineWidth = 0.6;
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          const dx = sx[i] - sx[j];
          const dy = sy[i] - sy[j];
          const d2 = dx * dx + dy * dy;
          if (d2 > LINK * LINK) continue;
          const d = Math.sqrt(d2);
          links.push([i, j]);
          const t = ((sx[i] + sx[j]) / 2 / w) * 0.75 + ((sy[i] + sy[j]) / 2 / h) * 0.25;
          ctx.strokeStyle = `rgba(${mix(t)},${(1 - d / LINK) * 0.13})`;
          ctx.beginPath();
          ctx.moveTo(sx[i], sy[i]);
          ctx.lineTo(sx[j], sy[j]);
          ctx.stroke();
        }
      }

      // links to the cursor (crystal blue)
      const near: boolean[] = [];
      if (mouse.x > -999) {
        ctx.lineWidth = 0.8;
        for (let i = 0; i < n; i++) {
          const dx = sx[i] - mouse.x;
          const dy = sy[i] - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d > MOUSE_R) continue;
          near[i] = true;
          ctx.strokeStyle = `rgba(${BLUE.join(",")},${(1 - d / MOUSE_R) * 0.45})`;
          ctx.beginPath();
          ctx.moveTo(sx[i], sy[i]);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      // nodes
      for (let i = 0; i < n; i++) {
        const t = (sx[i] / w) * 0.75 + (sy[i] / h) * 0.25;
        if (near[i]) {
          ctx.fillStyle = `rgba(${BLUE.join(",")},0.18)`;
          ctx.beginPath();
          ctx.arc(sx[i], sy[i], nodes[i].r + 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(${BLUE.join(",")},0.95)`;
        } else {
          ctx.fillStyle = `rgba(${mix(t)},0.38)`;
        }
        ctx.beginPath();
        ctx.arc(sx[i], sy[i], nodes[i].r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (reduce) return;

      // packets hopping along links
      if (time - lastPacket > 650 && packets.length < 6 && links.length) {
        const [a, b] = links[Math.floor(Math.random() * links.length)];
        packets.push(Math.random() < 0.5 ? { a, b, p: 0, hops: 0 } : { a: b, b: a, p: 0, hops: 0 });
        lastPacket = time;
      }
      packets = packets.filter((pk) => {
        const dx = sx[pk.b] - sx[pk.a];
        const dy = sy[pk.b] - sy[pk.a];
        const d = Math.hypot(dx, dy);
        if (d > LINK * 1.15) return false; // link broke apart
        pk.p += 1.6 / Math.max(d, 1);
        if (pk.p >= 1) {
          const next = links.filter(([i, j]) => (i === pk.b && j !== pk.a) || (j === pk.b && i !== pk.a));
          if (!next.length || pk.hops >= 4) return false;
          const [i, j] = next[Math.floor(Math.random() * next.length)];
          pk.a = pk.b;
          pk.b = i === pk.b ? j : i;
          pk.p = 0;
          pk.hops++;
          return true;
        }
        const x = sx[pk.a] + dx * pk.p;
        const y = sy[pk.a] + dy * pk.p;
        ctx.fillStyle = `rgba(${AMBER.join(",")},0.18)`;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(${AMBER.join(",")},0.9)`;
        ctx.beginPath();
        ctx.arc(x, y, 1.6, 0, Math.PI * 2);
        ctx.fill();
        return true;
      });
    };

    const step = (time: number) => {
      for (const nd of nodes) {
        nd.x += nd.vx;
        nd.y += nd.vy;
        if (nd.x < 0 || nd.x > w) nd.vx *= -1;
        if (nd.y < 0 || nd.y > h) nd.vy *= -1;
      }
      // gentle pull toward the cursor (in screen space)
      if (mouse.x > -999) {
        const off = (window.scrollY * PARALLAX) % h;
        for (const nd of nodes) {
          const y = (((nd.y - off) % h) + h) % h;
          const dx = mouse.x - nd.x;
          const dy = mouse.y - y;
          const d = Math.hypot(dx, dy);
          if (d < MOUSE_R && d > 30) {
            nd.x += dx * 0.0025;
            nd.y += dy * 0.0025;
          }
        }
      }
      draw(time);
      raf = requestAnimationFrame(step);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    resize();
    window.addEventListener("resize", resize);
    if (!reduce) {
      if (fine) {
        window.addEventListener("pointermove", onMove, { passive: true });
        document.documentElement.addEventListener("pointerleave", onLeave);
      }
      raf = requestAnimationFrame(step);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-20" />;
}
