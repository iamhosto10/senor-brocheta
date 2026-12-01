import {defineField, defineType} from 'sanity'

const urlHttps = (Rule: any) =>
  Rule.required().uri({scheme: ['https']}).error('Debe empezar por https://')

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Datos de contacto y enlaces',
  type: 'document',
  fields: [
    defineField({
      name: 'whatsappUrl',
      title: 'Enlace de WhatsApp',
      description: 'Formato: https://wa.me/573171361324 (código del país + número, sin + ni espacios).',
      type: 'url',
      validation: urlHttps,
    }),
    defineField({
      name: 'instagramUrl',
      title: 'Perfil de Instagram',
      description: 'Ejemplo: https://www.instagram.com/sr.brocheta/',
      type: 'url',
      validation: urlHttps,
    }),
    defineField({
      name: 'rappiUrl',
      title: 'Enlace de Rappi',
      description: 'Página del restaurante en Rappi, a donde llevan los botones "Pedir por Rappi".',
      type: 'url',
      validation: urlHttps,
    }),
    defineField({
      name: 'telefono',
      title: 'Teléfono (como se muestra)',
      description: 'Se muestra en el pie de página. Ejemplo: +57 317 136 1324',
      type: 'string',
      validation: (Rule) => Rule.required().max(30),
    }),
    defineField({
      name: 'email',
      title: 'Correo de contacto',
      type: 'string',
      validation: (Rule) =>
        Rule.required().regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, {name: 'correo'}).error('Escribe un correo válido'),
    }),
  ],
  preview: {prepare: () => ({title: 'Datos de contacto y enlaces'})},
})
