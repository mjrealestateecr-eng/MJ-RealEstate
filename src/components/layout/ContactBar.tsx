"use client";

import { useEffect, useState } from "react";
import T from "@/components/language/T";
import { site, whatsappUrl } from "@/data/site";

/** Call and WhatsApp on phones. Steps aside wherever the same links are already on screen. */
export default function ContactBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function update() {
      const pastFirstScreen = window.scrollY > window.innerHeight * 0.7;
      const contactOnScreen = [...document.querySelectorAll("[data-contact]")].some((element) => {
        const { top, bottom } = element.getBoundingClientRect();
        return top < window.innerHeight && bottom > 0;
      });
      setVisible(pastFirstScreen && !contactOnScreen);
    }
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 bg-deep pb-[env(safe-area-inset-bottom)] text-ivory transition-transform duration-500 lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <a href={`tel:${site.contact.phone}`} className="flex min-h-14 items-center justify-center font-medium">
        <T en="Call" ta="அழைக்க" />
      </a>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-14 items-center justify-center bg-gold font-medium text-deep"
      >
        WhatsApp
      </a>
    </div>
  );
}
