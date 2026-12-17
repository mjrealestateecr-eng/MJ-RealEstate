"use client";

import { useId, type FormEvent } from "react";
import { trackEvent } from "@/components/analytics/Analytics";
import T from "@/components/language/T";
import { useLanguage } from "@/components/language/useLanguage";
import { buttonClass } from "@/components/ui/Button";
import { whatsappUrl } from "@/data/site";
import { bi } from "@/lib/i18n";

const needs = [
  bi("Buy land", "நிலம் வாங்க"),
  bi("Buy a house or flat", "வீடு அல்லது ஃபிளாட் வாங்க"),
  bi("Sell my property", "எனது சொத்தை விற்க"),
  bi("Build a home", "வீடு கட்ட"),
  bi("Something else", "வேறு ஏதாவது"),
];

/** Writes the visitor's answers into a WhatsApp message. Nothing is sent to or stored on a server. */
export default function WhatsAppForm({ project }: { project?: string }) {
  const id = useId();
  const lang = useLanguage();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [
      "Hello MJ Realty, I would like an appointment.",
      `Name: ${data.get("name")}`,
      `I want to: ${data.get("need")}`,
      project && `About: ${project}`,
      data.get("place") && `Preferred area: ${data.get("place")}`,
      data.get("time") && `Good time to talk: ${data.get("time")}`,
    ].filter(Boolean);

    trackEvent("appointment_request", { project: project ?? "" });
    window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener");
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
      <div>
        <label htmlFor={`${id}-name`} className="text-sm">
          <T en="Your name" ta="உங்கள் பெயர்" />
        </label>
        <input id={`${id}-name`} name="name" required autoComplete="name" className="field" />
      </div>
      <div>
        <label htmlFor={`${id}-need`} className="text-sm">
          <T en="I want to" ta="எனது தேவை" />
        </label>
        <select id={`${id}-need`} name="need" className="field">
          {needs.map((need) => (
            <option key={need.en} value={need.en}>
              {need[lang]}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${id}-place`} className="text-sm">
          <T en="Preferred area (optional)" ta="விரும்பும் பகுதி (விருப்பம்)" />
        </label>
        <input id={`${id}-place`} name="place" className="field" />
      </div>
      <div>
        <label htmlFor={`${id}-time`} className="text-sm">
          <T en="Good time to talk (optional)" ta="பேச ஏற்ற நேரம் (விருப்பம்)" />
        </label>
        <input id={`${id}-time`} name="time" className="field" />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className={`${buttonClass("gold")} w-full sm:w-auto`}>
          <T en="Continue on WhatsApp" ta="WhatsApp-இல் தொடரவும்" />
        </button>
        <p className="mt-4 text-sm opacity-80">
          <T
            en="Opens WhatsApp with your message written. You press send."
            ta="உங்கள் செய்தியுடன் WhatsApp திறக்கும். அனுப்புவது நீங்கள்தான்."
          />
        </p>
      </div>
    </form>
  );
}
