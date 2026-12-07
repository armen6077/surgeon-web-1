import { siteConfig } from "@/lib/site";

type Props = { tagline?: string; tone?: "dark" | "light" };

export function Wordmark({ tagline, tone = "dark" }: Props) {
  return (
    <span className="flex flex-col leading-none">
      <span className={`font-serif text-[1.375rem] tracking-[0.18em] ${tone === "dark" ? "text-charcoal" : "text-white"}`}>
        {siteConfig.wordmark}
      </span>
      {tagline ? (
        <span className={`mt-1.5 text-[0.5625rem] font-medium uppercase tracking-[0.28em] ${tone === "dark" ? "text-stone" : "text-white/60"}`}>
          {tagline}
        </span>
      ) : null}
    </span>
  );
}
