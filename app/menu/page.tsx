import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";
import {
  FloatingContact,
  InstagramIcon,
  WhatsAppIcon,
} from "@/components/floating-contact";
import { CategoriasNav } from "@/components/menu/categorias-nav";
import { RappiLink } from "@/components/rappi-link";
import { RevealObserver } from "@/components/reveal-observer";
import { formatoPrecio, sinTildes } from "@/lib/menu";
import { getAjustesSitio, getMenu, type CategoriaMenu } from "@/lib/contenido";
import SanityImage from "@/components/sanity-image";
import { urlFor } from "@/lib/sanityImage";
import { SITE_URL } from "@/lib/sitio";
import { textoTriumph } from "@/lib/triumph";

const TITULO = "Menú y precios | Señor Brocheta Valledupar";
const DESCRIPCION =
  "Mira el menú y los precios de Señor Brocheta en Valledupar: salchipapas Master Pro, hamburguesas, perros calientes, chuzopanes, arepas rellenas, brochetas y más.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRIPCION,
  alternates: { canonical: "/menu" },
  openGraph: {
    title: TITULO,
    description: DESCRIPCION,
    url: "/menu",
    siteName: "Señor Brocheta",
    locale: "es_CO",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Menú de Señor Brocheta - Comida urbana premium en Valledupar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO,
    description: DESCRIPCION,
    images: ["/images/og-image.jpg"],
  },
};

/** Datos estructurados para Google: el menú completo con descripciones y precios. */
function crearMenuJsonLd(MENU: CategoriaMenu[]) {
  return {
  "@context": "https://schema.org",
  "@type": "Menu",
  "@id": `${SITE_URL}/menu#menu`,
  name: "Menú de Señor Brocheta",
  url: `${SITE_URL}/menu`,
  inLanguage: "es-CO",
  description: DESCRIPCION,
  hasMenuSection: MENU.map((categoria) => ({
    "@type": "MenuSection",
    name: categoria.nombre,
    url: `${SITE_URL}/menu#${categoria.slug}`,
    image: urlFor(categoria.foto).width(1000).auto("format").url(),
    hasMenuItem: categoria.platos.map((plato) => ({
      "@type": "MenuItem",
      name: plato.nombre,
      ...(plato.descripcion && { description: plato.descripcion }),
      offers: {
        "@type": "Offer",
        price: plato.precio,
        priceCurrency: "COP",
        ...(plato.agotado && { availability: "https://schema.org/OutOfStock" }),
      },
    })),
  })),
  };
}

const migasJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Menú", item: `${SITE_URL}/menu` },
  ],
};

const boton =
  "inline-flex h-12 items-center justify-center rounded-full px-8 text-sm font-bold tracking-wide transition-colors";
const botonRojo = cn(boton, "bg-primary text-primary-foreground hover:bg-primary/85");
const botonBorde = cn(boton, "border-2 border-gold text-foreground hover:bg-gold/10");

const json = (datos: object) => JSON.stringify(datos).replace(/</g, "\\u003c");

