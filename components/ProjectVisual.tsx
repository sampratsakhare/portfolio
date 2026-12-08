/**
 * Stylized placeholder art for project cards.
 * PLACEHOLDER: to use a real screenshot, put it in /public/projects/ and set
 * `image: "/projects/your-file.png"` on the project in lib/content.ts.
 */
export default function ProjectVisual({ kind }: { kind: "f1" | "retail" | "generic" }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-surface-2">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div aria-hidden className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-accent/20 blur-[90px]" />
      {kind === "f1" ? <F1Art /> : kind === "retail" ? <RetailArt /> : <GenericArt />}
      <span className="absolute bottom-4 left-4 rounded-full border border-dashed border-white/25 bg-bg/60 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-muted backdrop-blur">
        Screenshot placeholder
      </span>
    </div>
  );
}

function F1Art() {
  const nodes = ["OpenF1", "GCS", "BigQuery", "Cloud Run", "Streamlit"];
  // Predicted vs. actual finishing positions (decorative)
  const actual = [6, 3, 8, 2, 5, 9, 4, 7, 3, 6, 2, 5];
  const pred = [5.4, 3.6, 7.1, 2.8, 5.5, 8.2, 4.4, 6.5, 3.8, 5.6, 2.9, 5.2];
  const toPath = (arr: number[]) => arr.map((v, i) => `${i === 0 ? "M" : "L"}${30 + i * 40},${250 - v * 14}`).join(" ");
  return (
    <svg
      viewBox="0 0 520 340"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label="Illustration of the F1 data pipeline and model predictions"
    >
      <g style={{ fontFamily: "var(--font-mono)" }} fontSize="10">
        {nodes.map((n, i) => (
          <g key={n} transform={`translate(${22 + i * 98}, 34)`}>
            <rect
              width="84"
              height="30"
              rx="15"
              fill="#0a0a0b"
              stroke={i === 2 ? "#ff8a3d" : "rgba(255,255,255,.18)"}
            />
            <text x="42" y="19" textAnchor="middle" fill={i === 2 ? "#ff8a3d" : "#a29f97"}>
              {n}
            </text>
            {i < nodes.length - 1 && <path d="M84 15h14" stroke="rgba(255,255,255,.25)" strokeDasharray="2 3" />}
          </g>
        ))}
      </g>
      <path d={toPath(actual)} fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="1.5" strokeDasharray="4 4" />
      <path d={toPath(pred)} fill="none" stroke="#ff8a3d" strokeWidth="2.5" strokeLinejoin="round" />
      {pred.map((v, i) => (
        <circle key={i} cx={30 + i * 40} cy={250 - v * 14} r="3" fill="#ff8a3d" />
      ))}
      <g style={{ fontFamily: "var(--font-mono)" }} fontSize="10" fill="#a29f97">
        <text x="360" y="100">
          — predicted
        </text>
        <text x="360" y="116" opacity=".6">
          - - actual
        </text>
        <text x="360" y="140" fill="#f4f1ea" fontSize="20" style={{ fontFamily: "var(--font-grotesk)" }}>
          MAE 2.70
        </text>
      </g>
    </svg>
  );
}

function RetailArt() {
  const bars = [42, 68, 55, 88, 73, 96, 61, 80];
  return (
    <svg
      viewBox="0 0 520 340"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label="Illustration of retail inventory analytics"
    >
      <g style={{ fontFamily: "var(--font-mono)" }} fontSize="10">
        {["sales", "inventory", "products", "stores", "suppliers", "purchase_orders"].map((t, i) => (
          <g key={t} transform={`translate(${24 + (i % 3) * 120}, ${28 + Math.floor(i / 3) * 40})`}>
            <rect
              width="108"
              height="28"
              rx="6"
              fill="#0a0a0b"
              stroke={i === 1 ? "#ff8a3d" : "rgba(255,255,255,.18)"}
            />
            <text x="10" y="18" fill={i === 1 ? "#ff8a3d" : "#a29f97"}>
              ▤ {t}
            </text>
          </g>
        ))}
      </g>
      {bars.map((h, i) => (
        <rect
          key={i}
          x={34 + i * 44}
          y={300 - h * 1.7}
          width="26"
          height={h * 1.7}
          rx="4"
          fill={i === 5 ? "#ff8a3d" : "rgba(255,255,255,.14)"}
        />
      ))}
      <path d="M24 300h360" stroke="rgba(255,255,255,.2)" />
      <g style={{ fontFamily: "var(--font-mono)" }} fontSize="10" fill="#a29f97">
        <text x="400" y="150">
          turnover ↑
        </text>
        <text x="400" y="176" fill="#f4f1ea" fontSize="20" style={{ fontFamily: "var(--font-grotesk)" }}>
          25+ SQL
        </text>
      </g>
    </svg>
  );
}

function GenericArt() {
  const pts = [220, 200, 210, 170, 180, 140, 150, 110, 120, 80, 90, 60];
  const line = pts.map((y, i) => `${i === 0 ? "M" : "L"}${30 + i * 42},${y}`).join(" ");
  return (
    <svg viewBox="0 0 520 340" className="absolute inset-0 h-full w-full" role="img" aria-label="Illustrative chart">
      <path d={`${line} L492,300 L30,300 Z`} fill="rgba(255,138,61,.12)" />
      <path d={line} fill="none" stroke="#ff8a3d" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M30 300h462" stroke="rgba(255,255,255,.2)" />
    </svg>
  );
}
