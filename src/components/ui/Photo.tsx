import Image from "next/image";
import T from "@/components/language/T";

export interface PhotoData {
  src: string;
  alt: string;
  /** Stock photo standing in for a real one. Shows a "Representative image" caption. */
  stock?: boolean;
}

interface PhotoProps {
  photo: PhotoData;
  sizes: string;
  className?: string;
  imageClassName?: string;
  /** For the one large photo at the top of a page. */
  preload?: boolean;
  caption?: boolean;
}

export default function Photo({
  photo,
  sizes,
  className = "",
  imageClassName = "",
  preload = false,
  caption = true,
}: PhotoProps) {
  return (
    <span className={`relative block overflow-hidden bg-line ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        preload={preload}
        className={`object-cover ${imageClassName}`}
      />
      {photo.stock && caption && (
        <span className="absolute right-0 bottom-0 z-1 bg-deep/75 px-2.5 py-1 text-xs leading-normal text-ivory">
          <T en="Representative image" ta="மாதிரிப் படம்" />
        </span>
      )}
    </span>
  );
}
