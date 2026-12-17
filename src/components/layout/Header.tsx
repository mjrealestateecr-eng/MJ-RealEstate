"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import T from "@/components/language/T";
import LanguageToggle from "@/components/language/LanguageToggle";
import { useLanguage } from "@/components/language/useLanguage";
import { site } from "@/data/site";
import MobileMenu from "./MobileMenu";

const desktopNav = site.nav.filter(({ href }) => href !== "/" && href !== "/contact");

export default function Header() {
  const pathname = usePathname();
  const lang = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);
  const lastY = useRef(0);

  const overPhoto = pathname === "/" || /^\/projects\/.+/.test(pathname);
  const solid = scrolled || !overPhoto;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > lastY.current && y > 160);
      lastY.current = y;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[translate,background-color,color,border-color] duration-500 has-focus-visible:translate-y-0 ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${solid ? "border-line bg-ivory text-navy" : "border-transparent text-ivory"}`}
      >
        <div className="gutter flex h-18 items-center justify-between gap-6 lg:h-20">
          <Link href="/" className="flex min-h-11 items-center font-display text-2xl whitespace-nowrap">
            {site.name}
          </Link>

          <div className="flex items-center gap-4 lg:gap-8">
            <nav aria-label="Main" className="hidden items-center gap-7 text-base lg:flex xl:gap-9">
              {desktopNav.map(({ href, label }) => {
                const active = pathname.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`border-b py-1 whitespace-nowrap transition-colors duration-300 hover:border-gold ${
                      active ? "border-gold" : "border-transparent"
                    }`}
                  >
                    <T {...label} />
                  </Link>
                );
              })}
            </nav>

            <LanguageToggle />

            <Link
              href="/contact"
              className={`hidden min-h-11 items-center px-5 text-base font-medium whitespace-nowrap transition-colors duration-300 lg:inline-flex ${
                solid ? "bg-navy text-ivory hover:bg-royal" : "border border-ivory/60 hover:border-gold"
              }`}
            >
              <T {...site.cta} />
            </Link>

            <button
              type="button"
              className="-mr-2.5 flex min-h-11 min-w-11 flex-col items-center justify-center gap-2 lg:hidden"
              onClick={() => menuRef.current?.showModal()}
              aria-label="Open menu"
              aria-haspopup="dialog"
            >
              <span className="h-px w-6 bg-current" />
              <span className="h-px w-6 bg-current" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu ref={menuRef} />
    </>
  );
}
