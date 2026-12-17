import T from "@/components/language/T";
import Reveal from "@/components/motion/Reveal";
import Appointment from "@/components/sections/Appointment";
import Faq from "@/components/sections/Faq";
import LandListing from "@/components/sections/LandListing";
import PapersToCheck from "@/components/sections/PapersToCheck";
import { buttonClass } from "@/components/ui/Button";
import JsonLd from "@/components/ui/JsonLd";
import PageIntro from "@/components/ui/PageIntro";
import Photo from "@/components/ui/Photo";
import { landParcels } from "@/data/land";
import { photos } from "@/data/photos";
import { whatsappUrl } from "@/data/site";
import { bi } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structuredData";

export const metadata = buildMetadata({
  title: "Land and plots for sale on ECR",
  description:
    "Land and plots for sale on the East Coast Road, Chennai, with the papers to check before you buy and answers for NRI buyers.",
  path: "/land",
  image: "/social/land.jpg",
});

export default function LandPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Land", path: "/land" },
        ])}
      />
      <PageIntro
        title={bi("Land and plots for sale", "விற்பனைக்கு நிலமும் மனைகளும்")}
        text={bi(
          "A short list, so we know every plot well. Come and see the land before you decide.",
          "சிறிய பட்டியல். அதனால் ஒவ்வொரு மனையையும் நன்கு அறிவோம். முடிவு செய்யும் முன் நேரில் வந்து பாருங்கள்.",
        )}
      />

      <section className="gutter pb-[clamp(72px,9vw,144px)]">
        {landParcels.length === 0 ? (
          <p className="h-lg border-t border-gold pt-6">
            <T
              en="Nothing is listed today. Call us and tell us what you need."
              ta="இன்று பட்டியலில் எதுவும் இல்லை. உங்கள் தேவையை அழைத்துச் சொல்லுங்கள்."
            />
          </p>
        ) : (
          <div className="grid gap-x-8 gap-y-16 md:grid-cols-12 md:gap-y-24">
            {landParcels.map((parcel, index) => {
              const wide = index % 4 === 0 || index % 4 === 3;
              return (
                <Reveal
                  key={parcel.slug}
                  className={wide ? "md:col-span-7" : `md:col-span-5 ${index % 4 === 1 ? "md:mt-32" : ""}`}
                >
                  <LandListing
                    parcel={parcel}
                    heading="h2"
                    sizes={wide ? "(max-width: 767px) 100vw, 56vw" : "(max-width: 767px) 100vw, 40vw"}
                    photoClassName={wide ? "aspect-4/3 md:aspect-3/2" : "aspect-4/3"}
                  />
                </Reveal>
              );
            })}
          </div>
        )}
      </section>

      <section className="grid bg-white md:grid-cols-2">
        <Photo
          photo={photos.boundary}
          sizes="(max-width: 767px) 100vw, 50vw"
          className="aspect-4/3 md:aspect-auto md:min-h-136"
        />
        <div className="gutter section self-center">
          <h2 className="h-xl">
            <T en="Have land to sell?" ta="விற்க நிலம் உள்ளதா?" />
          </h2>
          <p className="mt-5 max-w-md text-slate">
            <T
              en="Send us the location and the size on WhatsApp. The first step is a visit to the land."
              ta="இடம், அளவு இரண்டையும் WhatsApp-இல் அனுப்புங்கள். முதல் படி, நிலத்தை நேரில் பார்ப்பது."
            />
          </p>
          <a
            href={whatsappUrl("Hello MJ Realty, I have land to sell.\nLocation: \nSize: ")}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClass("navy")} mt-8`}
          >
            <T en="Send land details" ta="நில விவரங்களை அனுப்ப" />
          </a>
        </div>
      </section>

      <PapersToCheck />
      <Faq />
      <Appointment />
    </>
  );
}
