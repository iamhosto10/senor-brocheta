import {seccionInstagram} from './seccionInstagram'
import {siteSettings} from './siteSettings'

export const schemaTypes = [siteSettings, seccionInstagram]

/** Documentos únicos: tienen _id fijo y no se pueden crear ni borrar desde el Studio. */
export const singletons = ['siteSettings', 'seccionInstagram']
