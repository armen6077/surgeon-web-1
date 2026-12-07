import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";

type Variant = "primary" | "outline" | "light" | "outlineLight";

const base =
  "group relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden px-7 text-[0.8125rem] font-medium uppercase tracking-[0.16em] transition-colors duration-500 ease-editorial disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-charcoal text-white before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-sand-deep before:transition-transform before:duration-500 before:ease-editorial hover:before:scale-x-100",
  outline:
    "border border-charcoal/30 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-white",
  light:
    "bg-white text-charcoal before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-sand before:transition-transform before:duration-500 before:ease-editorial hover:before:scale-x-100",
  outlineLight: "border border-white/30 text-white hover:border-white hover:bg-white hover:text-charcoal",
};

export function buttonClasses(variant: Variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

function Inner({ children }: { children: ReactNode }) {
  return <span className="relative z-10 inline-flex items-center gap-3">{children}</span>;
}

type LinkButtonProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  className?: string;
};

export function LinkButton({ variant = "primary", className, children, ...props }: LinkButtonProps) {
  return (
    <Link {...props} className={buttonClasses(variant, className)}>
      <Inner>{children}</Inner>
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant };

export function Button({ variant = "primary", className, children, ...props }: ButtonProps) {
  return (
    <button {...props} className={buttonClasses(variant, className)}>
      <Inner>{children}</Inner>
    </button>
  );
}
