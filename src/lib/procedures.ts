import { images } from "./images";

export const procedureSlugs = ["blepharoplasty", "rhinoplasty", "otoplasty"] as const;
export type ProcedureSlug = (typeof procedureSlugs)[number];

export function isProcedureSlug(value: string): value is ProcedureSlug {
  return (procedureSlugs as readonly string[]).includes(value);
}

type Procedure = {
  slug: ProcedureSlug;
  image: string;
  /** Focal point for object-position so each crop keeps the relevant area. */
  focus: string;
  /**
   * Starting price in AMD. `null` = not yet confirmed by the surgeon.
   * Edit these values once real prices are approved.
   */
  priceFrom: number | null;
};

export const procedures: Procedure[] = [
  { slug: "blepharoplasty", image: images.procedures.blepharoplasty, focus: "60% 30%", priceFrom: null },
  { slug: "rhinoplasty", image: images.procedures.rhinoplasty, focus: "50% 30%", priceFrom: null },
  { slug: "otoplasty", image: images.procedures.otoplasty, focus: "40% 35%", priceFrom: null },
];

export function getProcedure(slug: ProcedureSlug) {
  return procedures.find((p) => p.slug === slug)!;
}

/** Consultation fee in AMD; `null` = not yet confirmed. */
export const consultationPrice: number | null = null;
