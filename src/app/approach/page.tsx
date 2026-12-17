import T from "@/components/language/T";
import Reveal from "@/components/motion/Reveal";
import Appointment from "@/components/sections/Appointment";
import Steps from "@/components/sections/Steps";
import PageIntro from "@/components/ui/PageIntro";
import Photo from "@/components/ui/Photo";
import { photos } from "@/data/photos";
import { buildingSteps, buyingSteps } from "@/data/steps";
import { bi } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "How we work",
  description:
    "How MJ Realty handles buying and selling land in Chennai, step by step, and how MJ Builders plans, builds and hands over a home.",
  path: "/approach",
  image: "/social/approach.jpg",
});

const materials = [
  {
    photo: photos.stone,
    name: bi("Stone", "கல்"),
    text: bi("For floors and steps that are walked on every day.", "தினமும் நடக்கும் தரைக்கும் படிகளுக்கும்."),
  },
  {
    photo: photos.wood,
    name: bi("Wood", "மரம்"),
    text: bi("For doors and windows that open and close for decades.", "பல ஆண்டுகள் திறந்து மூடும் கதவு, ஜன்னல்களுக்கு."),
  },
  {
    photo: photos.plaster,
    name: bi("Lime plaster", "சுண்ணாம்புப் பூச்சு"),
    text: bi("For walls that let moisture out and stay cool.", "ஈரத்தை வெளியேற்றி, குளிர்ச்சியாக இருக்கும் சுவர்களுக்கு."),
  },
];

export default function ApproachPage() {
  return (
    <>
      <PageIntro
        title={bi("How we work", "நாங்கள் வேலை செய்யும் விதம்")}
        text={bi(
          "The same person from start to finish, whether you are buying land, selling it or building on it.",
          "நிலம் வாங்கினாலும், விற்றாலும், கட்டினாலும், தொடக்கம் முதல் முடிவு வரை ஒரே நபர்.",
        )}
      />
      <Steps title={bi("Buying or selling land", "நிலம் வாங்க அல்லது விற்க")} steps={buyingSteps} className="bg-white" />

      <Reveal type="open">
        <Photo photo={photos.site} sizes="100vw" className="aspect-4/5 sm:aspect-16/9 lg:aspect-21/9" />
      </Reveal>

      <Steps title={bi("Building a home", "வீடு கட்ட")} steps={buildingSteps} />

      <section className="gutter section bg-deep text-ivory">
        <h2 className="h-xl max-w-[18ch]">
          <T en="What we like to build with" ta="நாங்கள் விரும்பிப் பயன்படுத்தும் பொருட்கள்" />
        </h2>
        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12 md:gap-8">
          {materials.map(({ photo, name, text }, index) => (
            <Reveal
              key={name.en}
              className={["md:col-span-5", "md:col-span-4 md:mt-24", "md:col-span-3 md:mt-48"][index]}
            >
              <Photo photo={photo} sizes="(max-width: 767px) 100vw, 40vw" className="aspect-4/5" />
              <h3 className="h-lg mt-5">
                <T {...name} />
              </h3>
              <p className="mt-2 max-w-xs text-ivory/80">
                <T {...text} />
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="border-t border-gold/40">
        <Appointment />
      </div>
    </>
  );
}
