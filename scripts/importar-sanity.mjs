// Carga inicial del contenido en Sanity (Fase 2: datos generales + Instagram).
//
//   node --env-file=.env.local scripts/importar-sanity.mjs            → crea lo que falte
//   node --env-file=.env.local scripts/importar-sanity.mjs --forzar   → SOBRESCRIBE lo que
//                                                                        ya editó el cliente
//
// Es idempotente: usa _id fijos y las imágenes se deduplican por contenido en Sanity.
// Requiere SANITY_API_WRITE_TOKEN (rol Editor). No se usa nunca en el navegador.
import { createClient } from "@sanity/client";
import { createReadStream } from "node:fs";
import { basename } from "node:path";

const forzar = process.argv.includes("--forzar");
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2025-07-30",
  useCdn: false,
  token: process.env.SANITY_API_WRITE_TOKEN,
});

const REELS = [
  { n: 1, titulo: "Master Pro", enlace: "https://www.instagram.com/reel/DRTAPe4kTQS/" },
  { n: 2, titulo: "Hey, ¿dónde estás?", enlace: "https://www.instagram.com/reel/DcmoYZbxdjo/" },
  { n: 3, titulo: "Arepa tipo picada", enlace: "https://www.instagram.com/reel/DNHKq7kIXNM/" },
  { n: 4, titulo: "Equipo Señor Brocheta: nunca abandones ese sueño que en tu alma está", enlace: "https://www.instagram.com/reel/DYVmrX8Ref-/" },
  { n: 5, titulo: "Experiencia gastronómica", enlace: "https://www.instagram.com/reel/DL8fopvRtjk/" },
  { n: 6, titulo: "Compartir y disfrutar en Señor Brocheta", enlace: "https://www.instagram.com/reel/DXM4kZAkYps/" },
];

async function existe(id) {
  return Boolean(await client.fetch(`defined(*[_id == $id][0])`, { id }));
}

async function crear(doc) {
  if (!forzar && (await existe(doc._id))) {
    console.log(`= ${doc._id}: ya existe, no se toca (usa --forzar para sobrescribir)`);
    return;
  }
  await client.createOrReplace(doc);
  console.log(`✓ ${doc._id}`);
}

await crear({
  _id: "siteSettings",
  _type: "siteSettings",
  whatsappUrl: "https://wa.me/573171361324",
  instagramUrl: "https://www.instagram.com/sr.brocheta/",
  rappiUrl: "https://www.rappi.com.co/valledupar/restaurantes/delivery/21039-senor-brocheta",
  telefono: "+57 317 136 1324",
  email: "contacto@srbrocheta.com",
});

if (forzar || !(await existe("seccionInstagram"))) {
  const posts = [];
  for (const r of REELS) {
    const ruta = `scripts/semilla/instagram/reel-${r.n}.jpg`;
    const asset = await client.assets.upload("image", createReadStream(ruta), {
      filename: basename(ruta),
    });
    console.log(`  imagen ${basename(ruta)} → ${asset._id}`);
    posts.push({
      _type: "post",
      _key: `reel${r.n}`,
      titulo: r.titulo,
      enlace: r.enlace,
      portada: { _type: "image", asset: { _type: "reference", _ref: asset._id } },
    });
  }
  await crear({
    _id: "seccionInstagram",
    _type: "seccionInstagram",
    etiqueta: "@sr.brocheta",
    titulo: "Síguenos en Instagram",
    descripcion: "Toca cualquier video para verlo en nuestro perfil.",
    textoBoton: "Síguenos en Instagram",
    posts,
  });
} else {
  console.log("= seccionInstagram: ya existe, no se toca (usa --forzar para sobrescribir)");
}
