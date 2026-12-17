import Link from "next/link";
import T from "@/components/language/T";
import { site, whatsappUrl } from "@/data/site";

const linkClass = "flex min-h-11 w-fit items-center transition-colors duration-300 hover:text-champagne";

export default function Footer() {
  return (
    <footer data-contact className="gutter border-t border-gold/40 bg-deep pt-16 pb-10 text-ivory md:pt-24">
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4 lg:col-span-6">
          <p className="font-display text-[clamp(3rem,6.5vw,7rem)] leading-none">{site.name}</p>
          <p className="mt-6 max-w-sm text-champagne">
            <T
              en="Land and property on the East Coast Road. Homes built by MJ Builders."
              ta="கிழக்கு கடற்கரைச் சாலையில் நிலமும் சொத்தும். MJ Builders கட்டும் வீடுகள்."
            />
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3 lg:col-span-2">
          {site.nav.map(({ href, label }) => (
            <Link key={href} href={href} className={linkClass}>
              <T {...label} />
            </Link>
          ))}
        </nav>

        <div className="md:col-span-5 lg:col-span-4">
          <a href={`tel:${site.contact.phone}`} className={linkClass}>
            {site.contact.phoneDisplay}
          </a>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={linkClass}>
            WhatsApp
          </a>
          <a href={`mailto:${site.contact.email}`} className={linkClass}>
            {site.contact.email}
          </a>
          <a href={site.contact.mapsUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {site.contact.address ?? <T en="Find our office on the map" ta="அலுவலகத்தை வரைபடத்தில் காண" />}
          </a>
          {site.social.instagram && (
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Instagram
            </a>
          )}
        </div>
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-x-8 border-t border-ivory/15 pt-6 text-sm text-ivory/75">
        <p>
          &copy; {new Date().getFullYear()} {site.name}
        </p>
        <Link href="/privacy" className={linkClass}>
          <T en="Privacy" ta="தனியுரிமை" />
        </Link>
      </div>
    </footer>
  );
}
