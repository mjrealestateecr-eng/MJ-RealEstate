"use client";

import { useEffect } from "react";
import Script from "next/script";
import { site } from "@/data/site";

declare global {
  interface Window {
    gtag?: (command: "event", name: string, params?: Record<string, string>) => void;
  }
}

export function trackEvent(name: string, params?: Record<string, string>) {
  window.gtag?.("event", name, params);
}

export default function Analytics() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const href = (event.target as Element).closest("a")?.href;
      if (href?.startsWith("tel:")) trackEvent("call_click");
      if (href?.startsWith("https://wa.me/")) trackEvent("whatsapp_click");
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!site.gaId) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`} />
      <Script id="ga4">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${site.gaId}');`}
      </Script>
    </>
  );
}
