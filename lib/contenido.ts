import { cache } from "react";
import { sanityFetch } from "@/lib/sanity";
import { SECCION_INSTAGRAM_QUERY, SITE_SETTINGS_QUERY } from "@/lib/queries";
import {
  INSTAGRAM_URL,
  RAPPI_URL,
  WHATSAPP_URL,
} from "@/lib/sitio";

/** Datos generales editables. Si un campo queda vacío se usa el de lib/sitio.ts. */
export type AjustesSitio = {
  whatsappUrl: string;
  instagramUrl: string;
  rappiUrl: string;
  telefono: string;
  email: string;
};

const AJUSTES_POR_DEFECTO: AjustesSitio = {
  whatsappUrl: WHATSAPP_URL,
  instagramUrl: INSTAGRAM_URL,
  rappiUrl: RAPPI_URL,
  telefono: "+57 317 136 1324",
  email: "contacto@srbrocheta.com",
};

export const getAjustesSitio = cache(async (): Promise<AjustesSitio> => {
  const datos = await sanityFetch<Partial<AjustesSitio> | null>(
    SITE_SETTINGS_QUERY,
    {},
    ["siteSettings"],
  );
  return {
    whatsappUrl: datos?.whatsappUrl || AJUSTES_POR_DEFECTO.whatsappUrl,
    instagramUrl: datos?.instagramUrl || AJUSTES_POR_DEFECTO.instagramUrl,
    rappiUrl: datos?.rappiUrl || AJUSTES_POR_DEFECTO.rappiUrl,
    telefono: datos?.telefono || AJUSTES_POR_DEFECTO.telefono,
    email: datos?.email || AJUSTES_POR_DEFECTO.email,
  };
});

export type PostInstagram = {
  _key: string;
  titulo: string;
  enlace: string;
  portada: { asset: { _ref: string }; lqip?: string } & Record<string, unknown>;
};

export type SeccionInstagram = {
  etiqueta?: string;
  titulo?: string;
  descripcion?: string;
  textoBoton?: string;
  posts: PostInstagram[];
};

export const getSeccionInstagram = cache(async (): Promise<SeccionInstagram> => {
  const datos = await sanityFetch<SeccionInstagram | null>(
    SECCION_INSTAGRAM_QUERY,
    {},
    ["seccionInstagram"],
  );
  return {
    etiqueta: datos?.etiqueta || "@sr.brocheta",
    titulo: datos?.titulo || "Síguenos en Instagram",
    descripcion:
      datos?.descripcion || "Toca cualquier video para verlo en nuestro perfil.",
    textoBoton: datos?.textoBoton || "Síguenos en Instagram",
    posts: datos?.posts ?? [],
  };
});
