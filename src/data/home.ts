// Contenido del home. Fuente: pestaña Textos del documento del proyecto.
// Lo pendiente va entre corchetes.

export interface Service {
  id: string;
  /** Cómo lo diría el cliente: con esto elige en Servicios. */
  situation: string;
  name: string;
  phrase: string;
  summary: string;
  /** Responde una objeción; no repite el resumen. */
  note: string;
  fromPrice: string;
  time: string;
}

// Todo es a medida: "a medida" es la promesa de todos, no un servicio. Fuente: pestaña Oferta.
export const services: Service[] = [
  {
    id: 'landing',
    situation: 'Necesito algo simple para partir',
    name: 'Landing',
    phrase: 'Una página que te presenta y te trae mensajes.',
    summary:
      'Una página con un solo objetivo: que te escriban, agenden o te compren. Cuenta qué haces y por qué elegirte. Los textos los escribo yo.',
    note: 'textos incluidos',
    fromPrice: '$350.000',
    time: '1 a 2 semanas',
  },
  {
    id: 'site',
    // Landing y sitio se distinguen por cuánto hay que mostrar, no por tener o no web.
    situation: 'Quiero mostrar todo lo que hago',
    name: 'Sitio',
    // En celulares bajos el resumen no cabe: la frase sola tiene que marcar la diferencia con la landing.
    phrase: 'Varias páginas, una para cada cosa que haces.',
    summary:
      'Tus servicios, tus trabajos y cómo llegar. Diseñado para tu marca, no sacado de una plantilla, y fácil de encontrar en Google.',
    note: 'dominio y hosting a tu nombre',
    fromPrice: '$650.000',
    time: '3 a 4 semanas',
  },
  {
    id: 'redesign',
    situation: 'Tengo web, pero nadie me escribe',
    name: 'Rediseño',
    phrase: 'Que te vean y te entiendan.',
    summary:
      'Repienso tu web desde cero: qué dice, cómo se ordena y cómo se ve, para que más gente te escriba. Tu dominio se mantiene.',
    note: 'da igual si hoy está en Wix o WordPress',
    fromPrice: '$650.000',
    time: '3 a 4 semanas',
  },
  {
    id: 'store',
    situation: 'Quiero vender por internet',
    name: 'Sitio con tienda',
    phrase: 'Tu catálogo, a un mensaje de venderse.',
    summary:
      'Hasta 30 productos con su precio. La gente arma su pedido, te llega en un solo mensaje y cobras cuando lo confirmas.',
    note: 'sin mensualidad de plataforma',
    fromPrice: '$1.000.000',
    time: '4 a 6 semanas',
  },
];

/** Lo que vale para los cuatro servicios: una sola nota bajo la lista, fuera de las respuestas.
 *  En el celular va la versión corta, y con una respuesta abierta quedan solo las condiciones. */
export const serviceExtras = {
  terms: 'Todos son precio final con boleta e incluyen 30 días de ajustes.',
  addOns:
    'Puedes sumarles un panel para hacer los cambios tú (+\u00a0$250.000) o algo especial, como reservas, un cotizador o pago en línea.',
  termsShort: 'Precio final con boleta y 30 días de ajustes.',
  addOnsShort:
    'Puedes sumar un panel para editarlo tú (+\u00a0$250.000), reservas o pago en línea.',
};

/** Las palabras de la firma en el hero, cada una con su frase en español pegada. */
export const heroWords = [
  { word: 'online', phrase: 'Tu negocio, en internet.' },
  { word: 'visible', phrase: 'Que te vean y te entiendan.' },
  { word: 'in control', phrase: 'Los cambios los haces tú.' },
  { word: 'growing', phrase: 'Tu catálogo, a un mensaje de venderse.' },
];

// Configuración que viene de las variables de entorno (ver .env.example).
export const isPreview = import.meta.env.PUBLIC_PREVIEW === 'true';
const whatsappNumber = (import.meta.env.PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, '');

