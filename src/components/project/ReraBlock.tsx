import Image from "next/image";
import T from "@/components/language/T";
import type { Rera } from "@/data/projects";

/** Number, QR code and TNRERA link. Keep it 16px or larger and near the top right. */
export default function ReraBlock({ rera }: { rera: Rera }) {
  return (
    <div className="flex items-center gap-4 bg-ivory p-4 text-base text-navy">
      <Image src={rera.qr} alt="QR code for this TNRERA registration" width={88} height={88} unoptimized />
      <div>
        <p>TNRERA</p>
        <p className="font-medium">{rera.number}</p>
        <a
          href={rera.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center underline decoration-gold underline-offset-4"
        >
          <T en="Check on the TNRERA website" ta="TNRERA தளத்தில் சரிபார்க்க" />
        </a>
      </div>
    </div>
  );
}
