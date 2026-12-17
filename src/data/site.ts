import { bi } from "@/lib/i18n";

export const site = {
  name: "MJ Realty",
  buildingArm: "MJ Builders",
  city: "Chennai",
  experienceYears: 35,
  proprietor: {
    name: "A. Manickam",
    nameTa: "A. மாணிக்கம்",
    role: bi("Founder, MJ Realty", "நிறுவனர், MJ Realty"),
    photo: "/images/proprietor.jpg",
    note: bi(
      "I go to every site myself, before we sell it and while we build on it. If something is not right with a piece of land, you will hear it from me first.",
      "ஒவ்வொரு இடத்தையும் நானே நேரில் பார்க்கிறேன். விற்பதற்கு முன்பும், கட்டும் போதும். நிலத்தில் ஏதாவது குறை இருந்தால், அதை முதலில் நானே உங்களிடம் சொல்வேன்.",
    ),
    /** Set to true once A. Manickam has approved the note. Removes the draft mark. */
    noteApproved: false,
  },
  contact: {
    phone: "+918680996677",
    phoneDisplay: "86809 96677",
    whatsapp: "918680996677",
    email: "mjrealestateecr@gmail.com",
    mapsUrl: "https://maps.app.goo.gl/5jCVoWsMuEKV9Raw9?g_st=iw",
    address: null as string | null,
  },
  social: {
    instagram: null as string | null,
  },
  /** Bare domain, e.g. "example.com". Used for canonical URLs and the sitemap. */
  domain: null as string | null,
  /** With a Tally ID the Tally form is used. Without one, the WhatsApp form is. */
  tallyFormId: null as string | null,
  gaId: null as string | null,
  nav: [
    { href: "/", label: bi("Home", "முகப்பு") },
    { href: "/land", label: bi("Land", "நிலம்") },
    { href: "/projects", label: bi("Homes", "வீடுகள்") },
    { href: "/approach", label: bi("How we work", "செயல்முறை") },
    { href: "/about", label: bi("About", "எங்களைப் பற்றி") },
    { href: "/contact", label: bi("Contact", "தொடர்பு") },
  ],
  cta: bi("Request an appointment", "சந்திப்பு கோரவும்"),
};

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${site.contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
