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
import { readFileSync } from "node:fs";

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

// ───────────────────────── Fase 3: página de inicio y sedes ─────────────────────────
const subidas = new Map();
async function img(ruta) {
  const completa = `scripts/semilla/inicio/${ruta}`;
  if (!subidas.has(completa)) {
    const asset = await client.assets.upload("image", createReadStream(completa), {
      filename: basename(completa),
    });
    console.log(`  imagen ${ruta} → ${asset._id}`);
    subidas.set(completa, asset._id);
  }
  return { _type: "image", asset: { _type: "reference", _ref: subidas.get(completa) } };
}
async function hacer(id, construir) {
  if (!forzar && (await existe(id))) {
    return console.log(`= ${id}: ya existe, no se toca (usa --forzar para sobrescribir)`);
  }
  await client.createOrReplace(await construir());
  console.log(`✓ ${id}`);
}
// Sube las imágenes de una en una (mantiene el orden y no satura la API).
async function lista(items, fn) {
  const salida = [];
  for (const [i, item] of items.entries()) salida.push(await fn(item, i));
  return salida;
}

const PLATOS = [
  ["Salchipapa Master Pro", "salchipapa-master-pro", "Salchipapa Master Pro de Señor Brocheta en Valledupar"],
  ["Hamburguesa Valpa", "hamburguesa-valpa", "Hamburguesa Valpa con papas fritas de Señor Brocheta"],
  ["Arepa tipo picada", "arepa-tipo-picada", "Arepa tipo picada de Señor Brocheta"],
  ["Brocheta mixta", "brocheta-mixta", "Brocheta mixta con chorizo y carnes de Señor Brocheta"],
  ["Arepa Señor Brocheta", "arepa-senor-brocheta", "Arepa rellena Señor Brocheta"],
];
const PASOS = [
  ["Papas y salchicha", "Recién salidas del aceite, crocantes por fuera."],
  ["Las salsas", "La base que lo une todo."],
  ["Repollo fresco", "Para el contraste que no puede faltar."],
  ["Queso", "Sin miedo, que cubra todo."],
  ["Maíz", "El toque dulce."],
  ["Tocineta", "Picada y dorada."],
  ["Salsa final", "El hilo que corona el plato."],
  ["Lista", "Ahora sí: a compartir."],
];
const GALERIA = [
  ["nuevas/hamburguesa-doble", "Hamburguesa doble con tocineta y queso de Señor Brocheta", "Doble carne, doble antojo"],
  ["nuevas/salchipapa-cerca", "Salchipapa con queso, maíz y salsas vista de cerca", "Cada capa cuenta"],
  ["nuevas/perro-tocineta", "Perro caliente con tocineta y queso gratinado", "Tocineta encima, siempre"],
  ["nuevas/tres-hamburguesas", "Tres hamburguesas de Señor Brocheta servidas en tablas", "Una para cada quien"],
  ["nuevas/hamburguesa-coca", "Hamburguesa con papas fritas y gaseosa", "El combo de siempre"],
  ["nuevas/perro-papas", "Perro caliente con papas en la mesa", "Para compartir (o no)"],
  ["galeria/amigas", "Amigas disfrutando hamburguesas en Señor Brocheta", "Los planes se hacen aquí"],
  ["nuevas/hamburguesa-queso", "Hamburguesa con queso fundido recién servida", "Recién salida de la plancha"],
];
const DESTACADOS = [
  ["fiesta", "Celebraciones y eventos", "Espacios para cumpleaños, reuniones familiares, celebraciones y eventos de diferentes tamaños."],
  ["regalo", "Reservas personalizadas", "Reserva con decoración o sin decoración, según la ocasión y tus preferencias."],
  ["nieve", "Comodidad para todos", "Zonas climatizadas y espacios con ventilación para disfrutar de una experiencia agradable."],
  ["escudo", "Un entorno tranquilo", "Vigilancia privada y ambientes pensados para disfrutar con tranquilidad."],
  ["bebe", "Pensado para la familia", "Disponibilidad de sillas para bebés y espacios para compartir entre generaciones."],
];
const ZONAS = [
  ["espacios/zona-1-y-2", "Zonas 1 y 2 de la sede Dangond de Señor Brocheta", "Zonas 1 y 2"],
  ["espacios/zona-3", "Zona 3 de la sede Dangond de Señor Brocheta", "Zona 3"],
  ["espacios/zona-4", "Zona 4 climatizada de Señor Brocheta", "Zona 4 · Climatizada"],
  ["hero-zona-5", "Zona 5 climatizada con mural de Señor Brocheta", "Zona 5 · Climatizada"],
];

