import type { ComponentProps } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  tone?: "dark" | "light";
  className?: string;
};

/** Understated text link: a faint hairline that fills on hover, plus an arrow. */
export function ArrowLink({ children, tone = "dark", className = "", ...props }: Props) {
  const color =
    tone === "dark"
      ? "text-charcoal after:bg-charcoal/25 before:bg-charcoal"
      : "text-white after:bg-white/30 before:bg-white";
  return (
    <Link
      {...props}
      className={`group relative inline-flex items-center gap-2 pb-1.5 text-[0.8125rem] font-medium uppercase tracking-[0.16em] after:absolute after:inset-x-0 after:bottom-0 after:h-px before:absolute before:inset-x-0 before:bottom-0 before:z-10 before:h-px before:origin-left before:scale-x-0 before:transition-transform before:duration-700 before:ease-editorial hover:before:scale-x-100 focus-visible:before:scale-x-100 ${color} ${className}`}
    >
      {children}
      <ArrowUpRight
        aria-hidden
        className="size-4 transition-transform duration-500 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        strokeWidth={1.25}
      />
    </Link>
  );
}
