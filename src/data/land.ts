import type { PhotoData } from "@/components/ui/Photo";
import { photos } from "@/data/photos";
import type { Rera } from "@/data/projects";
import { bi, type Bi } from "@/lib/i18n";

export type LandStatus = "Available" | "Under offer" | "Sold";

export interface LandParcel {
  slug: string;
  name: Bi;
  location: Bi;
  /** 1 cent = 435.6 sq. ft. */
  cents: number;
  status: LandStatus;
  note: Bi;
  photo: PhotoData;
  rera?: Rera;
  /** Made-up entry used to show the layout. Tagged on the page. */
  sample?: boolean;
}

export const landStatusLabel: Record<LandStatus, Bi> = {
  Available: bi("Available", "விற்பனைக்கு"),
  "Under offer": bi("Under offer", "பேச்சுவார்த்தையில்"),
  Sold: bi("Sold", "விற்கப்பட்டது"),
};

export const toSqFt = (cents: number) => Math.round(cents * 435.6);

const ecr = bi("ECR, Chennai", "ஈசிஆர், சென்னை");

/** The first three that are not sold also appear on the homepage. */
export const landParcels: LandParcel[] = [
  {
    slug: "palm-land",
    name: bi("Land with coconut palms", "தென்னை மரங்களுள்ள நிலம்"),
    location: ecr,
    cents: 40,
    status: "Available",
    note: bi("Old palms, open sky and a track to the road.", "பழைய தென்னை மரங்கள், திறந்த வெளி, சாலைக்கு வழி."),
    photo: photos.palmGrove,
    sample: true,
  },
  {
    slug: "corner-plot",
    name: bi("Corner plot", "மூலை மனை"),
    location: ecr,
    cents: 5.5,
    status: "Available",
    note: bi("A level plot with a road on two sides.", "இரண்டு பக்கம் சாலை உள்ள சமமான மனை."),
    photo: photos.plots,
    sample: true,
  },
  {
    slug: "roadside-land",
    name: bi("Roadside land", "சாலையோர நிலம்"),
    location: ecr,
    cents: 12,
    status: "Under offer",
    note: bi("A long side along the road, so it is easy to enter.", "நீளமான பக்கம் சாலையை ஒட்டியது. எளிதாக உள்ளே செல்லலாம்."),
    photo: photos.redRoad,
    sample: true,
  },
  {
    slug: "open-land",
    name: bi("Open level land", "திறந்த சமமான நிலம்"),
    location: ecr,
    cents: 25,
    status: "Sold",
    note: bi("Flat and clear, with trees along the edge.", "சமமான, காலியான நிலம். ஓரத்தில் மரங்கள்."),
    photo: photos.openLand,
    sample: true,
  },
];
