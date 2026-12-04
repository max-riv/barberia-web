/**
 * Galería pública de cortes de pelo.
 *
 * Las fotos todavía no existen: `HAIRCUTS` arranca vacío y se rellenará a
 * medida que se copien imágenes a `public/images/cortes/`.
 */

/** Un corte de pelo mostrado en la galería. */
export type Haircut = {
  /** Ruta pública de la imagen (ej. `"/images/cortes/corte-1.webp"`). */
  src: string;
  /** Título corto en español (ej. `"Degradado clásico"`). */
  title: string;
  /** Descripción opcional, una sola línea. */
  description?: string;
};

/**
 * Lista de cortes para la galería. Vacía por ahora.
 *
 * Para añadir un corte:
 * 1. Copia la imagen a `public/images/cortes/` (WebP recomendado).
 * 2. Añade aquí un objeto con la forma `{ src, title, description? }`,
 *    por ejemplo:
 *
 *    ```ts
 *    { src: "/images/cortes/corte-1.webp", title: "Degradado clásico" },
 *    ```
 */
export const HAIRCUTS: readonly Haircut[] = [];

/**
 * Devuelve como máximo los primeros `count` cortes, para el adelanto de la
 * portada. Es seguro con `count <= 0` (devuelve `[]`).
 */
export function getFeaturedHaircuts(count = 6): Haircut[] {
  if (count <= 0) {
    return [];
  }

  return HAIRCUTS.slice(0, count);
}

/** Indica si hay cortes disponibles en la galería. */
export function hasHaircuts(): boolean {
  return HAIRCUTS.length > 0;
}
