import Image from "next/image";
import T from "@/components/language/T";
import Reveal from "@/components/motion/Reveal";
import Appointment from "@/components/sections/Appointment";
import { ProprietorNote } from "@/components/sections/Proprietor";
import Photo from "@/components/ui/Photo";
import TextLink from "@/components/ui/TextLink";
import { photos } from "@/data/photos";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About A. Manickam",
  description:
    "A. Manickam founded MJ Realty and has 35+ years of experience. Meet the person who handles your land, property or home in Chennai.",
  path: "/about",
  image: "/social/about.jpg",
});

export default function AboutPage() {
  return (
    <>
      <section className="gutter page-top pb-[clamp(72px,9vw,144px)]">
        <div className="grid items-end gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <h1 className="h-hero">
              <T en={site.proprietor.name} ta={site.proprietor.nameTa} />
            </h1>
            <p className="h-lg mt-6 max-w-[26ch]">
              <T
                en={`Founder of ${site.name}, with ${site.experienceYears}+ years of experience.`}
                ta={`${site.name} நிறுவனர். ${site.experienceYears} ஆண்டுகளுக்கு மேலான அனுபவம்.`}
              />
            </p>
            <div className="mt-10 grid max-w-xl gap-5 border-t border-gold pt-8 text-slate">
              <p>
                <T
                  en="Most people buy land once or twice in their life. It helps to have someone next to you who has been through it many times."
                  ta="பெரும்பாலானோர் வாழ்க்கையில் ஓரிரு முறைதான் நிலம் வாங்குகிறார்கள். பலமுறை அனுபவப்பட்ட ஒருவர் அருகில் இருப்பது உதவும்."
                />
              </p>
              <p>
                <T
                  en="When you call MJ Realty, you speak to the person who runs it."
                  ta="MJ Realty-ஐ அழைத்தால், அதை நடத்துபவரிடமே நேரடியாகப் பேசுவீர்கள்."
                />
              </p>
            </div>
          </div>
          <div className="relative aspect-4/5 md:col-span-4 md:col-start-9">
            <Image
              src={site.proprietor.photo}
              alt={`${site.proprietor.name}, founder of ${site.name}`}
              fill
              preload
              sizes="(max-width: 767px) 100vw, 32vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="gutter section bg-white">
        <Reveal className="md:ml-[25%]">
          <ProprietorNote />
        </Reveal>
      </section>

      <section className="gutter section">
        <div className="grid gap-14 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-7">
            <Photo photo={photos.realty} sizes="(max-width: 767px) 100vw, 56vw" className="aspect-4/3" />
            <h2 className="h-lg mt-6">{site.name}</h2>
            <p className="mt-2 max-w-md text-slate">
              <T
                en="Our main work: buying and selling land and property."
                ta="எங்கள் முதன்மைப் பணி: நிலமும் சொத்தும் வாங்குவது, விற்பது."
              />
            </p>
            <TextLink href="/land">
              <T en="See the land" ta="நிலங்களைக் காண" />
            </TextLink>
          </Reveal>
          <Reveal className="md:col-span-4 md:col-start-9 md:mt-32">
            <Photo photo={photos.builders} sizes="(max-width: 767px) 100vw, 32vw" className="aspect-4/5" />
            <h2 className="h-lg mt-6">{site.buildingArm}</h2>
            <p className="mt-2 max-w-md text-slate">
              <T
                en="Our building arm. Homes planned and built on your land."
                ta="எங்கள் கட்டுமானப் பிரிவு. உங்கள் நிலத்தில் திட்டமிட்டுக் கட்டும் வீடுகள்."
              />
            </p>
            <TextLink href="/projects">
              <T en="See the homes" ta="வீடுகளைக் காண" />
            </TextLink>
          </Reveal>
        </div>
      </section>

      <Appointment />
    </>
  );
}
