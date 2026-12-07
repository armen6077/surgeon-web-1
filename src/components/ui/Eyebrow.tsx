import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
};

/** Small uppercase label preceded by a hairline accent rule. */
export function Eyebrow({ children, tone = "dark", className = "" }: Props) {
  return (
    <p
      className={`eyebrow flex items-center gap-4 ${tone === "dark" ? "text-sand-deep" : "text-sand"} ${className}`}
    >
      <span aria-hidden className="h-px w-10 bg-current" />
      {children}
    </p>
  );
}
