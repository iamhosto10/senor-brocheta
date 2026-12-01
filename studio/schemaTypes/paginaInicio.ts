import {defineArrayMember, defineField, defineType} from 'sanity'
import {campoAlt, campoImagen, NOTA_TRIUMPH} from './comun'

const texto = (name: string, title: string, group: string, extra: Record<string, unknown> = {}) =>
  defineField({name, title, group, type: 'string', ...extra})

export const paginaInicio = defineType({
  name: 'paginaInicio',
  title: 'Página de inicio',
  type: 'document',
  groups: [
    {name: 'portada', title: 'Portada', default: true},
    {name: 'favoritos', title: 'Favoritos'},
    {name: 'historia', title: 'Historia'},
    {name: 'frases', title: 'Frases con video'},
    {name: 'arma', title: 'Así se arma'},
    {name: 'galeria', title: 'Galería'},
    {name: 'espacios', title: 'Espacios'},
    {name: 'otros', title: 'Domicilios y pie'},
  ],
  fields: [
    // ── Portada ──
    texto('heroEtiqueta', 'Etiqueta sobre el título', 'portada', {validation: (R: any) => R.required().max(60)}),
    texto('heroLinea1', 'Título, primera línea', 'portada', {
      description: NOTA_TRIUMPH,
      validation: (R: any) => R.required().max(20),
    }),
    texto('heroLinea2', 'Título, segunda línea (en dorado)', 'portada', {
      description: NOTA_TRIUMPH,
      validation: (R: any) => R.required().max(20),
    }),
    texto('heroSubtitulo', 'Frase debajo del título', 'portada', {validation: (R: any) => R.required().max(100)}),

    // ── Favoritos ──
    texto('favoritosEtiqueta', 'Etiqueta del capítulo', 'favoritos', {validation: (R: any) => R.max(40)}),
    texto('favoritosTitulo', 'Título', 'favoritos', {validation: (R: any) => R.required().max(80)}),
    defineField({name: 'favoritosTexto', title: 'Texto', group: 'favoritos', type: 'text', rows: 2, validation: (R) => R.max(200)}),
    defineField({
      name: 'favoritosPlatos',
      title: 'Platos favoritos',
      description: 'Son exactamente 5, en este orden. Para cambiar uno, reemplaza su foto y su nombre.',
      group: 'favoritos',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'plato',
          title: 'Plato',
          fields: [
            defineField({name: 'nombre', title: 'Nombre del plato', type: 'string', validation: (R) => R.required().max(40)}),
            campoImagen('foto', 'Foto', 'Mejor vertical o cuadrada, con el plato centrado.'),
            campoAlt(),
          ],
          preview: {select: {title: 'nombre', media: 'foto'}},
        }),
      ],
      validation: (R) => R.required().length(5),
    }),

    // ── Historia ──
    texto('historiaEtiqueta', 'Etiqueta del capítulo', 'historia', {validation: (R: any) => R.max(40)}),
    defineField({name: 'historiaTitulo', title: 'Título', group: 'historia', type: 'text', rows: 3, validation: (R) => R.required().max(180)}),
    defineField({name: 'historiaTexto', title: 'Texto', group: 'historia', type: 'text', rows: 3, validation: (R) => R.max(300)}),
    {...campoImagen('historiaFotoGrande', 'Foto grande (vertical 4:5)'), group: 'historia'},
    {...campoAlt(), name: 'historiaFotoGrandeAlt', group: 'historia'},
    {...campoImagen('historiaFotoMesa', 'Foto cuadrada'), group: 'historia'},
    {...campoAlt(), name: 'historiaFotoMesaAlt', group: 'historia'},

    // ── Frases con video ──
    texto('quesoFrase', 'Frase del video del queso', 'frases', {description: NOTA_TRIUMPH, validation: (R: any) => R.required().max(30)}),
    texto('quesoEtiqueta', 'Etiqueta pequeña (queso)', 'frases', {validation: (R: any) => R.max(40)}),
    texto('salsaFrase', 'Frase del video de la salsa', 'frases', {description: NOTA_TRIUMPH, validation: (R: any) => R.required().max(40)}),
    texto('salsaEtiqueta', 'Etiqueta pequeña (salsa)', 'frases', {validation: (R: any) => R.max(40)}),

    // ── Así se arma ──
    texto('armaEtiqueta', 'Etiqueta del capítulo', 'arma', {validation: (R: any) => R.max(60)}),
    texto('armaTitulo1', 'Título, primera línea', 'arma', {validation: (R: any) => R.required().max(30)}),
    texto('armaTitulo2', 'Título, segunda línea (en dorado)', 'arma', {validation: (R: any) => R.required().max(30)}),
    defineField({
      name: 'armaPasos',
      title: 'Pasos',
      description:
        'Son 8 pasos, uno por cada momento de la animación. Puedes cambiar sus textos pero no agregar ni quitar pasos.',
      group: 'arma',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'paso',
          title: 'Paso',
          fields: [
            defineField({name: 'titulo', title: 'Título', type: 'string', validation: (R) => R.required().max(30)}),
            defineField({name: 'texto', title: 'Texto', type: 'string', validation: (R) => R.required().max(80)}),
          ],
          preview: {select: {title: 'titulo', subtitle: 'texto'}},
        }),
      ],
      validation: (R) => R.required().length(8),
    }),

    // ── Galería ──
    defineField({
      name: 'galeriaFotos',
      title: 'Fotos de la galería',
      description: 'Arrástralas para cambiar el orden. Se muestran a pantalla completa, una a la vez.',
      group: 'galeria',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'fotoGaleria',
          title: 'Foto',
          fields: [
            campoImagen('foto', 'Foto', undefined, 1000),
            campoAlt(),
            defineField({name: 'pie', title: 'Frase sobre la foto', type: 'string', validation: (R) => R.required().max(50)}),
          ],
          preview: {select: {title: 'pie', media: 'foto'}},
        }),
      ],
      validation: (R) => R.required().min(4).max(14),
    }),

    // ── Espacios ──
    texto('espaciosEtiqueta', 'Etiqueta del capítulo', 'espacios', {validation: (R: any) => R.max(40)}),
    texto('espaciosTitulo', 'Título', 'espacios', {validation: (R: any) => R.required().max(80)}),
    defineField({name: 'espaciosTexto', title: 'Texto', group: 'espacios', type: 'text', rows: 4, validation: (R) => R.max(500)}),
    texto('espaciosFraseVideo', 'Frase sobre el video', 'espacios', {description: NOTA_TRIUMPH, validation: (R: any) => R.required().max(20)}),
    defineField({
      name: 'espaciosDestacados',
      title: 'Destacados',
      description: 'Tarjetas con ícono. Lo ideal son 5 (en pantallas grandes caben 5 en fila).',
      group: 'espacios',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'destacado',
          title: 'Destacado',
          fields: [
            defineField({
              name: 'icono',
              title: 'Ícono',
              type: 'string',
              options: {
                list: [
                  {title: 'Fiesta', value: 'fiesta'},
                  {title: 'Regalo', value: 'regalo'},
                  {title: 'Copo de nieve (climatizado)', value: 'nieve'},
                  {title: 'Escudo (seguridad)', value: 'escudo'},
                  {title: 'Bebé', value: 'bebe'},
                ],
                layout: 'dropdown',
              },
              validation: (R) => R.required(),
            }),
            defineField({name: 'titulo', title: 'Título', type: 'string', validation: (R) => R.required().max(40)}),
            defineField({name: 'texto', title: 'Texto', type: 'text', rows: 3, validation: (R) => R.required().max(160)}),
          ],
          preview: {select: {title: 'titulo', subtitle: 'texto'}},
        }),
      ],
      validation: (R) => R.required().min(3).max(6),
    }),
    defineField({
      name: 'espaciosFotos',
      title: 'Fotos de las zonas',
      description: 'Se abren a pantalla completa al hacer clic.',
      group: 'espacios',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'fotoZona',
          title: 'Zona',
          fields: [
            campoImagen('foto', 'Foto', undefined, 1000),
            campoAlt(),
            defineField({name: 'titulo', title: 'Nombre de la zona', type: 'string', validation: (R) => R.required().max(40)}),
          ],
          preview: {select: {title: 'titulo', media: 'foto'}},
        }),
      ],
      validation: (R) => R.required().min(2).max(8),
    }),
    texto('espaciosLlamado', 'Frase antes del botón de reservar', 'espacios', {validation: (R: any) => R.max(100)}),

    // ── Domicilios y pie ──
    texto('domiciliosEtiqueta', 'Domicilios: etiqueta', 'otros', {validation: (R: any) => R.max(30)}),
    texto('domiciliosTitulo', 'Domicilios: título', 'otros', {description: NOTA_TRIUMPH, validation: (R: any) => R.required().max(40)}),
    defineField({name: 'domiciliosDescripcion', title: 'Domicilios: texto', group: 'otros', type: 'text', rows: 2, validation: (R) => R.max(160)}),
    texto('pieLema', 'Frase del pie de página', 'otros', {validation: (R: any) => R.max(90)}),
  ],
  preview: {prepare: () => ({title: 'Página de inicio'})},
})
