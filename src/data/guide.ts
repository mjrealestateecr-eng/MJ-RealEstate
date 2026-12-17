import { bi } from "@/lib/i18n";

// Sources are listed in README.md. Have a property lawyer read this file before launch.

export const localities = [
  {
    name: bi("Thiruvanmiyur", "திருவான்மியூர்"),
    note: bi(
      "Where the road begins. A settled part of south Chennai, known for the Marundeeswarar temple.",
      "சாலை தொடங்கும் இடம். மருந்தீஸ்வரர் கோயிலுக்குப் பெயர் பெற்ற தென்சென்னைப் பகுதி.",
    ),
  },
  {
    name: bi("Neelankarai", "நீலாங்கரை"),
    note: bi("A seaside neighbourhood, named after its Shiva temple.", "கடலோரப் பகுதி. இங்குள்ள சிவன் கோயிலால் பெயர் பெற்றது."),
  },
  {
    name: bi("Injambakkam", "ஈஞ்சம்பாக்கம்"),
    note: bi("A residential stretch of the East Coast Road.", "கிழக்கு கடற்கரைச் சாலையின் குடியிருப்புப் பகுதி."),
  },
  {
    name: bi("Uthandi", "உத்தண்டி"),
    note: bi("The city road ends here and the toll road begins.", "நகரச் சாலை முடிந்து, சுங்கச் சாலை தொடங்கும் இடம்."),
  },
  {
    name: bi("Muttukadu", "முட்டுக்காடு"),
    note: bi("Backwaters, boating and the DakshinaChitra museum.", "உப்பங்கழி, படகு சவாரி, தட்சிணசித்ரா அருங்காட்சியகம்."),
  },
  {
    name: bi("Kovalam", "கோவளம்"),
    note: bi("A fishing village with a beach known for surfing.", "அலைச்சறுக்கிற்குப் பெயர் பெற்ற கடற்கரை கொண்ட மீனவ கிராமம்."),
  },
  {
    name: bi("Mahabalipuram", "மகாபலிபுரம்"),
    note: bi("Stone temples by the sea, and a UNESCO World Heritage Site.", "கடலோரக் கற்கோயில்கள். யுனெஸ்கோ உலகப் பாரம்பரியச் சின்னம்."),
  },
];

export const papers = [
  {
    name: bi("Patta", "பட்டா"),
    note: bi(
      "The revenue record that names the landholder. It supports a title but does not prove ownership by itself.",
      "நிலம் யார் பெயரில் உள்ளது என்று காட்டும் வருவாய்த்துறைப் பதிவு. இது மட்டுமே உரிமைக்குச் சான்று ஆகாது.",
    ),
  },
  {
    name: bi("Chitta", "சிட்டா"),
    note: bi("Shows whether the land is classed as wet or dry.", "நிலம் நன்செய்யா, புன்செய்யா என்று காட்டும்."),
  },
  {
    name: bi("Encumbrance certificate", "வில்லங்கச் சான்றிதழ்"),
    note: bi(
      "Lists the registered transactions on the land. Ask for 30 years, and a fresh copy just before you register.",
      "நிலத்தின் மீது பதிவான பரிவர்த்தனைகளின் பட்டியல். 30 ஆண்டுகளுக்குக் கேளுங்கள். பதிவுக்கு முன் புதிய நகல் வாங்குங்கள்.",
    ),
  },
  {
    name: bi("Parent documents", "மூலப் பத்திரங்கள்"),
    note: bi("The earlier deeds, showing how the land passed from owner to owner.", "நிலம் ஒருவரிடமிருந்து மற்றவருக்கு எப்படி வந்தது என்று காட்டும் பழைய பத்திரங்கள்."),
  },
  {
    name: bi("FMB sketch", "புல வரைபடம் (FMB)"),
    note: bi("The survey drawing of the boundaries. Match it with a measurement on the ground.", "எல்லைகளைக் காட்டும் நில அளவை வரைபடம். இடத்தில் அளந்து ஒப்பிட்டுப் பாருங்கள்."),
  },
  {
    name: bi("Layout approval", "மனைப்பிரிவு அனுமதி"),
    note: bi(
      "From CMDA inside the Chennai Metropolitan Area, or DTCP outside it.",
      "சென்னைப் பெருநகரப் பகுதிக்குள் CMDA, அதற்கு வெளியே DTCP வழங்கும் அனுமதி.",
    ),
  },
];

export const faqs = [
  {
    question: bi("Can NRIs buy land here?", "வெளிநாடுவாழ் இந்தியர்கள் (NRI) இங்கு நிலம் வாங்கலாமா?"),
    answer: bi(
      "NRIs and OCI cardholders can buy homes, flats and residential or commercial plots. They cannot buy agricultural land, a plantation or a farmhouse, though they can inherit one. Payment has to go through a bank, such as an NRE or NRO account.",
      "NRI மற்றும் OCI அட்டை வைத்திருப்போர் வீடு, ஃபிளாட், குடியிருப்பு அல்லது வணிக மனைகளை வாங்கலாம். விவசாய நிலம், தோட்டம், பண்ணை வீடு வாங்க முடியாது. ஆனால் அவற்றை வாரிசாகப் பெறலாம். பணம் NRE அல்லது NRO போன்ற வங்கிக் கணக்கு வழியாகவே செலுத்த வேண்டும்.",
    ),
  },
  {
    question: bi("Do I have to travel to Chennai to buy?", "வாங்குவதற்கு நான் சென்னைக்கு வர வேண்டுமா?"),
    answer: bi(
      "Many buyers abroad give a power of attorney to someone they trust, attested in the country where they live. Ask your own lawyer to write it, and limit it to the one property.",
      "வெளிநாட்டில் இருக்கும் பலர் நம்பிக்கையான ஒருவருக்கு அதிகாரப் பத்திரம் (Power of Attorney) கொடுக்கிறார்கள். அது அவர்கள் வாழும் நாட்டில் சான்றளிக்கப்பட வேண்டும். உங்கள் வழக்கறிஞரைக் கொண்டு, அந்த ஒரு சொத்துக்கு மட்டும் எழுதச் சொல்லுங்கள்.",
    ),
  },
  {
    question: bi("Can I build close to the sea?", "கடலுக்கு அருகில் கட்டலாமா?"),
    answer: bi(
      "Not always. Coastal Regulation Zone rules apply to land up to 500 metres from the high tide line, and parts of it cannot be built on. Check the zone of the exact plot before you pay an advance.",
      "எப்போதும் முடியாது. உயர் அலைக்கோட்டிலிருந்து 500 மீட்டர் வரை கடலோர ஒழுங்குமுறை மண்டல (CRZ) விதிகள் பொருந்தும். சில பகுதிகளில் கட்டவே முடியாது. முன்பணம் கொடுக்கும் முன் அந்த மனையின் மண்டலத்தைச் சரிபாருங்கள்.",
    ),
  },
  {
    question: bi("Does the plot need a RERA number?", "மனைக்கு RERA எண் தேவையா?"),
    answer: bi(
      "Larger layouts and building projects must be registered with TNRERA, and their adverts must show the number. Ask which rule applies to the plot you are looking at, and look the number up yourself.",
      "பெரிய மனைப்பிரிவுகளும் கட்டுமானத் திட்டங்களும் TNRERA-இல் பதிவு செய்யப்பட வேண்டும். விளம்பரத்தில் அந்த எண் இருக்க வேண்டும். நீங்கள் பார்க்கும் மனைக்கு எந்த விதி பொருந்தும் என்று கேளுங்கள். எண்ணை நீங்களே சரிபாருங்கள்.",
    ),
  },
];
