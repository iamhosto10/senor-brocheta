// Queries de GROQ con proyección explícita (solo lo que se pinta).
// Los documentos únicos tienen _id fijo: "siteSettings" y "seccionInstagram".

export const SITE_SETTINGS_QUERY = /* groq */ `
  *[_id == "siteSettings"][0]{
    whatsappUrl, instagramUrl, rappiUrl, telefono, email
  }`;

export const SECCION_INSTAGRAM_QUERY = /* groq */ `
  *[_id == "seccionInstagram"][0]{
    etiqueta, titulo, descripcion, textoBoton,
    "posts": posts[defined(portada.asset)]{
      _key, titulo, enlace,
      portada{ ..., "lqip": asset->metadata.lqip }
    }
  }`;

export const PAGINA_INICIO_QUERY = /* groq */ `
  *[_id == "paginaInicio"][0]{
    heroEtiqueta, heroLinea1, heroLinea2, heroSubtitulo,
    favoritosEtiqueta, favoritosTitulo, favoritosTexto,
    "favoritosPlatos": favoritosPlatos[defined(foto.asset)]{ _key, nombre, alt, foto },
    historiaEtiqueta, historiaTitulo, historiaTexto,
    historiaFotoGrande, historiaFotoGrandeAlt, historiaFotoMesa, historiaFotoMesaAlt,
    quesoFrase, quesoEtiqueta, salsaFrase, salsaEtiqueta,
    armaEtiqueta, armaTitulo1, armaTitulo2,
    "armaPasos": armaPasos[]{ _key, titulo, texto },
    "galeriaFotos": galeriaFotos[defined(foto.asset)]{ _key, alt, pie, foto },
    espaciosEtiqueta, espaciosTitulo, espaciosTexto, espaciosFraseVideo, espaciosLlamado,
    "espaciosDestacados": espaciosDestacados[]{ _key, icono, titulo, texto },
    "espaciosFotos": espaciosFotos[defined(foto.asset)]{ _key, alt, titulo, foto },
    domiciliosEtiqueta, domiciliosTitulo, domiciliosDescripcion, pieLema
  }`;

export const SEDES_QUERY = /* groq */ `
  *[_id == "sedes"][0]{
    etiqueta, titulo, cierreNegrita, cierreTexto,
    "sedes": sedes[defined(foto.asset)]{
      _key, nombre, lugar, calle, direccion, horario, horaAbre, horaCierra,
      lat, lng, mapsUrl, pedido, alt,
      foto{ ..., "lqip": asset->metadata.lqip }
    }
  }`;

export const MENU_QUERY = /* groq */ `
  *[_id == "menu"][0]{
    "categorias": categorias[defined(slug.current) && defined(foto.asset)]{
      _key, nombre, "slug": slug.current, alt, fotoSecundariaAlt,
      foto{ ..., "lqip": asset->metadata.lqip },
      fotoSecundaria{ ..., "lqip": asset->metadata.lqip },
      "platos": platos[defined(nombre) && defined(precio)]{
        _key, nombre, precio, descripcion, "agotado": coalesce(agotado, false)
      }
    }
  }`;
