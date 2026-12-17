import T from "@/components/language/T";
import ReraBlock from "@/components/project/ReraBlock";
import Photo from "@/components/ui/Photo";
import SampleTag from "@/components/ui/SampleTag";
import { textLinkClass } from "@/components/ui/TextLink";
import { landStatusLabel, toSqFt, type LandParcel } from "@/data/land";
import { whatsappUrl } from "@/data/site";

interface LandListingProps {
  parcel: LandParcel;
  sizes: string;
  photoClassName: string;
  heading?: "h2" | "h3";
}

export default function LandListing({ parcel, sizes, photoClassName, heading: Heading = "h3" }: LandListingProps) {
  const { name, location, cents, status, note, photo, rera, sample } = parcel;

  return (
    <article>
      <Photo photo={photo} sizes={sizes} className={photoClassName} />
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <Heading className="h-lg">
          <T {...name} />
        </Heading>
        {sample && <SampleTag />}
      </div>
      <p className="mt-1 flex flex-wrap justify-between gap-x-4 text-slate">
        <T {...location} />
        <span className="text-navy">
          <T {...landStatusLabel[status]} />
        </span>
      </p>
      <p className="mt-4 flex flex-wrap gap-x-6 border-t border-line pt-4 tabular-nums">
        <span className="font-medium">
          {cents} <T en="cents" ta="சென்ட்" />
        </span>
        <span>
          {toSqFt(cents).toLocaleString("en-IN")} <T en="sq. ft." ta="சதுர அடி" />
        </span>
      </p>
      <p className="mt-3 max-w-prose text-slate">
        <T {...note} />
      </p>
      {rera && (
        <div className="mt-4 border border-line">
          <ReraBlock rera={rera} />
        </div>
      )}
      {status !== "Sold" && (
        <a
          href={whatsappUrl(`Hello MJ Realty, I would like to know more about this land: ${name.en}, ${location.en}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className={`${textLinkClass} mt-2`}
        >
          <T en="Ask about this land" ta="இந்த நிலம் பற்றிக் கேட்க" />
        </a>
      )}
    </article>
  );
}
