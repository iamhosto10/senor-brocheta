import {paginaInicio} from './paginaInicio'
import {sedes} from './sedes'
import {seccionInstagram} from './seccionInstagram'
import {siteSettings} from './siteSettings'

export const schemaTypes = [paginaInicio, sedes, seccionInstagram, siteSettings]

/** Documentos únicos: tienen _id fijo y no se pueden crear ni borrar desde el Studio. */
export const singletons = ['paginaInicio', 'sedes', 'seccionInstagram', 'siteSettings']
