"use client";

import { useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function PageTransition({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const shown = useRef(pathname);

  useGSAP(
    () => {
      // The first page is already painted, so fading it in would only cause a flash.
      if (shown.current === pathname) return;
      shown.current = pathname;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(ref.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.out" });
    },
    { dependencies: [pathname] },
  );

  return <div ref={ref}>{children}</div>;
}
