import { cache } from "react";
import { sanityFetch } from "@/lib/sanity";
import {
  MENU_QUERY,
  PAGINA_INICIO_QUERY,
  SECCION_INSTAGRAM_QUERY,
  SEDES_QUERY,
  SITE_SETTINGS_QUERY,
} from "@/lib/queries";
import { urlFor } from "@/lib/sanityImage";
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

/* ───────────── Página de inicio ───────────── */

type ImagenSanity = { asset: { _ref: string }; lqip?: string } & Record<string, unknown>;

/** Dirección de la imagen en el CDN de Sanity (para componentes de cliente). */
export const urlImagen = (imagen: ImagenSanity) => urlFor(imagen).url();

export type PaginaInicio = {
  heroEtiqueta: string;
  heroLinea1: string;
  heroLinea2: string;
  heroSubtitulo: string;
  favoritosEtiqueta: string;
  favoritosTitulo: string;
  favoritosTexto: string;
  favoritosPlatos: { _key: string; nombre: string; alt: string; foto: ImagenSanity }[];
  historiaEtiqueta: string;
  historiaTitulo: string;
  historiaTexto: string;
  historiaFotoGrande?: ImagenSanity;
  historiaFotoGrandeAlt: string;
  historiaFotoMesa?: ImagenSanity;
  historiaFotoMesaAlt: string;
  quesoFrase: string;
  quesoEtiqueta: string;
  salsaFrase: string;
  salsaEtiqueta: string;
  armaEtiqueta: string;
  armaTitulo1: string;
  armaTitulo2: string;
  armaPasos: { _key: string; titulo: string; texto: string }[];
  galeriaFotos: { _key: string; alt: string; pie: string; foto: ImagenSanity }[];
  espaciosEtiqueta: string;
  espaciosTitulo: string;
  espaciosTexto: string;
  espaciosFraseVideo: string;
  espaciosLlamado: string;
  espaciosDestacados: { _key: string; icono: string; titulo: string; texto: string }[];
  espaciosFotos: { _key: string; alt: string; titulo: string; foto: ImagenSanity }[];
  domiciliosEtiqueta: string;
  domiciliosTitulo: string;
  domiciliosDescripcion: string;
  pieLema: string;
};

/** Textos y fotos de la home. Sin el documento no hay con qué armar la página: falla claro. */
export const getPaginaInicio = cache(async (): Promise<PaginaInicio> => {
  const d = await sanityFetch<Partial<PaginaInicio> | null>(
    PAGINA_INICIO_QUERY,
    {},
    ["paginaInicio"],
  );
  if (!d) {
    throw new Error(
      'Falta el documento "paginaInicio" en Sanity. Corre: node --env-file=.env.local scripts/importar-sanity.mjs',
    );
  }
  return {
    heroEtiqueta: d.heroEtiqueta ?? "",
    heroLinea1: d.heroLinea1 ?? "",
    heroLinea2: d.heroLinea2 ?? "",
    heroSubtitulo: d.heroSubtitulo ?? "",
    favoritosEtiqueta: d.favoritosEtiqueta ?? "",
    favoritosTitulo: d.favoritosTitulo ?? "",
    favoritosTexto: d.favoritosTexto ?? "",
    favoritosPlatos: d.favoritosPlatos ?? [],
    historiaEtiqueta: d.historiaEtiqueta ?? "",
    historiaTitulo: d.historiaTitulo ?? "",
    historiaTexto: d.historiaTexto ?? "",
    historiaFotoGrande: d.historiaFotoGrande,
    historiaFotoGrandeAlt: d.historiaFotoGrandeAlt ?? "",
    historiaFotoMesa: d.historiaFotoMesa,
    historiaFotoMesaAlt: d.historiaFotoMesaAlt ?? "",
    quesoFrase: d.quesoFrase ?? "",
    quesoEtiqueta: d.quesoEtiqueta ?? "",
    salsaFrase: d.salsaFrase ?? "",
    salsaEtiqueta: d.salsaEtiqueta ?? "",
    armaEtiqueta: d.armaEtiqueta ?? "",
    armaTitulo1: d.armaTitulo1 ?? "",
    armaTitulo2: d.armaTitulo2 ?? "",
    armaPasos: d.armaPasos ?? [],
    galeriaFotos: d.galeriaFotos ?? [],
    espaciosEtiqueta: d.espaciosEtiqueta ?? "",
    espaciosTitulo: d.espaciosTitulo ?? "",
    espaciosTexto: d.espaciosTexto ?? "",
    espaciosFraseVideo: d.espaciosFraseVideo ?? "",
    espaciosLlamado: d.espaciosLlamado ?? "",
    espaciosDestacados: d.espaciosDestacados ?? [],
    espaciosFotos: d.espaciosFotos ?? [],
    domiciliosEtiqueta: d.domiciliosEtiqueta ?? "",
    domiciliosTitulo: d.domiciliosTitulo ?? "",
    domiciliosDescripcion: d.domiciliosDescripcion ?? "",
    pieLema: d.pieLema ?? "",
  };
});

/* ───────────── Sedes ───────────── */

export type Sede = {
  _key: string;
  nombre: string;
  lugar?: string;
  calle: string;
  direccion: string;
  horario: string;
  horaAbre?: string;
  horaCierra?: string;
  lat: number;
  lng: number;
  mapsUrl: string;
  pedido: "whatsapp" | "rappi";
  alt: string;
  foto: ImagenSanity;
};

export type SeccionSedes = {
  etiqueta: string;
  titulo: string;
  cierreNegrita: string;
  cierreTexto: string;
  sedes: Sede[];
};

export const getSedes = cache(async (): Promise<SeccionSedes> => {
  const d = await sanityFetch<Partial<SeccionSedes> | null>(SEDES_QUERY, {}, ["sedes"]);
  return {
    etiqueta: d?.etiqueta ?? "",
    titulo: d?.titulo ?? "",
    cierreNegrita: d?.cierreNegrita ?? "",
    cierreTexto: d?.cierreTexto ?? "",
    sedes: d?.sedes ?? [],
  };
});

/* ───────────── Menú ───────────── */

export type PlatoMenu = {
  _key: string;
  nombre: string;
  precio: number;
  descripcion?: string;
  agotado: boolean;
};

export type CategoriaMenu = {
  _key: string;
  nombre: string;
  slug: string;
  alt: string;
  fotoSecundariaAlt?: string;
  foto: ImagenSanity;
  fotoSecundaria?: ImagenSanity;
  platos: PlatoMenu[];
};

export const getMenu = cache(async (): Promise<CategoriaMenu[]> => {
  const d = await sanityFetch<{ categorias?: CategoriaMenu[] } | null>(MENU_QUERY, {}, ["menu"]);
  return (d?.categorias ?? [])
    .map((c) => ({
      ...c,
      fotoSecundaria: c.fotoSecundaria?.asset ? c.fotoSecundaria : undefined,
      platos: c.platos ?? [],
    }))
    .filter((c) => c.platos.length > 0);
});