// Sin número, wa.me abre WhatsApp y deja elegir el contacto.
export const whatsappUrl = (text: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

/** Todos los mensajes de WhatsApp parten igual, así sé que vienen del sitio. */
export const siteMessage = (...parts: string[]) =>
  ['Hola Javier, vengo de tu sitio.', ...parts.filter(Boolean)].join(' ');

export const hero = {
  /** Qué hago y para quién: fijo bajo la frase de la firma, en tinta (el segundo nivel). */
  what: 'Sitios web para pymes y emprendedores de todo Chile.',
  /** Cómo trabajo, en gris; la promesa de la cotización cierra la misma frase. */
  intro:
    'Sin intermediarios: hablas directo con quien los diseña y los hace, por WhatsApp o videollamada.',
  promise: 'Te envío la cotización exacta en 24 horas.',
  whatsapp: 'Escríbeme por WhatsApp',
  /** Quien llega decidido escribe directo, sin pasar por las escenas. Neutro: sirve tenga o no
      web; su situación la cuenta en el chat. */
  message: siteMessage('¿Conversamos?'),
  projects: 'Ver proyectos',
};

export const nav = [
  { href: '#projects', label: 'Proyectos' },
  { href: '#studio', label: 'El estudio' },
  { href: '#contact', label: 'Contacto' },
];

export interface ClientProject {
  id: string;
  name: string;
  /** Lo que cambió para el cliente: es el titular del proyecto. */
  headline: string;
  description: string;
  imageAlt: string;
  url?: string;
  /** Destacado: aparece en la escena Proyectos de la home. El resto, solo en todos los proyectos. */
  featured?: boolean;
  /** Tiene sus grabaciones en public/proyectos (<id>-escritorio y <id>-movil, en .mp4 y .jpg).
      Sin grabaciones no se muestra en ninguna parte, para que no quede un marcador a la vista. */
  recorded?: boolean;
}

export interface OwnProject {
  id: string;
  name: string;
  /** Lo que resuelve, en una frase: es el titular de la fila. */
  headline: string;
  url?: string;
  /** Nota al margen en grafito, solo si hace falta. */
  note?: string;
  /** Destacado: aparece en la escena Proyectos de la home. El resto, solo en todos los proyectos. */
  featured?: boolean;
  /** Tiene sus grabaciones en public/proyectos (<id>-escritorio y <id>-movil, en .mp4 y .jpg).
      Sin grabaciones no se muestra en ninguna parte, para que no quede un marcador a la vista. */
  recorded?: boolean;
}

export const projects = {
  title: 'Sitios que ya están funcionando',
  allLabel: 'Todos los proyectos',
  clients: {
    title: 'Con clientes',
    items: [
      {
        id: 'dar',
        name: 'DAR Ingeniería',
        headline: 'Ahora cambian su web ellos mismos, sin llamar a nadie.',
        description:
          'Sitio autoadministrable para una empresa de ingeniería: una página clara para presentar sus servicios y recibir contactos, que ellos mismos actualizan.',
        imageAlt: '[captura de DAR Ingeniería]',
        url: 'https://daringenieria.cl',
        featured: true,
        recorded: true,
      },
    ] satisfies ClientProject[],
  },
  own: {
    title: 'Del estudio',
    note: 'Nacieron para resolver problemas reales y probar ideas. Muestran lo que puedo construir para tu negocio.',
    linkLabel: 'Ver sitio',
    // Cervecerías: falta confirmar que se pueda mostrar. CutLog: faltan su frase y sus grabaciones.
    // Quedan ocultos hasta tener grabaciones (recorded).
    items: [
      {
        id: 'brewery-protocols',
        name: 'Protocolos para cervecerías',
        headline: 'Los protocolos de la cervecería salieron de las planillas sueltas.',
      },
      {
        id: 'cutlog',
        name: 'CutLog',
        headline: '[Qué cambió con CutLog, en una frase.]',
      },
      {
        id: 'great-place-to-apply',
        name: 'Great Place To Apply',
        headline: 'Para saber cómo te tratan en una postulación, antes de postular.',
        url: 'https://greatplacetoapply.vercel.app',
        note: '↑ no prendió, pero está completa y funciona',
        recorded: true,
      },
      {
        id: 'the-verb-project',
        name: 'The Verb Project',
        headline: 'Los verbos irregulares del inglés, como juego y no como lista.',
        url: 'https://theverbproject.vercel.app',
        featured: true,
        recorded: true,
      },
    ] satisfies OwnProject[],
  },
  /** Cierre de todos los proyectos: que la página no termine sin salida. */
  close: {
    title: '¿Y el tuyo?',
    text: `Cuéntame qué necesitas. ${hero.promise}`,
    whatsapp: hero.whatsapp,
    message: siteMessage('Vi tus proyectos.', '¿Conversamos?'),
    prices: 'Ver precios',
  },
};

export interface ProcessStep {
  title: string;
  description: string;
  /** Hito que se ve siempre sobre el recorrido: cuándo pasa algo que importa (tiempo o pago). */
  milestone?: string;
  /** Palabra corta para la línea en el celular, donde no cabe el título. */
  short: string;
}

export const processSection = {
  title: 'De la primera conversación a tu web en línea',
  /** Quién está detrás: aquí se lee como garantía, no como presentación. */
  lead: 'Cada paso lo hago yo, Javier Urbina. Sin intermediarios ni pasar de mano en mano.',
  next: 'Siguiente paso',
  steps: [
    {
      title: 'Conversamos.',
      short: 'Charla',
      milestone: 'sin costo',
      description: 'Me cuentas tu negocio y qué necesitas, por WhatsApp o en una llamada.',
    },
    {
      title: 'Presupuesto, en 24 horas.',
      short: 'Precio',
      description:
        'Te envío lo que entendí de tu negocio, qué incluye, el plazo y un precio cerrado. Sin diseño todavía: eso parte cuando dices que sí.',
      milestone: '24 h',
    },
    {
      title: 'Diseño y desarrollo, en el plazo acordado.',
      short: 'Diseño',
      milestone: 'pagas 50 %',
      description: 'Con el 50 % parto. Ves avances y me das tu opinión. Te explico cada decisión.',
    },
    {
      title: 'Lanzamiento.',
      short: 'Entrega',
      milestone: 'pagas 50 %',
      description:
        'Pagas la segunda mitad, tu web queda en línea, a tu nombre, y te enseño a usarla.',
    },
    {
      title: '30 días de ajustes incluidos.',
      short: 'Ajustes',
      description: 'Si algo no quedó como esperabas, lo arreglamos.',
      milestone: '30 días',
    },
  ] satisfies ProcessStep[],
};

/** Dónde trabajo y mi correo, en una línea al final de Contacto y de /proyectos. */
export const reach = {
  place: 'Trabajo desde Santiago, para todo Chile.',
  /** Reenvía a la casilla de Javier con ImprovMX. Vacío, la línea dice solo el lugar. */
  email: 'hola@urstudio.cl',
  emailLead: 'Mi correo es',
};

export const closingSection = {
  title: '¿El siguiente eres tú?',
  /** La frase en español pegada a la firma; también es la etiqueta del campo. */
  help: '¿Cómo quieres que esté tu negocio? Si quieres, escribe una palabra, como online o visible, y la sumo al mensaje.',
  previewLabel: 'Así llega a mi WhatsApp',
  photoAlt: 'Javier Urbina Rathgeb',
  button: 'Enviar por WhatsApp',
  alternative:
    '¿Prefieres escribir con calma? Usa el formulario. Respondo en el día, de lunes a viernes.',
};

/** El mensaje de Contacto es genérico; la palabra es opcional y va sola y citada, para no mezclar
    idiomas dentro de la frase. La situación solo va en el botón de cada respuesta de Servicios. */
export const wordMessage = (word = '') =>
  siteMessage(word && `Mi palabra: “${word}”.`, '¿Conversamos?');

/** Clave de sessionStorage con la última situación tocada en Servicios ({ id }): preselecciona
    "¿Qué necesitas?" en el formulario de Contacto. */
export const situationKey = 'ur:situation';

export const contactForm = {
  title: '¿Prefieres escribir con calma?',
  intro: 'Usa el formulario. Respondo en el día, de lunes a viernes.',
  /** Agencias: segunda línea de negocio, discreta. */
  agencies:
    '¿Eres agencia y necesitas quien construya tus diseños? También trabajo así. Escríbeme.',
  endpoint: 'https://api.web3forms.com/submit',
  // Clave de Web3Forms (pública por diseño). [Pendiente: se carga en Vercel.]
  accessKey: import.meta.env.PUBLIC_WEB3FORMS_KEY ?? '',
  subject: 'Nuevo mensaje desde urstudio',
  fields: {
    name: 'Nombre',
    contact: 'Correo o WhatsApp',
    need: '¿Qué necesitas?',
    message: 'Cuéntame un poco',
  },
  needOptions: ['Landing', 'Sitio', 'Rediseño', 'Sitio con tienda', 'Otro'],
  submit: 'Enviar mensaje',
  sending: 'Enviando…',
  success: 'Listo, recibí tu mensaje. Te respondo en el día.',
  error: 'No se pudo enviar. Inténtalo de nuevo o escríbeme por WhatsApp.',
  preview: 'Esta es una versión de prueba: el formulario aún no envía. Escríbeme por WhatsApp.',
};
