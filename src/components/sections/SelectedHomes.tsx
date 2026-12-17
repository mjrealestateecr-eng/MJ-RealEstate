import Link from "next/link";
import T from "@/components/language/T";
import Reveal from "@/components/motion/Reveal";
import Photo from "@/components/ui/Photo";
import SampleTag from "@/components/ui/SampleTag";
import TextLink from "@/components/ui/TextLink";
import { projects, statusLabel } from "@/data/projects";

const layouts = [
  { wrap: "md:col-span-8", photo: "aspect-4/3 md:aspect-16/10", sizes: "(max-width: 767px) 100vw, 64vw" },
  { wrap: "md:col-span-4 md:self-end", photo: "aspect-4/5", sizes: "(max-width: 767px) 100vw, 32vw" },
  { wrap: "md:col-span-7 md:col-start-5", photo: "aspect-4/3 md:aspect-16/10", sizes: "(max-width: 767px) 100vw, 56vw" },
];

export default function SelectedHomes() {
  const homes = projects.filter(({ featured }) => featured).slice(0, layouts.length);
  if (homes.length === 0) return null;

  return (
    <section className="gutter section">
      <div className="max-w-2xl">
        <h2 className="h-xl">
          <T en="Homes by MJ Builders" ta="MJ Builders கட்டும் வீடுகள்" />
        </h2>
        <p className="mt-5 max-w-md text-slate">
          <T
            en="MJ Builders is our building arm. If you have land, we can build on it."
            ta="MJ Builders எங்கள் கட்டுமானப் பிரிவு. உங்களிடம் நிலம் இருந்தால், அதில் நாங்கள் கட்டித் தருவோம்."
          />
        </p>
      </div>

      <div className="mt-12 grid gap-x-8 gap-y-16 md:mt-16 md:grid-cols-12 md:gap-y-24">
        {homes.map((home, index) => {
          const layout = layouts[index];
          return (
            <Reveal key={home.slug} className={layout.wrap}>
              <article className="group relative">
                <Photo
                  photo={home.cover}
                  sizes={layout.sizes}
                  className={layout.photo}
                  imageClassName="transition-transform duration-1000 group-hover:scale-[1.03]"
                />
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="h-lg">
                    <Link href={`/projects/${home.slug}`} className="after:absolute after:inset-0">
                      <T {...home.name} />
                    </Link>
                  </h3>
                  {home.sample && <SampleTag />}
                </div>
                <p className="mt-1 text-slate">
                  <T {...home.location} />, <T {...statusLabel[home.status]} /> {home.year}
                </p>
              </article>
            </Reveal>
          );
        })}
        <div className="md:col-span-4 md:col-start-1 md:row-start-2 md:self-end">
          <TextLink href="/projects">
            <T en="See all homes" ta="அனைத்து வீடுகளையும் காண" />
          </TextLink>
        </div>
      </div>
    </section>
  );
}
