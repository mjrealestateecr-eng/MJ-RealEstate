import T from "@/components/language/T";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { landParcels } from "@/data/land";
import LandListing from "./LandListing";

export default function LandForSale() {
  const [first, ...rest] = landParcels.filter(({ status }) => status !== "Sold").slice(0, 3);
  if (!first) return null;

  return (
    <section className="gutter section bg-white">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <h2 className="h-xl max-w-[16ch] ta:max-w-[30ch]">
          <T en="Land for sale now" ta="இப்போது விற்பனைக்கு உள்ள நிலம்" />
        </h2>
        <div className="hidden md:block">
          <Button href="/land" variant="navy">
            <T en="See all land" ta="அனைத்து நிலங்கள்" />
          </Button>
        </div>
      </div>

      <div className="mt-12 grid gap-14 md:mt-16 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-7">
          <LandListing
            parcel={first}
            sizes="(max-width: 767px) 100vw, 56vw"
            photoClassName="aspect-4/3 md:aspect-4/5"
          />
        </Reveal>
        <div className="grid content-start gap-14 md:col-span-5 md:mt-24 lg:col-span-4 lg:col-start-9">
          {rest.map((parcel) => (
            <Reveal key={parcel.slug}>
              <LandListing parcel={parcel} sizes="(max-width: 767px) 100vw, 32vw" photoClassName="aspect-4/3" />
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-12 md:hidden">
        <Button href="/land" variant="navy" className="w-full">
          <T en="See all land" ta="அனைத்து நிலங்கள்" />
        </Button>
      </div>
    </section>
  );
}
