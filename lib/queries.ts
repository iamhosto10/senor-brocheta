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
