import T from "@/components/language/T";
import Reveal from "@/components/motion/Reveal";
import { testimonials } from "@/data/testimonials";

export default function ClientWords() {
  const [lead, ...others] = testimonials;
  if (!lead) return null;

  return (
    <section className="gutter section bg-white">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 border-b border-gold pb-6">
        <h2 className="h-lg">
          <T en="What clients say" ta="வாடிக்கையாளர்கள் சொல்வது" />
        </h2>
        {testimonials.some(({ sample }) => sample) && (
          <p className="text-sm text-slate">
            <T
              en="Sample text. Real client words will replace this."
              ta="இது மாதிரி உரை. உண்மையான வாடிக்கையாளர்களின் கருத்துகள் இங்கு வரும்."
            />
          </p>
        )}
      </div>

      <Reveal className="mt-12 md:mt-20">
        <figure>
          <blockquote className="h-xl max-w-[22ch] ta:max-w-[34ch]">
            <T en={`“${lead.quote.en}”`} ta={`“${lead.quote.ta}”`} />
          </blockquote>
          <figcaption className="mt-6 text-slate">
            <T {...lead.from} />
          </figcaption>
        </figure>
      </Reveal>

      <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-8">
        {others.map(({ quote, from }, index) => (
          <Reveal
            key={quote.en}
            className={index === 0 ? "md:col-span-4 md:col-start-4" : "md:col-span-4 md:col-start-9 md:mt-16"}
          >
            <figure>
              <blockquote className="h-md">
                <T en={`“${quote.en}”`} ta={`“${quote.ta}”`} />
              </blockquote>
              <figcaption className="mt-4 text-slate">
                <T {...from} />
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
