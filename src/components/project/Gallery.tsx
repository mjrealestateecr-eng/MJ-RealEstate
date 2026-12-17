"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import T from "@/components/language/T";
import Photo from "@/components/ui/Photo";
import type { GalleryImage } from "@/data/projects";

type Indexed = { image: GalleryImage; index: number };

/** Landscape photos take a full row. Two upright photos in a row share one. */
function toRows(images: GalleryImage[]) {
  const rows: Indexed[][] = [];
  images.forEach((image, index) => {
    const last = rows.at(-1);
    const canPair = image.orientation !== "landscape" && last?.length === 1 && last[0].image.orientation !== "landscape";
    if (canPair) last.push({ image, index });
    else rows.push([{ image, index }]);
  });
  return rows;
}

export default function Gallery({ images }: { images: GalleryImage[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  function goTo(index: number, behavior: ScrollBehavior = "smooth") {
    const track = trackRef.current!;
    track.scrollTo({ left: index * track.clientWidth, behavior });
  }

  function open(index: number) {
    dialogRef.current?.showModal();
    setCurrent(index);
    goTo(index, "instant");
  }

  function onKeyDown(event: KeyboardEvent) {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    goTo(current + step);
  }

  const control = "flex min-h-12 min-w-12 items-center justify-center text-2xl disabled:opacity-30";

  return (
    <>
      <section aria-label="Photographs" className="gutter grid gap-5 pb-[clamp(72px,9vw,144px)] md:gap-8">
        {toRows(images).map((row) => {
          const upright = row[0].image.orientation !== "landscape";
          return (
            <div key={row[0].index} className={upright ? "grid grid-cols-2 items-start gap-5 md:grid-cols-12 md:gap-8" : ""}>
              {row.map(({ image, index }, position) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => open(index)}
                  className={`group block w-full ${
                    upright ? (position === 0 ? "md:col-span-5" : "md:col-span-6 md:col-start-7 md:mt-20") : ""
                  }`}
                >
                  <span className="sr-only">Enlarge photo:</span>
                  <Photo
                    photo={image}
                    sizes={upright ? "50vw" : "100vw"}
                    className={upright ? "aspect-3/4" : "aspect-4/3 md:aspect-16/9"}
                    imageClassName="transition-transform duration-1000 group-hover:scale-[1.02]"
                  />
                </button>
              ))}
            </div>
          );
        })}
      </section>

      <dialog
        ref={dialogRef}
        onKeyDown={onKeyDown}
        data-lenis-prevent
        aria-label="Photographs"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-deep text-ivory open:animate-[fade-in_300ms_ease-out]"
      >
        <div className="flex h-full flex-col">
          <div className="flex justify-end p-3">
            <button type="button" onClick={() => dialogRef.current?.close()} className="min-h-11 px-4">
              <T en="Close" ta="மூடு" />
            </button>
          </div>
          <div
            ref={trackRef}
            onScroll={({ currentTarget }) =>
              setCurrent(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth))
            }
            className="no-scrollbar flex flex-1 snap-x snap-mandatory overflow-x-auto overscroll-contain"
          >
            {images.map((image) => (
              <div key={image.src} className="relative h-full w-full shrink-0 snap-center">
                <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-contain md:px-16" />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between p-3">
            <button
              type="button"
              className={control}
              onClick={() => goTo(current - 1)}
              disabled={current === 0}
              aria-label="Previous photo"
            >
              &larr;
            </button>
            <p className="text-center text-sm tabular-nums" aria-live="polite">
              {current + 1} / {images.length}
              {images[current]?.stock && (
                <span className="block">
                  <T en="Representative image" ta="மாதிரிப் படம்" />
                </span>
              )}
            </p>
            <button
              type="button"
              className={control}
              onClick={() => goTo(current + 1)}
              disabled={current === images.length - 1}
              aria-label="Next photo"
            >
              &rarr;
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
