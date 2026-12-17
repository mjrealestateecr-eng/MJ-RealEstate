import Image from "next/image";
import T from "@/components/language/T";
import Reveal from "@/components/motion/Reveal";
import TextLink from "@/components/ui/TextLink";
import { site } from "@/data/site";

export function ProprietorNote() {
  const { name, nameTa, role, note, noteApproved } = site.proprietor;

  return (
    <figure>
      <blockquote className="h-lg max-w-[34ch]">
        <T en={`“${note.en}”`} ta={`“${note.ta}”`} />
      </blockquote>
      <figcaption className="mt-6">
        <span className="block font-medium">
          <T en={name} ta={nameTa} />
        </span>
        <span className="block text-slate">
          <T {...role} />
        </span>
        {!noteApproved && (
          <span className="mt-2 block text-sm text-slate">
            <T en="[Draft: proprietor to approve]" ta="[வரைவு: நிறுவனர் ஒப்புதல் தேவை]" />
          </span>
        )}
      </figcaption>
    </figure>
  );
}

export default function Proprietor() {
  return (
    <section className="gutter pb-[clamp(72px,9vw,144px)]">
      <div className="grid items-end gap-10 md:grid-cols-12 md:gap-8">
        <Reveal type="open" className="md:col-span-5">
          <div className="relative aspect-4/5">
            <Image
              src={site.proprietor.photo}
              alt={`${site.proprietor.name}, founder of ${site.name}`}
              fill
              sizes="(max-width: 767px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal className="md:col-span-6 md:col-start-7">
          <h2>
            <span className="block font-display text-[clamp(6.5rem,17vw,16rem)] leading-[0.8]">
              {site.experienceYears}
              <span className="text-gold" aria-hidden="true">
                +
              </span>
            </span>
            <span className="h-lg mt-6 block border-t border-gold pt-5">
              <T en="years of experience, and one person to call" ta="ஆண்டுகளுக்கு மேலான அனுபவம். அழைக்க ஒரே நபர்" />
            </span>
          </h2>
          <div className="mt-10 border-t border-line pt-8 md:mt-14">
            <ProprietorNote />
            <TextLink href="/about" className="mt-6">
              <T en="About A. Manickam" ta="A. மாணிக்கம் பற்றி" />
            </TextLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
