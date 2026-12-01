import {defineField} from 'sanity'

export const NOTA_TRIUMPH =
  'Se muestra con la letra Triumph: usa solo letras a–z, números y , . ! ? (las tildes, la ñ y ¿ ¡ no existen en esa fuente). Se escribe todo en minúscula.'

/** Imagen con punto de enfoque y mínimo de ancho. */
export const campoImagen = (name: string, title: string, description?: string, minAncho = 800) =>
  defineField({
    name,
    title,
    description,
    type: 'image',
    options: {hotspot: true},
    validation: (Rule) =>
      Rule.required().custom((value) => {
        const ref = (value as any)?.asset?._ref
        if (!ref) return true
        const m = /-(\d+)x(\d+)-/.exec(ref)
        if (m && Number(m[1]) < minAncho) return `La imagen es muy pequeña: usa al menos ${minAncho} px de ancho.`
        return true
      }),
  })

export const campoAlt = (description = 'Describe lo que se ve en la foto (para lectores de pantalla y Google).') =>
  defineField({
    name: 'alt',
    title: 'Descripción de la foto',
    description,
    type: 'string',
    validation: (Rule) => Rule.required().max(160),
  })
