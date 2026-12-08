/** Visible marker for content that still needs your real details. Search the code for `placeholder: true`. */
export default function PlaceholderTag({ label = "Placeholder" }: { label?: string }) {
  return (
    <span className="ml-2 inline-flex items-center rounded-full border border-dashed border-accent/60 px-2 py-0.5 align-middle font-mono text-[10px] uppercase tracking-widest text-accent">
      {label}
    </span>
  );
}
