import imageUrlBuilder from "@sanity/image-url";

// Builder de URLs de imagen sin el cliente de Sanity ni token: se puede usar
// desde componentes de cliente sin arrastrar nada pesado al bundle.
const builder = imageUrlBuilder({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
});

type ImageSource = Parameters<typeof builder.image>[0];

export function urlFor(source: ImageSource | undefined) {
  return builder.image(source as ImageSource);
}
