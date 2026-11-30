import Link from "next/link";

/**
 * Índice de categorías del menú. En celular se queda pegado arriba y se
 * desliza de lado; en escritorio se ve completo, en varias filas, justo
 * debajo del banner. Son enlaces a anclas (#categoria), sin JavaScript.
 */
export function CategoriasNav({
  categorias,
}: {
  categorias: { slug: string; nombre: string }[];
}) {
  return (
    <nav
      aria-label="Categorías del menú"
      className="sticky top-0 z-40 border-y border-gold/15 bg-black/85 backdrop-blur-md lg:static lg:bg-black"
    >
      <ul className="menu-chips mx-auto flex max-w-6xl gap-2 overflow-x-auto px-5 py-3 lg:flex-wrap lg:justify-center lg:gap-3 lg:overflow-visible lg:py-6">
        {categorias.map((c) => (
          <li key={c.slug} className="shrink-0">
            <Link
              href={`#${c.slug}`}
              className="block rounded-full border border-gold/30 px-4 py-2 text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap text-white/85 uppercase transition-colors hover:border-gold hover:bg-gold hover:text-black"
            >
              {c.nombre}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
