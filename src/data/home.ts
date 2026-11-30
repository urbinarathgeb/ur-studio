// Contenido del home. Fuente: pestaña Textos del documento del proyecto.
// Lo pendiente va entre corchetes.

export type AccentColor = 'blue' | 'yellow' | 'orange' | 'pink';

export interface Service {
  id: string;
  name: string;
  color: AccentColor;
  word: string;
  phrase: string;
  summary: string;
  note: string;
  fromPrice: string;
}

export const services: Service[] = [
  {
    id: 'new-sites',
    name: 'Sitios nuevos',
    color: 'blue',
    word: 'online',
    phrase: 'Tu negocio, en internet.',
    summary:
      'Un sitio claro, rápido en el celular y fácil de encontrar en Google, para que quien te busca te encuentre y te escriba.',
    note: 'listo en 2 a 3 semanas',
    fromPrice: '$350.000',
  },
  {
    id: 'redesigns',
    name: 'Rediseños',
    color: 'yellow',
    word: 'visible',
    phrase: 'Que te vean y te entiendan.',
    summary:
      'Tomo tu web actual y la ordeno: menos texto que nadie lee, más razones para escribirte. Tu dominio se mantiene.',
    note: 'sin partir de cero',
    fromPrice: '$300.000',
  },
  {
    id: 'self-managed',
    name: 'Autoadministrables',
    color: 'orange',
    word: 'in control',
    phrase: 'Los cambios los haces tú.',
    summary:
      'Un panel simple para cambiar textos, fotos y servicios sin depender de nadie. Te explico cómo usarlo.',
    note: 'sin llamar a nadie',
    fromPrice: '$650.000',
  },
  {
    id: 'custom',
    name: 'A medida',
    color: 'pink',
    word: 'growing',
    phrase: 'Tu negocio, más ordenado.',
    summary:
      'Sistemas chicos para procesos concretos: pedidos, producción, protocolos. Hechos para cómo trabajas tú.',
    note: 'empezamos chico',
    fromPrice: '$900.000',
  },
];

// Configuración que viene de las variables de entorno (ver .env.example).
export const isPreview = import.meta.env.PUBLIC_PREVIEW === 'true';
const whatsappNumber = (import.meta.env.PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, '');

// Sin número, wa.me abre WhatsApp y deja elegir el contacto.
export const whatsappUrl = (text: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

export const serviceMessage = (serviceName: string) =>
  `Hola Javier, vengo de tu sitio. Me interesa: ${serviceName}.`;

export const hero = {
  promise: 'Te envío la cotización exacta en 24 horas.',
  whatsapp: 'Escríbeme por WhatsApp',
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
}

export interface OwnProject {
  id: string;
  name: string;
  /** Lo que resuelve, en una frase: es el titular de la fila. */
  headline: string;
  url?: string;
  /** Nota al margen en grafito, solo si hace falta. */
  note?: string;
}

export const projects = {
  title: 'Sitios que ya están funcionando',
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
      },
    ] satisfies ClientProject[],
  },
  own: {
    title: 'Del estudio',
    note: 'Nacieron para resolver problemas reales y probar ideas. Muestran lo que puedo construir para tu negocio.',
    linkLabel: 'Ver sitio',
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
      },
      {
        id: 'the-verb-project',
        name: 'The Verb Project',
        headline: 'Los verbos irregulares del inglés, como juego y no como lista.',
        url: 'https://theverbproject.vercel.app',
      },
    ] satisfies OwnProject[],
  },
};

export interface ProcessStep {
  title: string;
  description: string;
  /** Momento B: la promesa genérica que se tacha y la nota que firma la propia. */
  revision?: { replaced: string; note: string; tilt: number };
}

export const processSection = {
  title: 'De la primera conversación a tu web en línea',
  steps: [
    {
      title: 'Conversamos.',
      description: 'Me cuentas tu negocio y qué necesitas, por WhatsApp o en una llamada.',
    },
    {
      title: 'Propuesta, en 24 horas.',
      description: 'Te envío el alcance, el plazo y un precio cerrado.',
      revision: {
        replaced: 'en unos días',
        note: '↑ esto lo cumplo, de lunes a viernes',
        tilt: -3,
      },
    },
    {
      title: 'Diseño y desarrollo, 2 a 3 semanas.',
      description: 'Ves avances y me das tu opinión. Te explico cada decisión.',
    },
    {
      title: 'Lanzamiento.',
      description: 'Tu web queda en línea, a tu nombre, y te enseño a usarla.',
    },
    {
      title: '30 días de ajustes incluidos.',
      description: 'Si algo no quedó como esperabas, lo arreglamos.',
      revision: { replaced: 'garantía', note: '↑ sin letra chica', tilt: 2 },
    },
  ] satisfies ProcessStep[],
};

