import {
  Cormorant_Garamond,
  Inter,
  Noto_Sans_Armenian,
  Noto_Serif_Armenian,
} from "next/font/google";

// Cormorant and Inter have no Armenian glyphs, so the Noto Armenian
// families sit next in the font stack and render Armenian text.
export const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

export const notoSerifArmenian = Noto_Serif_Armenian({
  subsets: ["armenian"],
  weight: ["300", "400", "500"],
  variable: "--font-noto-serif-armenian",
  display: "swap",
});

export const notoSansArmenian = Noto_Sans_Armenian({
  subsets: ["armenian"],
  variable: "--font-noto-sans-armenian",
  display: "swap",
});

export const fontVariables = [
  cormorant.variable,
  inter.variable,
  notoSerifArmenian.variable,
  notoSansArmenian.variable,
].join(" ");
