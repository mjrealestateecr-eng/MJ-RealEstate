"use client";

import type { RefObject } from "react";
import Link from "next/link";
import T from "@/components/language/T";
import LanguageToggle from "@/components/language/LanguageToggle";
import { textLinkClass } from "@/components/ui/TextLink";
import { site, whatsappUrl } from "@/data/site";

/** Opened by the header with showModal(), which traps focus and closes on Escape. */
export default function MobileMenu({ ref }: { ref: RefObject<HTMLDialogElement | null> }) {
  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-label="Menu"
      className="m-0 h-dvh max-h-none w-screen max-w-none flex-col overflow-y-auto bg-deep text-ivory open:flex open:animate-[fade-in_300ms_ease-out]"
    >
      <div className="gutter flex h-18 shrink-0 items-center justify-between">
        <Link href="/" onClick={close} className="flex min-h-11 items-center font-display text-2xl">
          {site.name}
        </Link>
        <button
          type="button"
          onClick={close}
          aria-label="Close menu"
          className="-mr-2.5 flex min-h-11 min-w-11 items-center justify-center text-3xl leading-none"
        >
          &times;
        </button>
      </div>

      <nav aria-label="Mobile" className="gutter flex flex-1 flex-col justify-center py-6">
        {site.nav.map(({ href, label }, index) => (
          <Link
            key={href}
            href={href}
            onClick={close}
            style={{ animationDelay: `${index * 50}ms` }}
            className="h-lg animate-[rise_500ms_ease-out_backwards] border-b border-ivory/15 py-4"
          >
            <T {...label} />
          </Link>
        ))}
      </nav>

      <div className="gutter flex items-center justify-between gap-6 pb-8">
        <div className="flex gap-6">
          <a href={`tel:${site.contact.phone}`} className={textLinkClass}>
            <T en="Call" ta="அழைக்க" />
          </a>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
            WhatsApp
          </a>
        </div>
        <LanguageToggle />
      </div>
    </dialog>
  );
}