await hacer("paginaInicio", async () => ({
  _id: "paginaInicio",
  _type: "paginaInicio",
  heroEtiqueta: "Salchipapas y hamburguesas · Valledupar",
  heroLinea1: "el mejor sabor",
  heroLinea2: "se comparte",
  heroSubtitulo: "Ven con tu familia y amigos, nosotros ponemos el sabor.",

  favoritosEtiqueta: "Para antojarte",
  favoritosTitulo: "Los favoritos de la casa.",
  favoritosTexto: "Los que siempre provocan. Los que se recomiendan. Los que tienes que probar.",
  favoritosPlatos: await lista(PLATOS, async ([nombre, archivo, alt], i) => ({
    _type: "plato", _key: `plato${i + 1}`, nombre, alt, foto: await img(`platos/${archivo}.jpg`),
  })),

  historiaEtiqueta: "Desde Valledupar",
  historiaTitulo: "Nacimos de una receta de familia y un chuzo que no tardó en hacerse conocido en la ciudad.",
  historiaTexto: "Hoy somos tres sedes, un equipo que crece a diario y un mismo compromiso: comida urbana premium, servida rápido y sin perder el sabor de casa.",
  historiaFotoGrande: await img("nuevas/chica-logo.jpg"),
  historiaFotoGrandeAlt: "Clienta disfrutando un perro caliente frente al aviso dorado de Señor Brocheta",
  historiaFotoMesa: await img("nuevas/mesa-arriba.jpg"),
  historiaFotoMesaAlt: "Mesa llena de platos de Señor Brocheta vista desde arriba",

  quesoFrase: "el que prueba, vuelve",
  quesoEtiqueta: "Sin miedo al queso",
  salsaFrase: "no es solo comida, es un plan",
  salsaEtiqueta: "La salsa al final",

  armaEtiqueta: "De la cocina a tu mesa",
  armaTitulo1: "Así se arma",
  armaTitulo2: "una salchipapa",
  armaPasos: PASOS.map(([titulo, texto], i) => ({ _type: "paso", _key: `paso${i + 1}`, titulo, texto })),

  galeriaFotos: await lista(GALERIA, async ([archivo, alt, pie], i) => ({
    _type: "fotoGaleria", _key: `foto${i + 1}`, alt, pie, foto: await img(`${archivo}.jpg`),
  })),

  espaciosEtiqueta: "Sede Dangond",
  espaciosTitulo: "Un lugar para compartir y celebrar.",
  espaciosTexto: "En Señor Brocheta encuentras el espacio ideal para compartir con familia y amigos, celebrar cumpleaños, reuniones y ocasiones especiales. Nuestra sede Dangond cuenta con ambientes cómodos, zonas climatizadas y ventiladas, opciones de reserva con o sin decoración, sillas para bebés y vigilancia privada.",
  espaciosFraseVideo: "es un plan",
  espaciosDestacados: DESTACADOS.map(([icono, titulo, texto], i) => ({
    _type: "destacado", _key: `dest${i + 1}`, icono, titulo, texto,
  })),
  espaciosFotos: await lista(ZONAS, async ([archivo, alt, titulo], i) => ({
    _type: "fotoZona", _key: `zona${i + 1}`, alt, titulo, foto: await img(`${archivo}.jpg`),
  })),
  espaciosLlamado: "Tu próxima celebración comienza aquí. Reserva tu espacio.",

  domiciliosEtiqueta: "Domicilios",
  domiciliosTitulo: "Pide sin salir de casa",
  domiciliosDescripcion: "Los buenos momentos también llegan a tu puerta. Disfruta de tus favoritos sin salir de casa.",
  pieLema: "Comida Urbana Premium · Hamburguesas, Salchipapas y Combos",
}));

