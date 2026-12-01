import "server-only";
// Se importa de @sanity/client y no de "next-sanity": la raíz de next-sanity
// re-exporta componentes de cliente (Live, VisualEditing) que Next terminaba
// metiendo en el JavaScript del navegador de cada página (~55 KB gzip).
import { createClient, type QueryParams } from "@sanity/client";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!;
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
export const apiVersion = "2025-07-30";

// Lecturas. useCdn: false porque la caché la lleva Next (Data Cache + tags) y
// se invalida con el webhook de /api/revalidate.
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  token: process.env.SANITY_API_READ_TOKEN,
});

// Escrituras (contadores, crons). Requiere token con rol Editor.
export const writeClient = client.withConfig({
  token: process.env.SANITY_API_WRITE_TOKEN,
});

// fetch con tags de caché. Convención: "global-data" siempre, más
// "all-<tipo>" en listados y "<tipo>-<slug>" en detalle.
export function sanityFetch<T>(
  query: string,
  params: QueryParams = {},
  tags: string[] = [],
) {
  return client.fetch<T>(query, params, {
    // force-cache: la página sigue siendo estática y solo se regenera cuando
    // el webhook invalida el tag (Next 15+ ya no cachea fetch por defecto).
    cache: "force-cache",
    next: { tags: ["global-data", ...tags] },
  });
}

export { urlFor } from "./sanityImage";
