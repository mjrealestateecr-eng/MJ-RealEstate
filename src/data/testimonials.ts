import { bi, type Bi } from "@/lib/i18n";

export interface Testimonial {
  quote: Bi;
  from: Bi;
  /** Made-up text. While any entry is a sample, the section says so on the page. */
  sample?: boolean;
}

/** The first quote is shown large, the next two below it. An empty list hides the section. */
export const testimonials: Testimonial[] = [
  {
    quote: bi(
      "We walked the plot together before anyone talked about price.",
      "விலை பேசும் முன்பே, சேர்ந்து மனையைச் சுற்றிப் பார்த்தோம்.",
    ),
    from: bi("A land buyer", "நிலம் வாங்கியவர்"),
    sample: true,
  },
  {
    quote: bi(
      "Every time I called, I got a straight answer from the same person.",
      "எப்போது அழைத்தாலும், அதே நபரிடமிருந்து நேரான பதில் கிடைத்தது.",
    ),
    from: bi("A property seller", "சொத்து விற்றவர்"),
    sample: true,
  },
  {
    quote: bi(
      "We live abroad. They sent us photos and papers, and waited while we checked them.",
      "நாங்கள் வெளிநாட்டில் இருக்கிறோம். படங்களும் ஆவணங்களும் அனுப்பி, நாங்கள் சரிபார்க்கும் வரை காத்திருந்தார்.",
    ),
    from: bi("A buyer living overseas", "வெளிநாட்டில் வாழும் வாடிக்கையாளர்"),
    sample: true,
  },
];
