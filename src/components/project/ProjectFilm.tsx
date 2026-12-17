"use client";

import { useState } from "react";
import T from "@/components/language/T";

/** The player loads only after a click, so the page stays light. */
export default function ProjectFilm({ film }: { film: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="gutter section">
      <div className="aspect-video bg-deep text-ivory">
        {playing ? (
          <iframe src={film} title="Project film" className="size-full" allow="autoplay; fullscreen" allowFullScreen />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="h-lg size-full">
            <T en="Play the film" ta="படத்தைப் பார்க்க" />
          </button>
        )}
      </div>
    </section>
  );
}
