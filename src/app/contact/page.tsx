import Image from "next/image";
import T from "@/components/language/T";
import Reveal from "@/components/motion/Reveal";
import Appointment from "@/components/sections/Appointment";
import Faq from "@/components/sections/Faq";
import { buttonClass } from "@/components/ui/Button";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Request an appointment",
  description: "Call, WhatsApp or email MJ Realty in Chennai, or send a short message to set up a visit.",
  path: "/contact",
  image: "/social/contact.jpg",
});

export default function ContactPage() {
  return (
    <>
      <Appointment heading="h1" />
      <section className="grid bg-white md:grid-cols-2">
        <Reveal type="open" className="relative min-h-104 md:order-last md:min-h-144">
          <Image
            src={site.proprietor.photo}
            alt={`${site.proprietor.name}, founder of ${site.name}`}
            fill
            sizes="(max-width: 767px) 100vw, 50vw"
            className="object-cover object-[50%_30%]"
          />
        </Reveal>
        <div className="gutter section self-center">
          <h2 className="h-xl">
            <T en="Or come and meet us" ta="அல்லது நேரில் வந்து சந்தியுங்கள்" />
          </h2>
          <p className="mt-5 max-w-md text-slate">
            <T
              en="Call before you come, so A. Manickam is at the office and not out on a site."
              ta="வரும் முன் அழையுங்கள். A. மாணிக்கம் வெளியே இடம் பார்க்கச் செல்லாமல் அலுவலகத்தில் இருப்பார்."
            />
          </p>
          {site.contact.address && <p className="mt-5">{site.contact.address}</p>}
          <a
            href={site.contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClass("navy")} mt-8`}
          >
            <T en="Open the office in Google Maps" ta="அலுவலகத்தை Google Maps-இல் திறக்க" />
          </a>
        </div>
      </section>
      <Faq />
    </>
  );
}
