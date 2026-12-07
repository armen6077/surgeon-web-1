import { procedures } from "@/lib/procedures";
import { Reveal } from "@/components/ui/Reveal";
import { ProcedureCard } from "./ProcedureCard";

type Props = {
  headingLevel?: "h2" | "h3";
  exclude?: string;
};

export function ProcedureGrid({ headingLevel = "h3", exclude }: Props) {
  const items = procedures.filter((p) => p.slug !== exclude);
  const cols = items.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <ul className={`grid gap-x-8 gap-y-14 lg:gap-x-10 ${cols}`}>
      {items.map((p, i) => (
        <Reveal as="li" key={p.slug} delay={i * 0.12} className={i === 1 && items.length === 3 ? "lg:mt-24" : ""}>
          <ProcedureCard
            slug={p.slug}
            image={p.image}
            focus={p.focus}
            index={procedures.findIndex((x) => x.slug === p.slug)}
            headingLevel={headingLevel}
          />
        </Reveal>
      ))}
    </ul>
  );
}
