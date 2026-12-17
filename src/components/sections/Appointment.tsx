import EnquiryForm from "@/components/enquiry/EnquiryForm";
import T from "@/components/language/T";
import { textLinkClass } from "@/components/ui/TextLink";
import { site, whatsappUrl } from "@/data/site";

interface AppointmentProps {
  project?: string;
  /** The contact page uses this section as its main content. */
  heading?: "h1" | "h2";
}

export default function Appointment({ project, heading: Heading = "h2" }: AppointmentProps) {
  return (
    <section data-contact className={`gutter section bg-deep text-ivory ${Heading === "h1" ? "page-top" : ""}`}>
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <Heading className="h-xl">
            <T en="Tell us what you are looking for" ta="உங்களுக்கு என்ன வேண்டும் என்று சொல்லுங்கள்" />
          </Heading>
          <p className="mt-6 max-w-sm text-champagne">
            <T
              en="Buying, selling or building. A short message is enough to start."
              ta="வாங்க, விற்க, கட்ட. தொடங்க ஒரு சிறு செய்தி போதும்."
            />
          </p>
          <ul className="mt-8">
            <li>
              <a href={`tel:${site.contact.phone}`} className={`${textLinkClass} h-lg tabular-nums`}>
                {site.contact.phoneDisplay}
              </a>
            </li>
            <li className="mt-3">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
                <T en="Message on WhatsApp" ta="WhatsApp-இல் பேச" />
              </a>
            </li>
            {Heading === "h1" && (
              <>
                <li>
                  <a href={`mailto:${site.contact.email}`} className={textLinkClass}>
                    {site.contact.email}
                  </a>
                </li>
                <li>
                  <a href={site.contact.mapsUrl} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
                    {site.contact.address ?? <T en="Find our office on the map" ta="அலுவலகத்தை வரைபடத்தில் காண" />}
                  </a>
                </li>
              </>
            )}
          </ul>
        </div>
        <div className="border-t border-gold pt-8 md:col-span-6 md:col-start-7 md:pt-10">
          <EnquiryForm project={project} />
        </div>
      </div>
    </section>
  );
}
