export interface SpokeSection {
  title: string;
  body: string;
  table?: { header: string[]; rows: string[][] };
  list?: string[];
}

export interface SpokeFaq {
  question: string;
  answer: string;
}

export interface SpokeSource {
  label: string;
  url: string;
}

export interface Spoke {
  slug: string;
  title: string;
  description: string;
  h1: string;
  focusKeyword: string;
  intro: string[];
  sections: SpokeSection[];
  faq: SpokeFaq[];
  sources: SpokeSource[];
  tableMode: "price" | "perMg" | "trust" | "full";
  tableHeading: string;
  rowLimit: number;
}
