/**
 * PLACEHOLDER IMAGERY — replace with the surgeon's own photography.
 * Stock photos (Unsplash) are used only for portraits and editorial mood.
 * They are never presented as patient results.
 */
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop`;

export const images = {
  doctorPortrait: unsplash("1612349317150-e413f6a5b16d"),
  procedures: {
    blepharoplasty: unsplash("1487412947147-5cebf100ffc2"),
    rhinoplasty: unsplash("1524504388940-b1c1722653e1"),
    otoplasty: unsplash("1531123897727-8f129e1688ce"),
  },
} as const;
