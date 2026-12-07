type Props = {
  label: string;
  className?: string;
};

/** Visible marker on any image or value that is not final. */
export function PlaceholderBadge({ label, className = "" }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-2 bg-white/90 px-3 py-1.5 text-[0.625rem] font-medium uppercase tracking-[0.18em] text-charcoal backdrop-blur-sm ${className}`}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-sand" />
      {label}
    </span>
  );
}
