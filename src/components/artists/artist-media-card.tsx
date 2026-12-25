import Image from "next/image";
import type { ReactNode } from "react";
import type { ArtistPortraitTone } from "@/data/artists";

type ArtistMediaCardProps = {
  alt: string;
  children: ReactNode;
  className?: string;
  imageClassName?: string;
  height?: number;
  priority?: boolean;
  sizes?: string;
  src?: string;
  tone?: ArtistPortraitTone;
  width?: number;
};

export default function ArtistMediaCard({
  alt,
  children,
  className = "",
  height = 1000,
  imageClassName = "",
  priority = false,
  sizes = "(max-width: 720px) 90vw, (max-width: 1023px) 42vw, 40vw",
  src,
  tone = "blue",
  width = 1000,
}: ArtistMediaCardProps) {
  return (
    <div className={`artist-media-card ${className}`}>
      {src ? (
        <Image
          alt={alt}
          className={`artist-media-card__image ${imageClassName}`}
          height={height}
          priority={priority}
          sizes={sizes}
          src={src}
          width={width}
        />
      ) : (
        <div
          aria-label={alt}
          className={`artist-media-card__image artist-media-card__placeholder artist-media-card__placeholder--${tone}`}
          role="img"
        />
      )}
      <div className="artist-media-card__content">{children}</div>
    </div>
  );
}
