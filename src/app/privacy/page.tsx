import T from "@/components/language/T";
import { site } from "@/data/site";
import { bi } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";

// Have a lawyer read this page before launch.

export const metadata = buildMetadata({
  title: "Privacy",
  description: "What MJ Realty does with the details you send through this website.",
  path: "/privacy",
});

const form = site.tallyFormId
  ? bi(
      "The appointment form is run by Tally. It collects the details you type in and sends them to us. Tally's own privacy policy also applies.",
      "சந்திப்புப் படிவத்தை Tally நடத்துகிறது. நீங்கள் எழுதும் விவரங்கள் எங்களுக்கு அனுப்பப்படும். Tally-யின் தனியுரிமைக் கொள்கையும் பொருந்தும்.",
    )
  : bi(
      "The appointment form writes a WhatsApp message for you. This website does not save it. We receive it only when you press send in WhatsApp, and WhatsApp's own privacy policy applies.",
      "சந்திப்புப் படிவம் உங்களுக்காக ஒரு WhatsApp செய்தியை எழுதும். இந்த இணையதளம் அதைச் சேமிக்காது. நீங்கள் WhatsApp-இல் அனுப்பினால் மட்டுமே எங்களுக்கு வரும். WhatsApp-இன் தனியுரிமைக் கொள்கை பொருந்தும்.",
    );

const sections = [
  { title: bi("The form", "படிவம்"), text: form },
  {
    title: bi("How we use your details", "உங்கள் விவரங்களை எப்படிப் பயன்படுத்துகிறோம்"),
    text: bi(
      "We use them to reply to you and arrange a visit. We do not sell them.",
      "உங்களுக்குப் பதில் சொல்லவும், சந்திப்பு ஏற்பாடு செய்யவும் மட்டும். அவற்றை விற்பதில்லை.",
    ),
  },
  ...(site.gaId
    ? [
        {
          title: bi("Visitor numbers", "பார்வையாளர் எண்ணிக்கை"),
          text: bi(
            "We use Google Analytics to see which pages are read and which buttons are used. It sets cookies in your browser.",
            "எந்தப் பக்கங்கள் படிக்கப்படுகின்றன என்று அறிய Google Analytics பயன்படுத்துகிறோம். அது உங்கள் உலாவியில் குக்கீகளை வைக்கும்.",
          ),
        },
      ]
    : []),
  {
    title: bi("Your language choice", "உங்கள் மொழித் தேர்வு"),
    text: bi(
      "If you switch to Tamil, your browser remembers it. That setting stays on your device.",
      "நீங்கள் தமிழுக்கு மாறினால், உங்கள் உலாவி அதை நினைவில் வைக்கும். அது உங்கள் சாதனத்தில் மட்டுமே இருக்கும்.",
    ),
  },
];

export default function PrivacyPage() {
  return (
    <section className="gutter page-top pb-[clamp(72px,9vw,144px)]">
      <h1 className="h-hero">
        <T en="Privacy" ta="தனியுரிமை" />
      </h1>
      <div className="mt-14 grid max-w-2xl gap-10">
        {sections.map(({ title, text }) => (
          <div key={title.en}>
            <h2 className="h-lg">
              <T {...title} />
            </h2>
            <p className="mt-3 text-slate">
              <T {...text} />
            </p>
          </div>
        ))}
        <div>
          <h2 className="h-lg">
            <T en="Ask us to delete them" ta="அவற்றை நீக்கச் சொல்ல" />
          </h2>
          <p className="mt-3 text-slate">
            <T en="Write to" ta="எழுதவும்:" />{" "}
            <a href={`mailto:${site.contact.email}`} className="text-navy underline decoration-gold underline-offset-4">
              {site.contact.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
