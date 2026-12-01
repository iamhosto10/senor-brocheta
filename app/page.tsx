import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Baby,
  Gift,
  PartyPopper,
  ShieldCheck,
  Snowflake,
} from "lucide-react";
import { FavoritosCarousel } from "@/components/favoritos-carousel";
import {
  FloatingContact,
  InstagramIcon,
  WhatsAppIcon,
} from "@/components/floating-contact";
import { SiteHeader } from "@/components/site-header";
import { SmoothScroll } from "@/components/experiencia/smooth-scroll";
import { Preloader } from "@/components/experiencia/preloader";
import { Hero } from "@/components/experiencia/hero";
import { Interludio } from "@/components/experiencia/interludio";
import { AsiSeArma } from "@/components/experiencia/asi-se-arma";
import { GaleriaProfundidad } from "@/components/experiencia/galeria-profundidad";
import { CapituloIntro } from "@/components/experiencia/capitulo";
import { FichaNumero } from "@/components/experiencia/ficha-numero";
import { VideoFondo } from "@/components/experiencia/video-fondo";
import { FotosAmpliables } from "@/components/experiencia/fotos-ampliables";
import { SectionHeading } from "@/components/section-heading";
import { RappiLink } from "@/components/rappi-link";
import { RevealObserver } from "@/components/reveal-observer";
import { cn } from "cn";
import SanityImage from "@/components/sanity-image";
import { urlFor } from "@/lib/sanityImage";
import { textoTriumph } from "@/lib/triumph";
import {
  getAjustesSitio,
  getPaginaInicio,
  getSeccionInstagram,
  getSedes,
  type AjustesSitio,
  type Sede,
} from "@/lib/contenido";
import { SITE_URL } from "@/lib/sitio";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const ICONOS = {
  fiesta: PartyPopper,
  regalo: Gift,
  nieve: Snowflake,
  escudo: ShieldCheck,
  bebe: Baby,
} as const;

const DIAS_SEMANA = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function crearJsonLd(
  ajustes: AjustesSitio,
  sedes: Sede[],
  imagenSede: (sede: Sede) => string,
) {
  return {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${SITE_URL}/#restaurante`,
  name: "Señor Brocheta",
  description:
    "Las mejores salchipapas de Valledupar. Hamburguesas, arepas y brochetas con calidad, sabor y buenos precios.",
  url: SITE_URL,
  image: [`${SITE_URL}/images/og-image.jpg`, `${SITE_URL}/images/sitio/hero-zona-5.jpg`],
  logo: `${SITE_URL}/images/reservas/brand-logo.png`,
  telephone: ajustes.telefono,
  servesCuisine: ["Comida rápida", "Salchipapas", "Hamburguesas", "Brochetas"],
  acceptsReservations: `${SITE_URL}/reservas/nueva`,
  hasMenu: `${SITE_URL}/menu`,
  sameAs: [ajustes.instagramUrl],
  areaServed: { "@type": "City", name: "Valledupar" },
  department: sedes.map((sede) => ({
    "@type": "Restaurant",
    name: `Señor Brocheta - ${sede.nombre}`,
    url: SITE_URL,
    image: imagenSede(sede),
    hasMap: sede.mapsUrl,
    geo: {
      "@type": "GeoCoordinates",
      latitude: sede.lat,
      longitude: sede.lng,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: sede.calle,
      addressLocality: "Valledupar",
      addressRegion: "Cesar",
      addressCountry: "CO",
    },
    ...(sede.horaAbre && sede.horaCierra && {
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: DIAS_SEMANA,
        opens: sede.horaAbre,
        closes: sede.horaCierra,
      },
    }),
  })),
};
}

const heroButton =
  "inline-flex h-12 items-center justify-center rounded-full px-8 text-sm font-bold tracking-wide transition-colors";
const botonRojo = cn(heroButton, "bg-primary text-primary-foreground hover:bg-primary/85");
const botonBorde = cn(heroButton, "border-2 border-gold text-foreground hover:bg-gold/10");

