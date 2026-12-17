import type { PhotoData } from "@/components/ui/Photo";
import { photos } from "@/data/photos";
import { bi, type Bi } from "@/lib/i18n";

export type ProjectStatus = "Completed" | "Ongoing" | "Upcoming";

export interface GalleryImage extends PhotoData {
  orientation: "landscape" | "portrait" | "square";
}

export interface Rera {
  number: string;
  qr: string;
  url: string;
}

export interface Project {
  slug: string;
  name: Bi;
  location: Bi;
  status: ProjectStatus;
  year: number;
  /** Built-up area in sq. ft. */
  area: number;
  floors: number;
  homes: number;
  intro: Bi;
  story: { challenge: Bi; answer: Bi };
  materials: Bi[];
  architect?: string;
  cover: PhotoData;
  gallery: GalleryImage[];
  floorPlans?: PhotoData[];
  /** Embeddable video URL. Loads only after a click. */
  film?: string;
  rera?: Rera;
  featured: boolean;
  /** Made-up entry used to show the layout. Tagged on the page, hidden from search engines. */
  sample?: boolean;
}

export const statusLabel: Record<ProjectStatus, Bi> = {
  Completed: bi("Completed", "முடிந்தது"),
  Ongoing: bi("Ongoing", "நடைபெறுகிறது"),
  Upcoming: bi("Upcoming", "விரைவில்"),
};

const stone = bi("Stone", "கல்");
const timber = bi("Timber", "மரம்");
const plaster = bi("Lime plaster", "சுண்ணாம்புப் பூச்சு");
const concrete = bi("Concrete", "கான்கிரீட்");
const chennai = bi("Chennai", "சென்னை");

export const projects: Project[] = [
  {
    slug: "long-roof-house",
    name: bi("Long roof house", "நீள்கூரை வீடு"),
    location: chennai,
    status: "Completed",
    year: 2024,
    area: 4200,
    floors: 2,
    homes: 1,
    intro: bi(
      "One long roof shades the whole house, so the rooms stay cool through the afternoon.",
      "ஒரே நீளமான கூரை முழு வீட்டுக்கும் நிழல் தருகிறது. அதனால் மதியத்திலும் அறைகள் குளிர்ச்சியாக இருக்கும்.",
    ),
    story: {
      challenge: bi("The plot faces west and takes the full evening sun.", "மனை மேற்கு நோக்கியது. மாலை வெயில் நேராக விழும்."),
      answer: bi(
        "A deep roof and timber screens on the upper floor keep the sun off the glass.",
        "அகலமான கூரையும், மேல்தளத்தில் மரத் திரைகளும் கண்ணாடியில் வெயில் படாமல் தடுக்கின்றன.",
      ),
    },
    materials: [stone, timber, plaster],
    cover: photos.longRoof,
    gallery: [
      { ...photos.living, orientation: "landscape" },
      { ...photos.stoneWalls, orientation: "portrait" },
      { ...photos.staircase, orientation: "portrait" },
    ],
    featured: true,
    sample: true,
  },
  {
    slug: "palm-house",
    name: bi("Palm house", "பனை வீடு"),
    location: chennai,
    status: "Completed",
    year: 2022,
    area: 3600,
    floors: 2,
    homes: 1,
    intro: bi(
      "The palms were here first. The house was planned around them.",
      "மரங்கள் முதலில் இருந்தன. அவற்றைச் சுற்றியே வீடு திட்டமிடப்பட்டது.",
    ),
    story: {
      challenge: bi("The family wanted to keep every tree on the land.", "நிலத்தில் உள்ள எல்லா மரங்களையும் காக்க வேண்டும் என்று குடும்பம் விரும்பியது."),
      answer: bi(
        "We moved the front door back and made the garden the way in.",
        "முன்கதவைப் பின்னால் நகர்த்தி, தோட்டத்தின் வழியே உள்ளே வரும்படி செய்தோம்.",
      ),
    },
    materials: [timber, plaster, concrete],
    cover: photos.builders,
    gallery: [
      { ...photos.kitchen, orientation: "landscape" },
      { ...photos.bedroom, orientation: "landscape" },
    ],
    featured: true,
    sample: true,
  },
  {
    slug: "garden-house",
    name: bi("Garden house", "தோட்ட வீடு"),
    location: chennai,
    status: "Completed",
    year: 2021,
    area: 2800,
    floors: 1,
    homes: 1,
    intro: bi(
      "One open room, a small pool and a garden that does most of the work.",
      "ஒரு திறந்த அறை, சிறிய நீச்சல் குளம், மீதியைப் பார்த்துக்கொள்ளும் ஒரு தோட்டம்.",
    ),
    story: {
      challenge: bi("The plot is narrow, with houses close on both sides.", "மனை குறுகலானது. இரு பக்கமும் வீடுகள் அருகில் உள்ளன."),
      answer: bi(
        "The rooms look inward to the garden, so the house feels open and stays private.",
        "அறைகள் உள்ளே தோட்டத்தை நோக்கி உள்ளன. வீடு திறந்ததாகவும், தனிமையாகவும் இருக்கும்.",
      ),
    },
    materials: [timber, stone, plaster],
    cover: photos.pool,
    gallery: [
      { ...photos.kitchenIsland, orientation: "landscape" },
      { ...photos.stonePillars, orientation: "landscape" },
    ],
    featured: true,
    sample: true,
  },
  {
    slug: "white-frame-house",
    name: bi("White frame house", "வெண்சட்ட வீடு"),
    location: chennai,
    status: "Ongoing",
    year: 2027,
    area: 5100,
    floors: 2,
    homes: 1,
    intro: bi(
      "A simple white frame, with timber screens that open to the sea breeze.",
      "எளிய வெண்மையான சட்டம். கடல் காற்றுக்குத் திறக்கும் மரத் திரைகள்.",
    ),
    story: {
      challenge: bi("Salt in the air wears out metal and paint quickly.", "காற்றில் உள்ள உப்பு, உலோகத்தையும் பெயின்டையும் விரைவில் சேதப்படுத்தும்."),
      answer: bi(
        "We are using few metal parts outside, and timber that can be oiled and repaired.",
        "வெளியே உலோகத்தைக் குறைத்து, எண்ணெய் பூசிச் சரிசெய்யக்கூடிய மரத்தைப் பயன்படுத்துகிறோம்.",
      ),
    },
    materials: [concrete, timber, plaster],
    cover: photos.whiteFrame,
    gallery: [
      { ...photos.drawings, orientation: "landscape" },
      { ...photos.site, orientation: "landscape" },
    ],
    featured: false,
    sample: true,
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

export const getNextProject = (slug: string) =>
  projects[(projects.findIndex((project) => project.slug === slug) + 1) % projects.length];
