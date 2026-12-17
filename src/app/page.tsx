import AlongTheRoad from "@/components/sections/AlongTheRoad";
import Appointment from "@/components/sections/Appointment";
import ClientWords from "@/components/sections/ClientWords";
import Hero from "@/components/sections/Hero";
import LandForSale from "@/components/sections/LandForSale";
import OpeningStatement from "@/components/sections/OpeningStatement";
import PapersToCheck from "@/components/sections/PapersToCheck";
import Proprietor from "@/components/sections/Proprietor";
import SelectedHomes from "@/components/sections/SelectedHomes";
import Steps from "@/components/sections/Steps";
import { buildingSteps } from "@/data/steps";
import { bi } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Land and property in Chennai",
  description:
    "Buy or sell land and property on the East Coast Road, Chennai, with A. Manickam of MJ Realty. 35+ years of experience. Homes built by MJ Builders.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <OpeningStatement />
      <Proprietor />
      <LandForSale />
      <AlongTheRoad />
      <PapersToCheck />
      <SelectedHomes />
      <Steps
        title={bi("How we build a home", "நாங்கள் ஒரு வீட்டைக் கட்டும் விதம்")}
        steps={buildingSteps}
        className="pt-0!"
      />
      <ClientWords />
      <Appointment />
    </>
  );
}