export default async function Home() {
  const [ajustes, instagram, inicio, seccionSedes] = await Promise.all([
    getAjustesSitio(),
    getSeccionInstagram(),
    getPaginaInicio(),
    getSedes(),
  ]);
  const sedes = seccionSedes.sedes;
  const restauranteJsonLd = crearJsonLd(ajustes, sedes, (sede) =>
    urlFor(sede.foto).width(1200).auto("format").url(),
  );

  return (
    <div className="experiencia flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(restauranteJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Preloader />
      <SmoothScroll />
      <SiteHeader />
      <RevealObserver />
      <FloatingContact whatsappUrl={ajustes.whatsappUrl} instagramUrl={ajustes.instagramUrl} />

      <Hero
        whatsappUrl={ajustes.whatsappUrl}
        etiqueta={inicio.heroEtiqueta}
        linea1={inicio.heroLinea1}
        linea2={inicio.heroLinea2}
        subtitulo={inicio.heroSubtitulo}
      />

      {/* Capítulo 01: Favoritos */}
      <section id="favoritos" className="fondo-reticula scroll-mt-16">
        <div className="mx-auto w-full max-w-6xl px-5 py-24 sm:py-32">
          <CapituloIntro
            numero="01"
            etiqueta={inicio.favoritosEtiqueta}
            titulo={inicio.favoritosTitulo}
            texto={inicio.favoritosTexto}
          />
          <FavoritosCarousel
            platos={inicio.favoritosPlatos.map((p) => ({
              nombre: p.nombre,
              src: urlFor(p.foto).url(),
              alt: p.alt,
            }))}
          />
          <div data-reveal="up" className="mt-8 flex flex-col items-center gap-3 text-center">
            <span className="text-base font-bold text-foreground">
              Mira todo lo que tenemos
            </span>
            <Link
              href="/menu"
              className="inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/85"
            >
              Ver menú
            </Link>
          </div>
        </div>
      </section>

      <Interludio video="queso" frase={inicio.quesoFrase} etiqueta={inicio.quesoEtiqueta} efecto="queso" />

      {/* Capítulo 02: Historia */}
      <section id="historia" className="fondo-reticula scroll-mt-16">
        <div className="mx-auto w-full max-w-6xl px-5 py-24 sm:py-32">
          <CapituloIntro
            numero="02"
            etiqueta={inicio.historiaEtiqueta}
            titulo={inicio.historiaTitulo}
            texto={inicio.historiaTexto}
          />

          <div className="mt-14 grid gap-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-6">
            <div
              data-reveal="image"
              className="relative aspect-[4/5] overflow-hidden rounded-md ring-1 ring-gold/20"
            >
              <SanityImage
                image={inicio.historiaFotoGrande}
                alt={inicio.historiaFotoGrandeAlt}
                fill
                sizes="(min-width: 768px) 560px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-4">
              <div
                data-reveal="image"
                style={{ "--d": "150ms" } as React.CSSProperties}
                className="relative aspect-square overflow-hidden rounded-md ring-1 ring-gold/20"
              >
                <SanityImage
                  image={inicio.historiaFotoMesa}
                  alt={inicio.historiaFotoMesaAlt}
                  fill
                  sizes="(min-width: 768px) 480px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <FichaNumero valor={3} etiqueta="Sedes" detalle="Dangond, Mayales y Guatapurí" />
                <FichaNumero valor={5} etiqueta="Zonas" detalle="Para reservar en la sede Dangond" delay={0.15} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capítulo 03: Así se arma */}
      <AsiSeArma
        etiqueta={inicio.armaEtiqueta}
        titulo1={inicio.armaTitulo1}
        titulo2={inicio.armaTitulo2}
        pasos={inicio.armaPasos}
      />

      <Interludio video="salsa" frase={inicio.salsaFrase} etiqueta={inicio.salsaEtiqueta} />

      {/* Capítulo 04: Galería */}
      <GaleriaProfundidad
        fotos={inicio.galeriaFotos.map((f) => ({
          src: urlFor(f.foto).url(),
          alt: f.alt,
          pie: f.pie,
        }))}
      />

      {/* Espacios */}
      <section id="espacios" className="fondo-reticula scroll-mt-16">
        <div className="mx-auto w-full max-w-6xl px-5 py-20">
          <CapituloIntro
            numero="05"
            etiqueta={inicio.espaciosEtiqueta}
            titulo={inicio.espaciosTitulo}
            texto={inicio.espaciosTexto}
          />

          {/* Es un plan: video de gente disfrutando */}
          <div
            data-reveal="image"
            className="relative mt-12 aspect-[4/5] overflow-hidden rounded-md ring-1 ring-gold/20 sm:aspect-[21/9]"
          >
            <VideoFondo nombre="gente" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" aria-hidden />
            <p className="absolute bottom-6 left-6 font-display text-5xl leading-none text-white sm:bottom-8 sm:left-8 sm:text-7xl">
              {textoTriumph(inicio.espaciosFraseVideo)}
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {inicio.espaciosDestacados.map(({ _key, icono, titulo, texto }, i) => {
              const Icon = ICONOS[icono as keyof typeof ICONOS] ?? PartyPopper;
              return (
              <div
                key={_key}
                data-reveal="up"
                style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
                className="flex flex-col items-center rounded-md border border-gold/20 p-5 text-center"
              >
                <Icon className="size-7 text-gold" aria-hidden />
                <h3 className="mt-3 text-sm font-bold text-foreground">
                  {titulo}
                </h3>
                <p className="mt-2 text-sm text-foreground/70">{texto}</p>
              </div>
              );
            })}
          </div>

          <FotosAmpliables
            fotos={inicio.espaciosFotos.map((f) => ({
              src: urlFor(f.foto).url(),
              alt: f.alt,
              titulo: f.titulo,
            }))}
          />

          <div data-reveal="up" className="mt-10 flex flex-col items-center gap-4 text-center">
            <p className="text-lg font-bold text-foreground">
              {inicio.espaciosLlamado}
            </p>
            <Link href="/reservas/nueva" className={botonRojo}>
              Reservar mesa
            </Link>
          </div>
        </div>
      </section>

      {/* Sedes */}
      <section id="sedes" className="fondo-reticula scroll-mt-16">
        <div className="mx-auto w-full max-w-6xl px-5 py-20">
          <CapituloIntro
            numero="06"
            etiqueta={seccionSedes.etiqueta}
            titulo={seccionSedes.titulo}
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {sedes.map((sede, i) => (
              <article
                key={sede._key}
                data-reveal="up"
                style={{ "--d": `${i * 140}ms` } as React.CSSProperties}
                className="flex h-full flex-col overflow-hidden rounded-md border border-gold/20"
              >
                <div className="relative aspect-[4/5] w-full">
                  <SanityImage
                    image={sede.foto}
                    alt={sede.alt}
                    placeholder={sede.foto.lqip ? "blur" : "empty"}
                    blurDataURL={sede.foto.lqip}
                    fill
                    sizes="(min-width: 768px) 380px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-foreground">
                    {sede.nombre}
                  </h3>
                  <span className="mt-2 h-[2px] w-8 bg-gold" aria-hidden />
                  {sede.lugar && (
                    <p className="mt-3 text-sm font-semibold text-gold">
                      {sede.lugar}
                    </p>
                  )}
                  <p className="mt-2 text-sm text-foreground/75">
                    {sede.direccion}
                  </p>
                  <p className="mt-2 text-sm text-foreground/75">
                    <span className="font-semibold text-foreground">Horario:</span>{" "}
                    {sede.horario}
                  </p>
                  <div className="mt-5 flex flex-1 flex-col justify-end gap-3">
                    {sede.pedido === "rappi" ? (
                      <RappiLink href={ajustes.rappiUrl} className={cn(botonRojo, "h-11 px-5")}>
                        Pedir por Rappi
                      </RappiLink>
                    ) : (
                      <Link
                        href={ajustes.whatsappUrl}
                        target="_blank"
                        className={cn(botonRojo, "h-11 px-5")}
                      >
                        Pedir por WhatsApp
                      </Link>
                    )}
                    <Link
                      href={sede.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(botonBorde, "h-11 px-5")}
                    >
                      Ver en Google Maps
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p data-reveal="up" className="mt-10 text-center text-lg text-foreground/85">
            <span className="font-bold text-foreground">
              {seccionSedes.cierreNegrita}
            </span>{" "}
            {seccionSedes.cierreTexto}
          </p>
        </div>
      </section>

      {/* Domicilios */}
      <section
        id="domicilios"
        className="scroll-mt-16 border-y border-gold/15 bg-secondary/40"
      >
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-5 py-16 text-center">
          <SectionHeading
            eyebrow={inicio.domiciliosEtiqueta}
            title={inicio.domiciliosTitulo}
            description={inicio.domiciliosDescripcion}
          />
          <div data-reveal="up" className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <RappiLink href={ajustes.rappiUrl} className={botonRojo}>
              Pedir por Rappi
            </RappiLink>
            <Link href={ajustes.whatsappUrl} target="_blank" className={botonBorde}>
              <WhatsAppIcon className="mr-2 size-4" />
              Pedir por WhatsApp
            </Link>
          </div>
        </div>
      </section>

      {/* Instagram: publicaciones elegidas a mano en Sanity (Sección de Instagram) */}
      {instagram.posts.length > 0 && (
        <section
          id="instagram"
          className="scroll-mt-16 border-y border-gold/15 bg-secondary/40"
        >
          <div className="mx-auto w-full max-w-5xl px-5 py-20">
            <SectionHeading
              eyebrow={instagram.etiqueta}
              title={instagram.titulo!}
              description={instagram.descripcion}
            />
            <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {instagram.posts.map((post, i) => (
                <Link
                  key={post._key}
                  data-reveal="image"
                  style={{ "--d": `${(i % 3) * 120}ms` } as React.CSSProperties}
                  href={post.enlace}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ver en Instagram: ${post.titulo}`}
                  className="group relative aspect-[4/5] overflow-hidden rounded-md ring-1 ring-gold/20"
                >
                  <SanityImage
                    image={post.portada}
                    alt={`Portada del video de Instagram: ${post.titulo}`}
                    fill
                    sizes="(min-width: 1024px) 320px, (min-width: 640px) 30vw, 46vw"
                    placeholder={post.portada.lqip ? "blur" : "empty"}
                    blurDataURL={post.portada.lqip}
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/50 group-hover:opacity-100">
                    <InstagramIcon className="size-8 text-white" />
                  </div>
                </Link>
              ))}
            </div>
            <div data-reveal="up" className="mt-10 text-center">
              <Link href={ajustes.instagramUrl} target="_blank" className={botonBorde}>
                <InstagramIcon className="mr-2 size-4" />
                {instagram.textoBoton}
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-gold/20 bg-secondary/40">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-5 px-5 pt-14 pb-40 text-center">
          <Image
            src="/images/reservas/brand-logo.png"
            alt="Señor Brocheta"
            width={200}
            height={106}
            className="h-16 w-auto"
          />
          <p className="text-xs tracking-[0.2em] text-foreground/60 uppercase">
            {inicio.pieLema}
          </p>

          <div className="flex items-center gap-4">
            <Link
              href={ajustes.whatsappUrl}
              target="_blank"
              aria-label="WhatsApp"
              className="flex size-9 items-center justify-center rounded-full border border-gold/30 text-foreground/80 transition-colors hover:border-gold hover:text-gold"
            >
              <WhatsAppIcon className="size-4" />
            </Link>
            <Link
              href={ajustes.instagramUrl}
              target="_blank"
              aria-label="Instagram"
              className="flex size-9 items-center justify-center rounded-full border border-gold/30 text-foreground/80 transition-colors hover:border-gold hover:text-gold"
            >
              <InstagramIcon className="size-4" />
            </Link>
          </div>

          <span className="h-px w-16 bg-gold/25" aria-hidden />

          <div className="flex flex-col items-center gap-1.5 text-xs text-foreground/60">
            {sedes.map((sede) => (
              <p key={sede._key}>
                <span className="font-semibold text-foreground/80">
                  {sede.nombre}
                </span>{" "}
                · {sede.direccion} · {sede.horario}
              </p>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-foreground/60">
            <Link href="/menu" className="hover:text-gold">
              Menú
            </Link>
            <Link href="/reservas/nueva" className="hover:text-gold">
              Reservas
            </Link>
            <Link href={ajustes.whatsappUrl} target="_blank" className="hover:text-gold">
              Pedir por WhatsApp
            </Link>
            <Link href={ajustes.whatsappUrl} target="_blank" className="hover:text-gold">
              WhatsApp {ajustes.telefono}
            </Link>
            <Link href={`mailto:${ajustes.email}`} className="hover:text-gold">
              {ajustes.email}
            </Link>
          </div>

          <p className="text-xs text-foreground/40">
            © {new Date().getFullYear()} Señor Brocheta S.A.S. · Valledupar
          </p>
        </div>
      </footer>
    </div>
  );
}
