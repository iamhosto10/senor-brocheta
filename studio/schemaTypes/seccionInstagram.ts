import {defineArrayMember, defineField, defineType} from 'sanity'

export const seccionInstagram = defineType({
  name: 'seccionInstagram',
  title: 'Sección de Instagram',
  type: 'document',
  fields: [
    defineField({
      name: 'etiqueta',
      title: 'Etiqueta pequeña',
      description: 'Texto chico sobre el título. Ejemplo: @sr.brocheta',
      type: 'string',
      validation: (Rule) => Rule.max(40),
    }),
    defineField({
      name: 'titulo',
      title: 'Título',
      description:
        'Se muestra con la letra Triumph: usa solo letras a–z, números y , . ! ? (las tildes, la ñ y ¿ ¡ no existen en esa fuente).',
      type: 'string',
      validation: (Rule) => Rule.required().max(40),
    }),
    defineField({
      name: 'descripcion',
      title: 'Texto debajo del título',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.max(140),
    }),
    defineField({
      name: 'textoBoton',
      title: 'Texto del botón final',
      type: 'string',
      validation: (Rule) => Rule.max(40),
    }),
    defineField({
      name: 'posts',
      title: 'Publicaciones',
      description:
        'Arrástralas para cambiar el orden. La grilla es de 3 columnas: lo ideal es un múltiplo de 3 (3, 6, 9…).',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'post',
          title: 'Publicación',
          fields: [
            defineField({
              name: 'titulo',
              title: 'Título',
              description: 'Describe el video. Se usa como texto alternativo de la imagen.',
              type: 'string',
              validation: (Rule) => Rule.required().max(120),
            }),
            defineField({
              name: 'portada',
              title: 'Portada',
              description:
                'Imagen vertical (proporción 4:5, por ejemplo 1080×1350). Usa el punto de enfoque para elegir qué no se corta.',
              type: 'image',
              options: {hotspot: true},
              validation: (Rule) =>
                Rule.required().custom(async (value, ctx) => {
                  const ref = (value as any)?.asset?._ref
                  if (!ref) return true
                  const m = /-(\d+)x(\d+)-/.exec(ref)
                  if (m && Number(m[1]) < 400) return 'La imagen es muy pequeña: usa al menos 400 px de ancho.'
                  return true
                }),
            }),
            defineField({
              name: 'enlace',
              title: 'Enlace de la publicación',
              description: 'Dirección del reel o post en Instagram (https://www.instagram.com/reel/…)',
              type: 'url',
              validation: (Rule) =>
                Rule.required()
                  .uri({scheme: ['https']})
                  .custom((v) => (!v || /instagram\.com\//.test(v) ? true : 'Debe ser un enlace de instagram.com')),
            }),
          ],
          preview: {
            select: {title: 'titulo', media: 'portada'},
          },
        }),
      ],
      validation: (Rule) => Rule.required().min(3).max(12),
    }),
  ],
  preview: {prepare: () => ({title: 'Sección de Instagram'})},
})
