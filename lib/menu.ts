/**
 * Menú de Señor Brocheta: platos y precios (COP).
 *
 * Copiado del menú digital de Vinny (https://vinny.vinapp.co/?company=srbrocheta)
 * el 30 de noviembre de 2026, con las tildes y erratas corregidas. Para cambiar
 * un precio o agregar un plato se edita este archivo: la página /menu, los datos
 * estructurados para Google y el sitemap salen de aquí.
 *
 * `descripcion` es opcional: en bebidas y adicionales no hace falta.
 * Cada categoría lleva su foto (en /public/images/menu/{slug}.jpg, vertical 4:5);
 * algunas tienen además una foto pequeña `fotoSecundaria` ({slug}-2.jpg).
 */

export type PlatoMenu = {
  nombre: string;
  precio: number;
  descripcion?: string;
};

export type FotoMenu = {
  src: string;
  alt: string;
};

export type CategoriaMenu = {
  slug: string;
  nombre: string;
  /** Foto principal de la sección (vertical 4:5, en /public/images/menu). */
  foto: FotoMenu;
  /** Foto pequeña opcional, montada sobre la principal. */
  fotoSecundaria?: FotoMenu;
  platos: PlatoMenu[];
};

export const MENU: CategoriaMenu[] = [
  {
    slug: "platos-de-temporada",
    nombre: "Platos de temporada",
    foto: { src: "/images/menu/platos-de-temporada.jpg", alt: "Hamburguesa con papas fritas y salsas de Señor Brocheta" },
    platos: [
      {
        nombre: "Papas trufadas",
        precio: 18000,
        descripcion:
          "Papas a la francesa, salchicha ranchera, salsa trufada de la casa, queso costeño suave rallado, papa ripio y cebollín.",
      },
      {
        nombre: "Burger trufada",
        precio: 29000,
        descripcion:
          "Pan suave artesanal de la casa, 150 g de carne de la casa, salsa trufada de la casa, cebolla crispy, tocineta premium crocante y queso cheddar. Acompañada de papas a la francesa.",
      },
    ],
  },
  {
    slug: "chuzopanes",
    nombre: "Chuzopanes",
    foto: { src: "/images/menu/chuzopanes.jpg", alt: "Chuzopan relleno de carne y pollo asados con salsa" },
    platos: [
      {
        nombre: "Chuzopan Ranchi Pollo",
        precio: 23000,
        descripcion:
          "Pan artesanal, salchicha súper ranchera asada, 200 g de pollo asado, pimentones asados, cebolla blanca asada, queso costeño, papa ripio y salsa quillera.",
      },
      {
        nombre: "Chuzopan Carne y Pollo",
        precio: 25000,
        descripcion:
          "Pan artesanal, chorizo santarosano asado, 100 g de lomo de res asado, 100 g de pollo asado, pimentones asados, cebolla blanca asada, queso costeño, papa ripio y salsa quillera.",
      },
      {
        nombre: "Chuzopan Master Pro",
        precio: 28000,
        descripcion:
          "Pan artesanal, chorizo santarosano asado, 100 g de lomo de res asado, 100 g de pollo asado, pimentones asados, cebolla blanca asada, queso costeño, papa ripio, piña caramelizada, tocineta premium y salsa quillera.",
      },
      {
        nombre: "Chuzopan de la Casa",
        precio: 30000,
        descripcion:
          "Pan artesanal, salchicha suiza asada, 100 g de lomo de res asado, 100 g de pollo asado, pimentones asados, cebolla blanca asada, queso costeño, maíz tierno, tocineta premium ahumada, salsa de piña y salsa quillera.",
      },
    ],
  },
  {
    slug: "mazorcas-desgranadas",
    nombre: "Mazorcas desgranadas",
    foto: { src: "/images/menu/mazorcas-desgranadas.jpg", alt: "Plato de maíz tierno con pollo asado, queso costeño y lechuga" },
    platos: [
      {
        nombre: "Mazorca desgranada Sr. Brocheta",
        precio: 28000,
        descripcion:
          "Base de maíz tierno, trozos de carne y pollo asados, tocineta ahumada picada, chorizo y butifarra asados, lechuga, queso costeño rallado, papa ripio, salsa tártara y piña.",
      },
      {
        nombre: "Mazorca desgranada solo pollo",
        precio: 26000,
        descripcion:
          "Trozos de pollo asados, salsa tártara y salsa de piña, base de maíz tierno, lechuga fresca, papa ripio y queso costeño.",
      },
    ],
  },
  {
    slug: "hamburguesas",
    nombre: "Hamburguesas",
    foto: { src: "/images/menu/hamburguesas.jpg", alt: "Hamburguesa doble con queso cheddar y tocineta" },
    fotoSecundaria: { src: "/images/menu/hamburguesas-2.jpg", alt: "Tres hamburguesas de Señor Brocheta servidas en tablas de madera" },
    platos: [
      {
        nombre: "Burger Chicken Criss",
        precio: 25000,
        descripcion:
          "Milanesa de pollo apanado, crocante por fuera y jugosa por dentro, salsa Criss de la casa, cebolla roja, lechuga romana, tomate rojo, papa ripio y papas a la francesa.",
      },
      {
        nombre: "Burger triple carne",
        precio: 35000,
        descripcion:
          "235 g de carne de la casa, triple queso cheddar, triple tocineta premium ahumada y salsa Arnold. Acompañada de papas a la francesa.",
      },
      {
        nombre: "Burger Sr. Broche",
        precio: 29000,
        descripcion:
          "Pan suave artesanal a base de papa, 150 g de carne de la casa, queso cheddar, tocineta premium ahumada, pepinillos agridulces, tomate rojo, lechuga romana, cebolla roja, salsa tártara y salsa rosada. Acompañada de papas a la francesa.",
      },
      {
        nombre: "Burger Valpa",
        precio: 29000,
        descripcion:
          "Doble carne Angus tipo smash de 75 g cada una, doble lonja de queso cheddar, tocineta premium, cebolla crispy, pepinillo dulce y salsa Valpa. Acompañada de papas a la francesa.",
      },
      {
        nombre: "Burger clásica",
        precio: 25000,
        descripcion:
          "Pan suave artesanal a base de papa, 150 g de carne de la casa, queso mozzarella, tomate rojo, lechuga romana, cebolla roja, salsa tártara y salsa BBQ. Acompañada de papas a la francesa.",
      },
      {
        nombre: "Hamburguesa House Bacon",
        precio: 29000,
        descripcion:
          "150 g de carne de la casa, pan artesanal a base de papa, queso cheddar, doble tocineta premium ahumada, cebolla caramelizada, salsa tártara y BBQ. Acompañada de papas a la francesa.",
      },
      {
        nombre: "Burger Cheese",
        precio: 29000,
        descripcion:
          "Pan artesanal a base de papa, 150 g de carne de la casa, rodaja de queso suave asada, tocineta caramelizada ahumada, salsa tártara y BBQ. Acompañada de papas a la francesa.",
      },
      {
        nombre: "Burger Arnold",
        precio: 29000,
        descripcion:
          "Doble carne Angus tipo smash de 75 g cada una, doble lonja de queso cheddar, tocineta premium crocante, cebolla crispy, cebolla caramelizada y salsa Arnold de la casa. Acompañada de papas a la francesa.",
      },
    ],
  },
  {
    slug: "perros-calientes",
    nombre: "Perros calientes",
    foto: { src: "/images/menu/perros-calientes.jpg", alt: "Perro caliente con tocineta y queso gratinado" },
    fotoSecundaria: { src: "/images/menu/perros-calientes-2.jpg", alt: "Perro caliente con papas a la francesa" },
    platos: [
      {
        nombre: "Perro Sr. Brocheta",
        precio: 22000,
        descripcion:
          "Pan suave de perro, trozos de carne y pollo asados, chorizo y butifarra asados, cebolla picada, papa ripio, tocineta ahumada premium, salsa rosada y tártara de la casa.",
      },
      {
        nombre: "Perro hawaiano",
        precio: 18000,
        descripcion:
          "Pan suave de perro, salchicha americana Zenú, queso mozzarella, tocineta ahumada premium picada, trozos caramelizados de piña, cebolla picada, papa ripio, salsa rosada y tártara de la casa.",
      },
      {
        nombre: "Perro ranchero tocineta",
        precio: 18000,
        descripcion:
          "Pan suave de perro, salchicha súper ranchera, tocineta ahumada premium, cebolla picada, queso mozzarella, papa ripio, salsa rosada y tártara de la casa.",
      },
      {
        nombre: "Perro suizo tocineta",
        precio: 22000,
        descripcion:
          "Pan suave de perro, salchicha suiza Zenú, tocineta ahumada premium, cebolla picada, queso mozzarella, papa ripio, salsa rosada y tártara de la casa.",
      },
      {
        nombre: "Perro súper sencillo tocineta",
        precio: 14000,
        descripcion:
          "Pan suave de perro, salchicha súper americana Zenú, tocineta ahumada premium, cebolla picada, queso mozzarella, papa ripio, salsa rosada y tártara de la casa.",
      },
    ],
  },
  {
    slug: "picadas-sr-brocheta",
    nombre: "Picadas Sr. Brocheta",
    foto: { src: "/images/menu/picadas-sr-brocheta.jpg", alt: "Plato grande de papas con tocineta, queso y salsas para compartir" },
    platos: [
      {
        nombre: "Picada Sr. Brocheta personal",
        precio: 28000,
        descripcion:
          "Trozos asados de pollo y res, chorizo y butifarra asados, salsa tártara y salsa de piña, lechuga fresca, queso costeño, papa ripio y maíz tierno, sobre base de papas a la francesa.",
      },
      {
        nombre: "Picada Sr. Brocheta para dos",
        precio: 50000,
        descripcion:
          "Trozos asados de pollo y res, chorizo y butifarra asados, salsa tártara y salsa de piña, lechuga fresca, queso costeño, papa ripio y maíz tierno, sobre base de papas a la francesa.",
      },
      {
        nombre: "Picada Sr. Brocheta para cuatro",
        precio: 75000,
        descripcion:
          "Para 4 personas. Trozos asados de pollo y res, chorizo y butifarra asados, salsa tártara y salsa de piña, lechuga fresca, queso costeño, papa ripio y maíz tierno, sobre base de papas a la francesa.",
      },
    ],
  },
  {
    slug: "arepas-rellenas",
    nombre: "Arepas rellenas",
    foto: { src: "/images/menu/arepas-rellenas.jpg", alt: "Arepa rellena sostenida con las manos" },
    platos: [
      {
        nombre: "Arepa rellena Sr. Brocheta",
        precio: 25000,
        descripcion:
          "Arepa de maíz, trozos de pollo, carne, chorizo y butifarra, chicharrón crocante, maíz tierno, huevo de codorniz, lechuga, papa ripio, queso costeño rallado, salsa tártara y piña.",
      },
      {
        nombre: "Arepa solo pollo",
        precio: 22000,
        descripcion:
          "Arepa de maíz, trozos de pollo asado, huevo de codorniz, chicharrón crocante, salsa tártara y piña, queso costeño y lechuga.",
      },
      {
        nombre: "Arepa rellena carne y pollo",
        precio: 25000,
        descripcion:
          "Arepa de maíz asada, trozos de carne y pollo asados, huevo de codorniz, chicharrón crocante, salsa tártara y salsa de piña, queso costeño y lechuga fresca.",
      },
      {
        nombre: "Arepa tipo picada",
        precio: 28000,
        descripcion:
          "Arepa de maíz, trozos de pollo, carne de res, chorizo, butifarra, chicharrón crocante, huevo de codorniz, maíz tierno, papa ripio, lechuga, queso costeño rallado, salsa tártara y piña.",
      },
    ],
  },
  {
    slug: "brochetas",
    nombre: "Brochetas",
    foto: { src: "/images/menu/brochetas.jpg", alt: "Brocheta mixta en soporte vertical con arepitas y salsa" },
    fotoSecundaria: { src: "/images/menu/brochetas-2.jpg", alt: "Brochetas mixtas en soporte vertical" },
    platos: [
      {
        nombre: "Brocheta mixta",
        precio: 18000,
        descripcion:
          "Deliciosos cortes asados de pollo y cerdo (150 g) adobados con finas hierbas, acompañados de chorizo artesanal premium asado y 2 mini arepas limpias.",
      },
      {
        nombre: "Brocheta trifásica",
        precio: 20000,
        descripcion:
          "Deliciosos cortes asados de lomo, pollo y cerdo (150 g) adobados con finas hierbas, acompañados de chorizo artesanal premium asado y 2 mini arepas limpias.",
      },
      {
        nombre: "Brocheta solo pollo",
        precio: 20000,
        descripcion:
          "Deliciosos cortes asados de pechuga (280 g) adobados con finas hierbas, acompañados de chorizo artesanal premium asado y 2 mini arepas limpias.",
      },
    ],
  },
  {
    slug: "chuzos-desgranados",
    nombre: "Chuzos desgranados",
    foto: { src: "/images/menu/chuzos-desgranados.jpg", alt: "Trozos de carne y pollo asados sobre pan, servidos con pinzas" },
    platos: [
      {
        nombre: "Chuzo desgranado tradicional",
        precio: 28000,
        descripcion:
          "Trozos de carne y pollo asados, chorizo y butifarra asados, pimentón y cebolla blanca a la grille, cama de bollo blanco y papas a la francesa, papa ripio, queso costeño, lechuga fresca, salsa tártara y salsa de piña, maíz tierno.",
      },
      {
        nombre: "Chuzo desgranado Master Pro",
        precio: 30000,
        descripcion:
          "Trozos de carne y pollo asados, chorizo y butifarra asados, pimentón y cebolla blanca a la grille, cama de bollo blanco y papas a la francesa, papa ripio, queso costeño, lechuga fresca, salsa tártara y de piña, maíz tierno, piña en trozos caramelizados, cebolla blanca picada y tocineta premium ahumada.",
      },
    ],
  },
  {
    slug: "asados",
    nombre: "Asados",
    foto: { src: "/images/menu/asados.jpg", alt: "Pechuga asada bañada en queso gratinado con tocineta, papas y salsas" },
    platos: [
      {
        nombre: "Pechuga asada",
        precio: 25000,
        descripcion:
          "300 g de pechuga adobada con finas hierbas. Acompañante a elección.",
      },
      {
        nombre: "Lomo de cerdo",
        precio: 27000,
        descripcion:
          "300 g de lomo de cerdo adobado con finas hierbas, ensalada verde y acompañante a elección.",
      },
      {
        nombre: "Lomo de res (300 g)",
        precio: 37000,
        descripcion:
          "300 g de lomo de res adobado con finas hierbas, ensalada verde y acompañante a elección.",
      },
      {
        nombre: "Pechuga asada Sr. Brocheta",
        precio: 30000,
        descripcion:
          "300 g de pechuga adobada con finas hierbas, bañada en queso mozzarella gratinado y decorada con trozos de tocineta premium ahumada. Acompañante a elección.",
      },
      {
        nombre: "Punta de anca (450 g)",
        precio: 69000,
        descripcion:
          "450 g de punta de anca adobada con finas hierbas, ensalada verde y acompañante a elección.",
      },
    ],
  },
  {
    slug: "menu-infantil",
    nombre: "Menú infantil",
    foto: { src: "/images/menu/menu-infantil.jpg", alt: "Papas a la francesa recién fritas" },
    platos: [
      {
        nombre: "Nuggets de pollo con papas a la francesa",
        precio: 19000,
        descripcion:
          "Deliciosos nuggets de pollo fritos acompañados de papas a la francesa y salsa de tomate.",
      },
    ],
  },
  {
    slug: "salchipapas",
    nombre: "Salchipapas",
    foto: { src: "/images/menu/salchipapas.jpg", alt: "Salchipapa con queso, maíz tierno, tocineta y salsa rosada" },
    platos: [
      {
        nombre: "Salchipapa sencilla",
        precio: 20000,
        descripcion:
          "Papas a la francesa, salchicha manguera premium, queso costeño, lechuga fresca, maíz tierno, salsa tártara y de piña.",
      },
      {
        nombre: "Salchipapa súper ranchera",
        precio: 26000,
        descripcion:
          "Papas a la francesa, salchicha súper ranchera, queso costeño, lechuga fresca, maíz tierno, salsa tártara y de piña.",
      },
      {
        nombre: "Salchipapa súper personal",
        precio: 26000,
        descripcion:
          "Papas a la francesa, chorizo santarosano, chorizo artesanal premium, salchicha súper ranchera, salchicha ranchera, salsa tártara y salsa rosada, lechuga fresca, queso costeño y maíz tierno.",
      },
      {
        nombre: "La Santarosana (personal)",
        precio: 28000,
        descripcion:
          "Papas a la francesa, chorizo santarosano premium, salchicha ranchera, pollo asado en trozos, lechuga fresca, queso costeño pulverizado, tocineta caramelizada de la casa y nuestra inigualable salsa tártara Sr. Brocheta.",
      },
    ],
  },
  {
    slug: "salchipapas-sr-brocheta",
    nombre: "Salchipapas Sr. Brocheta",
    foto: { src: "/images/menu/salchipapas-sr-brocheta.jpg", alt: "Salchipapa Sr. Brocheta con queso, maíz y salsas, vista de cerca" },
    platos: [
      {
        nombre: "Sr. Brocheta personal",
        precio: 28000,
        descripcion:
          "Papas a la francesa, trozos de pollo asados, chorizo santarosano, chorizo artesanal premium, salchicha súper ranchera, salchicha ranchera, salsa tártara y salsa rosada de la casa, lechuga fresca, queso costeño, maíz tierno y tocineta picada.",
      },
      {
        nombre: "Sr. Brocheta para 2",
        precio: 50000,
        descripcion:
          "Para 2 personas. Papas a la francesa, trozos de pollo asados, chorizo santarosano, chorizo artesanal premium, salchicha súper ranchera, salchicha ranchera, salsa tártara y salsa rosada de la casa, lechuga fresca, queso costeño, maíz tierno y tocineta picada.",
      },
      {
        nombre: "Sr. Brocheta para 4",
        precio: 75000,
        descripcion:
          "Para 4 personas. Papas a la francesa, trozos de pollo asados, chorizo santarosano, chorizo artesanal premium, salchicha súper ranchera, salchicha ranchera, salsa tártara y salsa rosada de la casa, lechuga fresca, queso costeño, maíz tierno y tocineta picada.",
      },
    ],
  },
  {
    slug: "salchipapas-master-pro",
    nombre: "Salchipapas Master Pro",
    foto: { src: "/images/menu/salchipapas-master-pro.jpg", alt: "Salchipapa Master Pro vista desde arriba" },
    platos: [
      {
        nombre: "Master Pro personal",
        precio: 30000,
        descripcion:
          "Papas a la francesa, trozos de carne y pollo asados, chorizo santarosano, chorizo artesanal premium, salchicha súper ranchera, salchicha ranchera, piña en trozos caramelizados, cebolla blanca picada, tocineta premium ahumada, salsa tártara, queso costeño y maíz tierno.",
      },
      {
        nombre: "Mini Master Pro",
        precio: 20000,
        descripcion:
          "Papas a la francesa, trozos de carne y pollo asados, chorizo santarosano, chorizo artesanal premium, salchicha súper ranchera, salchicha ranchera, trozos de piña caramelizada, cebolla blanca picada, salsa tártara, queso costeño, maíz tierno y tocineta ahumada premium.",
      },
      {
        nombre: "Master Pro para 2",
        precio: 55000,
        descripcion:
          "Para 2 personas. Papas a la francesa, trozos de carne y pollo asados, chorizo santarosano, chorizo artesanal premium, salchicha súper ranchera, salchicha ranchera, piña en trozos caramelizados, cebolla blanca picada, tocineta premium ahumada, salsa tártara, queso costeño y maíz tierno.",
      },
      {
        nombre: "Master Pro para 4",
        precio: 85000,
        descripcion:
          "Para 4 personas. Papas a la francesa, trozos de carne y pollo asados, chorizo santarosano, chorizo artesanal premium, salchicha súper ranchera, salchicha ranchera, piña en trozos caramelizados, cebolla blanca picada, tocineta premium ahumada, salsa tártara, queso costeño y maíz tierno.",
      },
      {
        nombre: "Ranchera Master Pro personal",
        precio: 30000,
        descripcion:
          "Papas a la francesa, trozos de pollo asados, salchicha súper ranchera, trozos de piña caramelizada, cebolla blanca picada, salsa tártara, queso costeño y tocineta ahumada premium.",
      },
    ],
  },
  {
    slug: "bebidas",
    nombre: "Bebidas",
    foto: { src: "/images/menu/bebidas.jpg", alt: "Hamburguesa con papas y una Coca-Cola" },
    platos: [
      { nombre: "Agua grande (600 ml)", precio: 4000 },
      { nombre: "Coca-Cola (400 ml)", precio: 4000 },
      { nombre: "Quatro toronja (400 ml)", precio: 4000 },
      { nombre: "Coca-Cola sin azúcar (400 ml)", precio: 4000 },
      { nombre: "Ginger (400 ml)", precio: 4000 },
      { nombre: "Coca-Cola (1,5 L)", precio: 8000 },
      { nombre: "Kola Román (1,5 L)", precio: 8000 },
      { nombre: "Ginger (1,5 L)", precio: 8000 },
      { nombre: "Coca-Cola Zero (1,5 L)", precio: 8000 },
      { nombre: "Agua Brisa manzana (600 ml)", precio: 4000 },
      { nombre: "Agua Brisa manzana (1,5 L)", precio: 8000 },
    ],
  },
  {
    slug: "salsas-de-la-casa",
    nombre: "Salsas de la casa",
    foto: { src: "/images/menu/salsas-de-la-casa.jpg", alt: "Salsa rosada cayendo sobre una salchipapa" },
    platos: [
      {
        nombre: "Copa de salsa tártara grande (2 oz)",
        precio: 2000,
        descripcion: "Nuestra deliciosa y única salsa tártara de la casa.",
      },
      {
        nombre: "Copa de salsa de piña grande (2 oz)",
        precio: 2000,
        descripcion: "Deliciosa salsa de piña de la casa.",
      },
    ],
  },
  {
    slug: "adicionales",
    nombre: "Adicionales",
    foto: { src: "/images/menu/adicionales.jpg", alt: "Mesa llena de platos de Señor Brocheta vista desde arriba" },
    platos: [
      { nombre: "Porción de papas (100 g)", precio: 4000 },
      {
        nombre: "Carne de hamburguesa (150 g)",
        precio: 6000,
        descripcion:
          "Incluye lonja de queso mozzarella o cheddar, según la hamburguesa.",
      },
      { nombre: "Huevos de codorniz", precio: 2000 },
      { nombre: "Porción de papas (200 g)", precio: 6000 },
      { nombre: "Porción de bollo de la casa", precio: 2000 },
      { nombre: "Porción de chorizo asado", precio: 8000 },
      { nombre: "Porción de arepas x5", precio: 5000 },
      { nombre: "Porción de arepas x3", precio: 3000 },
      { nombre: "Porción de chicharrón (50 g)", precio: 4000 },
      { nombre: "Porción de chicharrón (150 g)", precio: 8000 },
      { nombre: "Porción de maíz tierno (100 g)", precio: 3000 },
      { nombre: "Porción de queso gratinado personal", precio: 4000 },
      { nombre: "Porción de queso gratinado para 2 personas", precio: 8000 },
      { nombre: "Porción de queso gratinado para 3 y 4 personas", precio: 12000 },
      { nombre: "Porción de queso costeño (100 g)", precio: 6000 },
      { nombre: "Porción de tocineta asada", precio: 6000 },
      { nombre: "Porción de piña caramelizada en trozos (50 g)", precio: 4000 },
      { nombre: "Porción de papa ripio", precio: 2000 },
      { nombre: "Porción de trozos de pollo asados (100 g)", precio: 7000 },
      { nombre: "Porción de trozos asados de res (100 g)", precio: 9000 },
      { nombre: "Porción de cebolla blanca picada (50 g)", precio: 3000 },
      { nombre: "Porción de salchicha ranchera (3 unidades)", precio: 8000 },
      { nombre: "Lechuga (1 persona)", precio: 1000 },
      { nombre: "Lechuga (2 personas)", precio: 2000 },
      { nombre: "Lechuga (3 personas)", precio: 3000 },
    ],
  },
];

/** 18000 → "$18.000" (puntos de mil, como se escribe en Colombia). */
export function formatoPrecio(precio: number) {
  return `$${precio.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}

/**
 * Los títulos grandes van con la fuente Triumph, que no tiene tildes ni ñ.
 * Para esos títulos se muestra el texto sin tildes (y se deja el texto con
 * tildes para lectores de pantalla), así no aparece una letra de otra fuente.
 */
export function sinTildes(texto: string) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "");
}
