export type Lang = "en" | "ta";

export interface Bi {
  en: string;
  ta: string;
}

export function bi(en: string, ta: string): Bi {
  return { en, ta };
}