export default async function MenuPage() {
  const [ajustes, MENU] = await Promise.all([getAjustesSitio(), getMenu()]);
  const menuJsonLd = crearMenuJsonLd(MENU);
  return (
    <div className="menu-pagina flex flex-col bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: json(menuJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: json(migasJsonLd) }}
      />
      <RevealObserver />
      <FloatingContact whatsappUrl={ajustes.whatsappUrl} instagramUrl={ajustes.instagramUrl} />

      {/* Banner con el título y las migas de pan */}
      <section className="relative isolate flex h-[44svh] min-h-[300px] items-center justify-center overflow-hidden">
        <Image
          src="/images/sitio/nuevas/menu-banner.jpg"
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="-z-10 object-cover object-[50%_50%]"
        />
        <div className="absolute inset-0 -z-10 bg-black/65" aria-hidden />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-transparent to-black"
          aria-hidden
        />

        <header className="absolute inset-x-0 top-0">
          <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-3 sm:px-8">
            <Link href="/" aria-label="Señor Brocheta, ir al inicio">
              <Image
                src="/images/reservas/brand-logo.png"
                alt="Señor Brocheta"
                width={132}
                height={70}
                className="h-10 w-auto"
                loading="eager"
              />
            </Link>
            <div className="flex items-center gap-5">
              <Link
                href="/"
                className="hidden text-[11px] font-semibold tracking-[0.25em] text-white/85 uppercase transition-colors hover:text-gold sm:block"
              >
                Inicio
              </Link>
              <Link
                href="/reservas/nueva"
                className="inline-flex h-9 items-center justify-center rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/85"
              >
                Reservar
              </Link>
            </div>
          </div>
        </header>

        <div className="flex flex-col items-center px-5 pt-10 text-center">
          <h1
            aria-label="Menú"
            style={{ "--d": "100ms" } as React.CSSProperties}
            className="hero-fade font-display text-7xl leading-none text-white drop-shadow-[0_8px_30px_rgba(0,0,0,0.6)] sm:text-9xl"
          >
            <span aria-hidden>menu</span>
          </h1>
          <nav
            aria-label="Migas de pan"
            style={{ "--d": "300ms" } as React.CSSProperties}
            className="hero-fade mt-5"
          >
            <ol className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.25em] text-white/75 uppercase">
              <li>
                <Link href="/" className="transition-colors hover:text-gold">
                  Inicio
                </Link>
              </li>
              <li aria-hidden className="text-gold">
                /
              </li>
              <li aria-current="page" className="text-gold">
                Menú
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <CategoriasNav
        categorias={MENU.map(({ slug, nombre }) => ({ slug, nombre }))}
      />

      {/* Cada categoría es una fila: foto vertical de un lado, título y platos del
          otro, alternando izquierda y derecha. */}
      <main className="fondo-reticula overflow-x-clip">
        <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:py-20">
          {MENU.map((categoria, i) => {
            const impar = i % 2 === 1;
            // En las listas largas la foto se queda fija mientras se lee la lista
            const larga = categoria.platos.length > 5;
            return (
              <section
                key={categoria.slug}
                id={categoria.slug}
                className="scroll-mt-24 border-t border-gold/10 py-12 first:border-t-0 first:pt-0 sm:py-16"
              >
                <div
                  className={cn(
                    "grid gap-8 lg:grid-cols-12 lg:gap-16",
                    larga ? "lg:items-start" : "lg:items-center"
                  )}
                >
                  <div
                    className={cn(
                      "mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none",
                      impar && "lg:order-2",
                      larga && "lg:sticky lg:top-28"
                    )}
                  >
                    <div className="relative">
                      <div
                        data-reveal="image"
                        className="relative aspect-square overflow-hidden rounded-md ring-1 ring-gold/20 lg:aspect-[4/5]"
                      >
                        <SanityImage
                          image={categoria.foto}
                          alt={categoria.alt}
                          placeholder={categoria.foto.lqip ? "blur" : "empty"}
                          blurDataURL={categoria.foto.lqip}
                          fill
                          sizes="(min-width: 1024px) 480px, (min-width: 448px) 448px, 100vw"
                          className="object-cover"
                        />
                      </div>
                      {categoria.fotoSecundaria && (
                        <div
                          data-reveal="image"
                          style={{ "--d": "250ms" } as React.CSSProperties}
                          className={cn(
                            "absolute bottom-3 aspect-[4/5] w-[38%] overflow-hidden rounded-md border-4 border-black shadow-2xl ring-1 ring-gold/30 lg:bottom-[-2rem] lg:w-[40%]",
                            impar ? "left-3 lg:left-[-2.5rem]" : "right-3 lg:right-[-2.5rem]"
                          )}
                        >
                          <SanityImage
                            image={categoria.fotoSecundaria}
                            alt={categoria.fotoSecundariaAlt ?? ""}
                            fill
                            sizes="(min-width: 1024px) 200px, 38vw"
                            className="object-cover"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <div data-reveal="up" className="lg:col-span-7">
                    <p className="text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">
                      Menú
                    </p>
                    <h2
                      aria-label={categoria.nombre}
                      className="mt-1 font-display text-4xl leading-tight text-white sm:text-5xl"
                    >
                      <span aria-hidden>{sinTildes(textoTriumph(categoria.nombre))}</span>
                    </h2>
                    <span className="mt-3 block h-[3px] w-12 rounded-full bg-gold" aria-hidden />

                    <ul className="mt-6 divide-y divide-white/10">
                      {categoria.platos.map((plato) => (
                        <li key={plato._key} className="py-4">
                          <div className="flex items-baseline justify-between gap-4">
                            <h3 className="text-base font-semibold text-white">
                              {plato.nombre}
                            </h3>
                            <span className="shrink-0 text-base font-bold text-gold tabular-nums">
                              {plato.agotado && (
                                <span className="mr-2 rounded-full border border-white/25 px-2 py-0.5 text-[10px] font-semibold tracking-[0.15em] text-white/60 uppercase">
                                  Agotado
                                </span>
                              )}
                              <span className={plato.agotado ? "text-white/40 line-through" : undefined}>
                                {formatoPrecio(plato.precio)}
                              </span>
                            </span>
                          </div>
                          {plato.descripcion && (
                            <p className="mt-1.5 text-sm leading-relaxed text-white/60">
                              {plato.descripcion}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </main>

      {/* Cierre: pedir o reservar */}
      <section className="border-y border-gold/15 bg-secondary/40">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-5 py-16 text-center sm:py-20">
          <h2 data-reveal="up" className="font-display text-5xl leading-tight text-white sm:text-6xl">
            pide o reserva
          </h2>
          <p data-reveal="up" className="mt-4 max-w-xl text-pretty text-white/70">
            Pide a domicilio por Rappi o WhatsApp, o reserva tu mesa en la sede
            Dangond.
          </p>
          <div data-reveal="up" className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <RappiLink href={ajustes.rappiUrl} className={botonRojo}>
              Pedir por Rappi
            </RappiLink>
            <Link href={ajustes.whatsappUrl} target="_blank" className={botonBorde}>
              <WhatsAppIcon className="mr-2 size-4" />
              Pedir por WhatsApp
            </Link>
            <Link href="/reservas/nueva" className={botonBorde}>
              Reservar mesa
            </Link>
          </div>
          <p className="mt-10 text-xs text-white/45">
            Precios en pesos colombianos (COP), sujetos a confirmación al hacer
            el pedido.
          </p>
        </div>
      </section>

      <footer className="bg-black">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-5 px-5 pt-12 pb-32 text-center">
          <Link href="/" aria-label="Señor Brocheta, ir al inicio">
            <Image
              src="/images/reservas/brand-logo.png"
              alt="Señor Brocheta"
              width={200}
              height={106}
              className="h-14 w-auto"
            />
          </Link>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-foreground/60">
            <Link href="/" className="hover:text-gold">
              Inicio
            </Link>
            <Link href="/reservas/nueva" className="hover:text-gold">
              Reservas
            </Link>
            <Link href={ajustes.instagramUrl} target="_blank" className="inline-flex items-center gap-1.5 hover:text-gold">
              <InstagramIcon className="size-3.5" />
              @sr.brocheta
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
