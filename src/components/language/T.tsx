"use client";

import type { Bi } from "@/lib/i18n";
import { useLanguage } from "./useLanguage";

export default function T({ en, ta }: Bi) {
  return useLanguage() === "ta" ? ta : en;
}
