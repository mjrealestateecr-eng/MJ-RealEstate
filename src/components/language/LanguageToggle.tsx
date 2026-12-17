"use client";

import { setLanguage, useLanguage } from "./useLanguage";

const options = [
  { lang: "en", label: "EN", name: "English" },
  { lang: "ta", label: "தமிழ்", name: "Tamil" },
] as const;

export default function LanguageToggle() {
  const active = useLanguage();

  return (
    <div className="flex items-center text-sm" role="group" aria-label="Language">
      {options.map(({ lang, label, name }) => (
        <button
          key={lang}
          type="button"
          onClick={() => setLanguage(lang)}
          aria-pressed={active === lang}
          aria-label={`${label}, ${name}`}
          className="flex min-h-11 min-w-11 items-center justify-center"
        >
          <span
            className={`border-b pb-0.5 transition-colors duration-300 ${
              active === lang ? "border-gold" : "border-transparent opacity-70 hover:opacity-100"
            }`}
          >
            {label}
          </span>
        </button>
      ))}
    </div>
  );
}
