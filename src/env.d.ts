// Variables de entorno públicas (se configuran en Vercel; ver .env.example).
interface ImportMetaEnv {
  /** "true" en la versión de prueba: el formulario no envía y el sitio no se indexa. */
  readonly PUBLIC_PREVIEW?: string;
  /** Clave de acceso de Web3Forms. Es pública por diseño. */
  readonly PUBLIC_WEB3FORMS_KEY?: string;
  /** Número de WhatsApp Business en formato internacional, sin "+" ni espacios (ej. 56912345678). */
  readonly PUBLIC_WHATSAPP_NUMBER?: string;
  /** URL pública del sitio, para las imágenes al compartir. En Vercel se toma sola. */
  readonly PUBLIC_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