await hacer("sedes", async () => ({
  _id: "sedes",
  _type: "sedes",
  etiqueta: "Visítanos",
  titulo: "Tres sedes en Valledupar, y tus favoritos también a domicilio.",
  cierreNegrita: "Estamos cada vez más cerca de ti.",
  cierreTexto: "Visítanos en Mayales Plaza o Guatapurí y disfruta de tus favoritos de Señor Brocheta.",
  sedes: [
    {
      _type: "sede", _key: "dangond", nombre: "Sede Dangond",
      calle: "Calle 16 #19E-85", direccion: "Calle 16 #19E-85, Valledupar",
      horario: "5:00 p. m. a 11:00 p. m.", horaAbre: "17:00", horaCierra: "23:00",
      lat: 10.4662693, lng: -73.2624291,
      mapsUrl: "https://www.google.com/maps?cid=17035747657175834992", pedido: "whatsapp",
      foto: await img("sedes/dangond.jpg"),
      alt: "Fachada de la sede Dangond de Señor Brocheta en Valledupar",
    },
    {
      _type: "sede", _key: "mayales", nombre: "Sede Mayales Plaza",
      lugar: "Centro Comercial Mayales · Etapa 1 · Local 34",
      calle: "Centro Comercial Mayales, Etapa 1, Local 34",
      direccion: "Centro Comercial Mayales, Etapa 1, Local 34, Valledupar",
      horario: "12:00 m. a 8:30 p. m.",
      lat: 10.4567717, lng: -73.240782,
      mapsUrl: "https://www.google.com/maps?cid=11403637636966703771", pedido: "rappi",
      foto: await img("sedes/mayales.jpg"),
      alt: "Punto de Señor Brocheta en el Centro Comercial Mayales Plaza",
    },
    {
      _type: "sede", _key: "guatapuri", nombre: "Sede Guatapurí Plaza",
      lugar: "Centro Comercial Guatapurí · Local 2035",
      calle: "Centro Comercial Guatapurí, Local 2035",
      direccion: "Centro Comercial Guatapurí, Local 2035, Valledupar",
      horario: "12:00 m. a 8:30 p. m.",
      lat: 10.473115, lng: -73.279848,
      mapsUrl: "https://www.google.com/maps?cid=825247840065479572", pedido: "rappi",
      foto: await img("sedes/guatapuri.jpg"),
      alt: "Punto de Señor Brocheta en el Centro Comercial Guatapurí Plaza",
    },
  ],
}));

// ───────────────────────── Fase 4: menú ─────────────────────────
await hacer("menu", async () => {
  const categorias = JSON.parse(readFileSync("scripts/semilla/menu.json", "utf8"));
  const foto = async (src) => {
    const ruta = `scripts/semilla/menu-fotos/${basename(src)}`;
    const asset = await client.assets.upload("image", createReadStream(ruta), { filename: basename(ruta) });
    console.log(`  imagen ${basename(ruta)} → ${asset._id}`);
    return { _type: "image", asset: { _type: "reference", _ref: asset._id } };
  };
  return {
    _id: "menu",
    _type: "menu",
    categorias: await lista(categorias, async (c) => ({
      _type: "categoria",
      _key: c.slug,
      nombre: c.nombre,
      slug: { _type: "slug", current: c.slug },
      foto: await foto(c.foto.src),
      alt: c.foto.alt,
      ...(c.fotoSecundaria && {
        fotoSecundaria: await foto(c.fotoSecundaria.src),
        fotoSecundariaAlt: c.fotoSecundaria.alt,
      }),
      platos: c.platos.map((p, i) => ({
        _type: "plato",
        _key: `${c.slug}-${i + 1}`,
        nombre: p.nombre,
        precio: p.precio,
        ...(p.descripcion && { descripcion: p.descripcion }),
        agotado: false,
      })),
    })),
  };
});
