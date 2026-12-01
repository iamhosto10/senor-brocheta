import {defineArrayMember, defineField, defineType} from 'sanity'
import {campoAlt, campoImagen} from './comun'

export const sedes = defineType({
  name: 'sedes',
  title: 'Sedes',
  type: 'document',
  fields: [
    defineField({name: 'etiqueta', title: 'Etiqueta del capítulo', type: 'string', validation: (R) => R.max(40)}),
    defineField({name: 'titulo', title: 'Título', type: 'string', validation: (R) => R.required().max(100)}),
    defineField({
      name: 'cierreNegrita',
      title: 'Frase final (en negrita)',
      type: 'string',
      validation: (R) => R.max(80),
    }),
    defineField({name: 'cierreTexto', title: 'Frase final (continuación)', type: 'string', validation: (R) => R.max(160)}),
    defineField({
      name: 'sedes',
      title: 'Sedes',
      description: 'Arrástralas para cambiar el orden. También alimentan el pie de página y los datos para Google.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'sede',
          title: 'Sede',
          fields: [
            defineField({name: 'nombre', title: 'Nombre', description: 'Ejemplo: Sede Dangond', type: 'string', validation: (R) => R.required().max(40)}),
            defineField({
              name: 'lugar',
              title: 'Lugar (opcional)',
              description: 'Línea destacada en dorado, para centros comerciales. Ejemplo: Centro Comercial Mayales · Etapa 1 · Local 34',
              type: 'string',
              validation: (R) => R.max(80),
            }),
            defineField({
              name: 'calle',
              title: 'Dirección corta',
              description: 'Solo calle y número (o centro comercial y local). Se envía a Google.',
              type: 'string',
              validation: (R) => R.required().max(100),
            }),
            defineField({
              name: 'direccion',
              title: 'Dirección completa',
              description: 'Como se lee en la tarjeta. Ejemplo: Calle 16 #19E-85, Valledupar',
              type: 'string',
              validation: (R) => R.required().max(140),
            }),
            defineField({
              name: 'horario',
              title: 'Horario (texto)',
              description: 'Como lo ve el cliente. Ejemplo: 5:00 p. m. a 11:00 p. m.',
              type: 'string',
              validation: (R) => R.required().max(60),
            }),
            defineField({
              name: 'horaAbre',
              title: 'Hora de apertura (para Google)',
              description: 'Formato 24 horas, ejemplo 17:00. Si lo dejas vacío, no se envía el horario a Google.',
              type: 'string',
              validation: (R) => R.regex(/^([01]\d|2[0-3]):[0-5]\d$/, {name: 'HH:MM'}).error('Usa el formato HH:MM, ejemplo 17:00'),
            }),
            defineField({
              name: 'horaCierra',
              title: 'Hora de cierre (para Google)',
              description: 'Formato 24 horas, ejemplo 23:00.',
              type: 'string',
              validation: (R) => R.regex(/^([01]\d|2[0-3]):[0-5]\d$/, {name: 'HH:MM'}).error('Usa el formato HH:MM, ejemplo 23:00'),
            }),
            defineField({name: 'lat', title: 'Latitud', type: 'number', validation: (R) => R.required().min(-90).max(90)}),
            defineField({name: 'lng', title: 'Longitud', type: 'number', validation: (R) => R.required().min(-180).max(180)}),
            defineField({
              name: 'mapsUrl',
              title: 'Enlace de Google Maps',
              type: 'url',
              validation: (R) => R.required().uri({scheme: ['https']}),
            }),
            defineField({
              name: 'pedido',
              title: 'Botón de pedido',
              type: 'string',
              options: {
                list: [
                  {title: 'Pedir por WhatsApp', value: 'whatsapp'},
                  {title: 'Pedir por Rappi', value: 'rappi'},
                ],
                layout: 'radio',
              },
              initialValue: 'whatsapp',
              validation: (R) => R.required(),
            }),
            campoImagen('foto', 'Foto de la sede', 'Vertical (4:5).'),
            campoAlt(),
          ],
          preview: {select: {title: 'nombre', subtitle: 'direccion', media: 'foto'}},
        }),
      ],
      validation: (R) => R.required().min(1).max(6),
    }),
  ],
  preview: {prepare: () => ({title: 'Sedes'})},
})
