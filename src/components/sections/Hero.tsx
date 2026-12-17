"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import T from "@/components/language/T";
import BuildersLine from "@/components/motion/BuildersLine";
import Button from "@/components/ui/Button";
import { site } from "@/data/site";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // The page comes first, then the film. If autoplay is refused, the photo stays up.
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => videoRef.current?.play().catch(() => {}), 1500);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, []);

  return (
    <section className="relative flex min-h-svh items-end overflow-hidden bg-deep text-ivory">
      <Image src="/images/hero-poster.jpg" alt="" fill preload sizes="100vw" className="object-cover" />
      <video
        ref={videoRef}
        onPlaying={() => setPlaying(true)}
        className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${
          playing ? "opacity-100" : "opacity-0"
        }`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
      >
        <source src="/images/hero-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
        <source src="/images/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-deep/30" />
      <div className="absolute inset-0 bg-linear-to-t from-deep via-deep/55 to-deep/20" />

      <div className="gutter relative w-full pt-32 pb-10 md:pb-14">
        <h1 className="h-hero max-w-[14ch] ta:max-w-[22ch]">
          <T en="Land, property and homes in Chennai" ta="சென்னையில் நிலம், சொத்து, வீடுகள்" />
        </h1>
        <p className="mt-6 max-w-md text-lg">
          <T
            en="Buy or sell with one person who handles it from the first visit to the registration."
            ta="முதல் பார்வை முதல் பதிவு வரை, ஒரே நபர் உங்களுடன் இருப்பார்."
          />
        </p>
        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <Button href="/contact">
            <T {...site.cta} />
          </Button>
          <Button href="/land" variant="outline">
            <T en="See the land" ta="நிலங்களைக் காண" />
          </Button>
        </div>
        <BuildersLine
          trigger="mount"
          viewBox="0 0 1200 120"
          d="M0,118 L820,118 L820,62 L790,62 L900,12 L1010,62 L980,62 L980,118 L935,118 L935,82 L905,82 L905,118 L1200,118"
          className="mt-6 hidden w-full text-gold md:block"
        />
      </div>
    </section>
  );
}
