import T from "@/components/language/T";
import Reveal from "@/components/motion/Reveal";
import Photo from "@/components/ui/Photo";
import { localities } from "@/data/guide";
import { photos } from "@/data/photos";

/** Horizontal position of each stop on the drawn road, in px. */
const bends = [10, 22, 30, 24, 38, 50, 58];
const ROW = 100;

const road = bends.reduce((path, x, index) => {
  const y = (index + 0.5) * ROW;
  if (index === 0) return `M${x},0 L${x},${y}`;
  return `${path} C${bends[index - 1]},${y - ROW / 2} ${x},${y - ROW / 2} ${x},${y}`;
}, "");

export default function AlongTheRoad() {
  return (
    <section className="gutter section">
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <h2 className="h-xl">
              <T en="Along the East Coast Road" ta="கிழக்கு கடற்கரைச் சாலை நெடுக" />
            </h2>
            <p className="mt-5 max-w-sm text-slate">
              <T
                en="From the edge of the city to the temples by the sea, and what each place is known for."
                ta="நகரத்தின் எல்லையிலிருந்து கடலோரக் கோயில்கள் வரை. ஒவ்வொரு இடத்தின் சிறப்பு."
              />
            </p>
            <Reveal type="open" className="mt-10">
              <Photo photo={photos.coastRoad} sizes="(max-width: 767px) 100vw, 40vw" className="aspect-4/3" />
            </Reveal>
          </div>
        </div>

        <div className="relative md:col-span-6 md:col-start-7">
          <Reveal type="draw" className="absolute inset-y-0 left-0 w-17">
            <svg viewBox="0 0 68 700" preserveAspectRatio="none" className="size-full" fill="none" aria-hidden="true">
              <path
                d={`${road} L${bends.at(-1)},700`}
                stroke="var(--color-gold)"
                strokeWidth={1.5}
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </Reveal>
          <ol className="grid auto-rows-fr">
            {localities.map(({ name, note }, index) => (
              <li key={name.en} className="relative flex min-h-28 flex-col justify-center py-4 pl-24">
                <span
                  className="absolute top-1/2 size-2.5 -translate-1/2 bg-navy"
                  style={{ left: bends[index] }}
                  aria-hidden="true"
                />
                <h3 className="h-lg">
                  <T {...name} />
                </h3>
                <p className="mt-1 max-w-md text-slate">
                  <T {...note} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
