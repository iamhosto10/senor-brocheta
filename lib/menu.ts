/**
 * Utilidades del menú. Los platos, precios y fotos viven en Sanity (documento
 * "Menú"); la carga inicial está en scripts/semilla/menu.json.
 */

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