export const studioSection = {
  title: 'El estudio',
  intro: 'Soy Javier Urbina Rathgeb, diseñador y desarrollador web.',
  /** "you are" va marcado en el componente como inglés. */
  nameBefore: 'UR son mis apellidos. En inglés suena a',
  nameEnglish: 'you are',
  nameAfter: ', tú. Las dos cosas, en dos letras.',
  promise:
    'Trabajas directo con quien diseña y construye tu sitio, de principio a fin. Sin intermediarios y sin letra chica.',
};

export interface Question {
  question: string;
  answer: string;
}

export const faqSection = {
  title: 'Lo que todos preguntan',
  items: [
    {
      question: '¿Cuánto cuesta?',
      answer:
        'Depende de cuántas secciones necesitas y si quieres administrarlo tú. Los precios parten en $300.000. Cuéntame tu proyecto y te envío una cotización exacta en 24 horas, sin compromiso.',
    },
    {
      question: '¿Cuánto demora?',
      answer:
        'La mayoría de los sitios están listos en 2 a 3 semanas desde que aprobamos la propuesta.',
    },
    {
      question: '¿Puedo editarlo yo?',
      answer:
        'Sí. Con un sitio autoadministrable cambias textos, fotos y servicios desde un panel simple, y te enseño a usarlo.',
    },
    {
      question: '¿De quién es el sitio?',
      answer: 'Tuyo. El dominio y el hosting quedan a tu nombre.',
    },
    {
      question: '¿Qué necesito tener listo?',
      answer:
        'Tu logo, los textos básicos de tu negocio y algunas fotos. Si te falta algo, te ayudo a resolverlo.',
    },
    {
      question: '¿Qué pasa después del lanzamiento?',
      answer:
        'Tienes 30 días de ajustes incluidos. Después eliges: cambios sueltos cuando los necesites o un plan mensual. Sin amarras.',
    },
  ] satisfies Question[],
};

export const closingSection = {
  title: '¿El siguiente eres tú?',
  /** La frase en español pegada a la firma; también es la etiqueta del campo. */
  help: 'Escribe cómo quieres que esté tu negocio y te armo el mensaje.',
  previewLabel: 'Así llega a mi WhatsApp',
  photoAlt: 'Javier Urbina Rathgeb',
  button: 'Enviar por WhatsApp',
  alternative:
    '¿Prefieres escribir con calma? Usa el formulario. Respondo en el día, de lunes a viernes.',
};

/** La palabra va sola y citada, para no mezclar idiomas dentro de la frase. */
export const wordMessage = (word: string) =>
  `Hola Javier, vengo de tu sitio. Mi palabra: “${word}”. ¿Conversamos?`;

export const contactForm = {
  title: '¿Prefieres escribir con calma?',
  intro: 'Usa el formulario. Respondo en el día, de lunes a viernes.',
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
  needOptions: ['Sitio nuevo', 'Rediseño', 'Autoadministrable', 'A medida', 'Otro'],
  submit: 'Enviar mensaje',
  sending: 'Enviando…',
  success: 'Listo, recibí tu mensaje. Te respondo en el día.',
  error: 'No se pudo enviar. Inténtalo de nuevo o escríbeme por WhatsApp.',
  preview: 'Esta es una versión de prueba: el formulario aún no envía. Escríbeme por WhatsApp.',
};

export const footer = {
  credit: 'UR studio, por Javier Urbina Rathgeb. Santiago, Chile.',
  links: '[Correo y redes]',
  agencies: '¿Eres agencia? También trabajo como proveedor.',
  agenciesLink: 'Escríbeme.',
};

export const mobileBar = 'Escríbeme por WhatsApp';

/** Qué opción del formulario corresponde a cada servicio del estuche. */
export const needByService: Record<string, string> = {
  'new-sites': 'Sitio nuevo',
  redesigns: 'Rediseño',
  'self-managed': 'Autoadministrable',
  custom: 'A medida',
};
