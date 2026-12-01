import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes, singletons} from './schemaTypes'

const unico = (S: any, id: string, titulo: string) =>
  S.listItem().title(titulo).id(id).child(S.document().schemaType(id).documentId(id).title(titulo))

export default defineConfig({
  name: 'default',
  title: 'Señor Brocheta',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
  dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Contenido del sitio')
          .items([
            unico(S, 'menu', 'Menú'),
            unico(S, 'paginaInicio', 'Página de inicio'),
            unico(S, 'sedes', 'Sedes'),
            unico(S, 'seccionInstagram', 'Sección de Instagram'),
            unico(S, 'siteSettings', 'Datos de contacto y enlaces'),
          ]),
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({schemaType}) => !singletons.includes(schemaType)),
  },
  document: {
    // Sin "Nuevo", "Duplicar" ni "Eliminar" en los documentos únicos.
    actions: (input, {schemaType}) =>
      singletons.includes(schemaType)
        ? input.filter(({action}) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : input,
  },
})
