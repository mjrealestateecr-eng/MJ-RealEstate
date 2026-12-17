"use client";

import { useEffect } from "react";
import { trackEvent } from "@/components/analytics/Analytics";

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

const SCRIPT = "https://tally.so/widgets/embed.js";

export default function TallyForm({ formId, project = "" }: { formId: string; project?: string }) {
  useEffect(() => {
    if (window.Tally) {
      window.Tally.loadEmbeds();
    } else if (!document.querySelector(`script[src="${SCRIPT}"]`)) {
      const script = document.createElement("script");
      script.src = SCRIPT;
      script.onload = () => window.Tally?.loadEmbeds();
      document.body.appendChild(script);
    }

    function onMessage(event: MessageEvent) {
      if (event.origin === "https://tally.so" && String(event.data).includes("Tally.FormSubmitted")) {
        trackEvent("appointment_request", { project });
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [project]);

  const params = new URLSearchParams({
    alignLeft: "1",
    hideTitle: "1",
    transparentBackground: "1",
    dynamicHeight: "1",
    project,
  });

  return (
    <iframe
      data-tally-src={`https://tally.so/embed/${formId}?${params}`}
      loading="lazy"
      title="Request an appointment"
      className="h-[480px] w-full"
    />
  );
}
