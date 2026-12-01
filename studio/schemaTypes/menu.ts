import {defineArrayMember, defineField, defineType} from 'sanity'
import {campoAlt, campoImagen} from './comun'

export const menu = defineType({
  name: 'menu',
  title: 'Menú',
  type: 'document',
  fields: [
    defineField({
      name: 'categorias',
      title: 'Categorías',
      description:
        'Arrastra las categorías (y los platos dentro de cada una) para cambiar el orden en que aparecen en la página.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'categoria',
          title: 'Categoría',
          fields: [
            defineField({
              name: 'nombre',
              title: 'Nombre de la categoría',
              description: 'Ejemplo: Hamburguesas',
              type: 'string',
              validation: (R) => R.required().max(50),
            }),
            defineField({
              name: 'slug',
              title: 'Enlace interno',
              description:
                'Se genera solo a partir del nombre (botón "Generate"). Una vez publicada la categoría, no lo cambies: es la dirección interna (#hamburguesas) de los botones del menú.',
              type: 'slug',
              options: {source: (_doc: any, ctx: any) => ctx.parent?.nombre, maxLength: 60},
              validation: (R) => R.required(),
            }),
            campoImagen('foto', 'Foto principal', 'Vertical (4:5). Es la foto grande de la sección.', 600),
            campoAlt(),
            defineField({
              name: 'fotoSecundaria',
              title: 'Foto pequeña (opcional)',
              description: 'Foto vertical pequeña que se monta sobre la principal.',
              type: 'image',
              options: {hotspot: true},
            }),
            defineField({
              name: 'fotoSecundariaAlt',
              title: 'Descripción de la foto pequeña',
              type: 'string',
              hidden: ({parent}: any) => !parent?.fotoSecundaria,
              validation: (R) =>
                R.custom((v, ctx: any) =>
                  ctx.parent?.fotoSecundaria && !v ? 'Describe la foto pequeña.' : true,
                ),
            }),
            defineField({
              name: 'platos',
              title: 'Platos',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'plato',
                  title: 'Plato',
                  fields: [
                    defineField({
                      name: 'nombre',
                      title: 'Nombre',
                      type: 'string',
                      validation: (R) => R.required().max(80),
                    }),
                    defineField({
                      name: 'precio',
                      title: 'Precio (COP)',
                      description: 'Solo números, sin puntos ni signo. Ejemplo: 18000',
                      type: 'number',
                      validation: (R) => R.required().integer().min(0).max(1000000),
                    }),
                    defineField({
                      name: 'descripcion',
                      title: 'Descripción (opcional)',
                      description: 'Ingredientes o detalles. En bebidas y adicionales no hace falta.',
                      type: 'text',
                      rows: 3,
                      validation: (R) => R.max(400),
                    }),
                    defineField({
                      name: 'agotado',
                      title: 'Agotado',
                      description: 'Actívalo para mostrar "Agotado" junto al plato sin borrarlo.',
                      type: 'boolean',
                      initialValue: false,
                    }),
                  ],
                  preview: {
                    select: {title: 'nombre', precio: 'precio', agotado: 'agotado'},
                    prepare: ({title, precio, agotado}) => ({
                      title,
                      subtitle: `${precio != null ? '$' + String(precio).replace(/\B(?=(\d{3})+(?!\d))/g, '.') : 'Sin precio'}${agotado ? ' · AGOTADO' : ''}`,
                    }),
                  },
                }),
              ],
              validation: (R) => R.required().min(1),
            }),
          ],
          preview: {
            select: {title: 'nombre', media: 'foto', platos: 'platos'},
            prepare: ({title, media, platos}) => ({
              title,
              media,
              subtitle: `${platos?.length ?? 0} platos`,
            }),
          },
        }),
      ],
      validation: (R) =>
        R.required()
          .min(1)
          .custom((cats: any) => {
            const vistos = new Set<string>()
            for (const c of cats ?? []) {
              const s = c?.slug?.current
              if (!s) continue
              if (vistos.has(s)) return `El enlace interno "${s}" está repetido.`
              vistos.add(s)
            }
            return true
          }),
    }),
  ],
  preview: {prepare: () => ({title: 'Menú'})},
})
