import T from "@/components/language/T";
import Reveal from "@/components/motion/Reveal";
import { papers } from "@/data/guide";

export default function PapersToCheck() {
  return (
    <section className="gutter section bg-deep text-ivory">
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-4">
          <h2 className="h-xl">
            <T en="Six papers to see before you buy land" ta="நிலம் வாங்கும் முன் பார்க்க வேண்டிய ஆறு ஆவணங்கள்" />
          </h2>
          <p className="mt-6 max-w-sm text-champagne">
            <T
              en="Ask us for every one. If a paper is missing, ask us why."
              ta="அனைத்தையும் எங்களிடம் கேளுங்கள். ஏதாவது இல்லையென்றால், ஏன் என்று கேளுங்கள்."
            />
          </p>
        </Reveal>

        <dl className="md:col-span-7 md:col-start-6">
          {papers.map(({ name, note }) => (
            <Reveal key={name.en} className="grid gap-x-8 gap-y-2 border-t border-ivory/20 py-6 sm:grid-cols-[2fr_3fr]">
              <dt className="h-md">
                <T {...name} />
              </dt>
              <dd className="text-ivory/80">
                <T {...note} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
