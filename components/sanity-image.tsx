"use client";

import Image, { ImageProps } from "next/image";
import { sanityLoader } from "@/components/imagen-cdn";
import { urlFor } from "@/lib/sanityImage";

type SanitySource = Parameters<typeof urlFor>[0];

type SanityImageProps = Omit<ImageProps, "src" | "loader"> & {
  image: SanitySource;
};

export default function SanityImage({ image, alt, style, ...props }: SanityImageProps) {
  if (!image) return null;
  // Con object-cover, el punto de enfoque que marcó el editor decide qué no se corta.
  const hotspot = (image as { hotspot?: { x: number; y: number } }).hotspot;
  const posicion = hotspot
    ? { objectPosition: `${hotspot.x * 100}% ${hotspot.y * 100}%` }
    : undefined;
  return (
    <Image
      src={urlFor(image).url()}
      loader={sanityLoader}
      alt={alt}
      style={{ ...posicion, ...style }}
      {...props}
    />
  );
}
