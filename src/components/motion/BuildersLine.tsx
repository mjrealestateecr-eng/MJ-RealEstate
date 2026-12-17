"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface BuildersLineProps {
  d: string;
  viewBox: string;
  className?: string;
  trigger?: "mount" | "scroll";
}

/** One hairline that draws itself. Fully visible without JavaScript or with reduced motion. */
export default function BuildersLine({ d, viewBox, className, trigger = "scroll" }: BuildersLineProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const path = pathRef.current!;
    const length = path.getTotalLength();

    gsap.fromTo(
      path,
      { strokeDasharray: length, strokeDashoffset: length },
      {
        strokeDashoffset: 0,
        ...(trigger === "mount"
          ? { duration: 2.4, ease: "power2.inOut", delay: 0.3 }
          : {
              ease: "none",
              scrollTrigger: { trigger: svgRef.current, start: "top 85%", end: "bottom 45%", scrub: 0.6 },
            }),
      },
    );
  });

  return (
    <svg ref={svgRef} viewBox={viewBox} className={className} fill="none" aria-hidden="true">
      <path ref={pathRef} d={d} stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" />
    </svg>
  );
}
