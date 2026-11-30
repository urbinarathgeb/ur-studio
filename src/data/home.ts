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
