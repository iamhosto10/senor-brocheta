"use client";

import Image, { type ImageLoaderProps, type ImageProps } from "next/image";

// El CDN de Sanity redimensiona y convierte a WebP/AVIF por URL, así que
// next/image solo genera el srcset y no consume cuota de optimización de Vercel.
export function sanityLoader({ src, width, quality }: ImageLoaderProps) {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "max");
  return url.toString();
}

/** next/image para fotos que ya vienen como dirección del CDN de Sanity (string). */
export default function ImagenCdn(props: Omit<ImageProps, "loader">) {
  return <Image loader={sanityLoader} {...props} />;
}
