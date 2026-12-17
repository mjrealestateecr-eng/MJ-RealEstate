"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** "rise" for text, "open" for photographs, "draw" for a line that follows the scroll. */
  type?: "rise" | "open" | "draw";
}

export default function Reveal({ children, className, delay = 0, type = "rise" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const trigger = ref.current;

    if (type === "draw") {
      gsap.fromTo(
        trigger,
        { clipPath: "inset(0% 0% 100% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: { trigger, start: "top 75%", end: "bottom 60%", scrub: 0.6 },
        },
      );
      return;
    }

    gsap.fromTo(
      trigger,
      type === "open" ? { clipPath: "inset(0% 0% 100% 0%)" } : { opacity: 0, y: 28 },
      {
        ...(type === "open" ? { clipPath: "inset(0% 0% 0% 0%)" } : { opacity: 1, y: 0 }),
        duration: type === "open" ? 1.2 : 0.9,
        delay,
        ease: "power3.out",
        scrollTrigger: { trigger, start: "top 88%", once: true },
      },
    );
  });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
