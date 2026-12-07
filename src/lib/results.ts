import type { ProcedureSlug } from "./procedures";

/**
 * PLACEHOLDER CASES. The images are neutral illustrations, not photographs
 * of patients. Replace with consented patient photographs only.
 */
export type ResultCase = {
  id: string;
  procedure: ProcedureSlug;
  before: string;
  after: string;
};

export const resultCases: ResultCase[] = [
  { id: "01", procedure: "rhinoplasty", before: "/images/results/rhinoplasty-before.svg", after: "/images/results/rhinoplasty-after.svg" },
  { id: "02", procedure: "blepharoplasty", before: "/images/results/blepharoplasty-before.svg", after: "/images/results/blepharoplasty-after.svg" },
  { id: "03", procedure: "otoplasty", before: "/images/results/otoplasty-before.svg", after: "/images/results/otoplasty-after.svg" },
  { id: "04", procedure: "rhinoplasty", before: "/images/results/rhinoplasty-before.svg", after: "/images/results/rhinoplasty-after.svg" },
  { id: "05", procedure: "blepharoplasty", before: "/images/results/blepharoplasty-before.svg", after: "/images/results/blepharoplasty-after.svg" },
  { id: "06", procedure: "otoplasty", before: "/images/results/otoplasty-before.svg", after: "/images/results/otoplasty-after.svg" },
];
