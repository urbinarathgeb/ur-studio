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

// [Número de WhatsApp Business pendiente: sin número, wa.me deja elegir el contacto.]
export const whatsappUrl = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;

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
  title: 'Lo que he construido',
  clients: {
    title: 'Para clientes',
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
    title: 'Proyectos propios',
    note: 'Los proyectos propios los hice para resolver problemas reales y probar ideas. Muestran lo que puedo construir para tu negocio.',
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
