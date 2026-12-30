// Formulario /cuentame: las preguntas que Javier manda por WhatsApp antes de cotizar.
// El cotizador (herramienta privada, fuera de este repo) lee el correo por los rótulos (mail) y las
// opciones: si cambia uno de esos textos, hay que cambiarlo también allá.
import { reach } from './home';

export interface IntakeOption {
  id: string;
  label: string;
}

/** Rótulo de cada respuesta en el correo; van sin tildes para que lleguen siempre igual. */
export const mail = {
  business: 'A que se dedica',
  reasons: 'Lo buscan para',
  starting: 'Recien parte',
  audience: 'Quienes lo buscan',
  goals: 'Quiere que la gente',
  main: 'Lo mas importante',
  goalOther: 'Quiere que la gente detalle',
  channels: 'Por donde lo contactan',
  offer: 'Que vende',
  products: 'Productos',
  basket: 'Cada compra lleva',
  sales: 'Le compran',
  orders: 'Pedidos a distancia',
  listed: 'Tiene planilla',
  needs: 'Necesita controlar',
  found: 'Llegaron por',
  asked: 'Le preguntaron',
  askedOther: 'Le preguntaron detalle',
  notDo: 'No hace',
  types: 'Tipos de producto',
  priced: 'Puede mostrar precios',
  web: 'Web hoy',
  changed: 'Ultimo cambio',
  ready: 'Tiene listo',
  budget: 'Presupuesto',
  name: 'Nombre',
  contact: 'Contacto',
  link: 'Link para mirar',
  notes: 'Algo mas',
} as const;

export const options = {
  audience: [
    { id: 'same', label: 'Más o menos las mismas personas' },
    { id: 'different', label: 'Públicos distintos' },
  ],
  // Lo que la gente hace en la web. Lo que necesita saber antes de decidirse va en «asked».
  goals: [
    { id: 'contact', label: 'Que me contacte' },
    { id: 'quote', label: 'Que me pida una cotización' },
    { id: 'book', label: 'Que agende una hora' },
    { id: 'buy', label: 'Que compre' },
    { id: 'visit', label: 'Que venga a mi local' },
    { id: 'join', label: 'Que se inscriba o done' },
    { id: 'other', label: 'Otra cosa' },
  ],
  channels: [
    { id: 'whatsapp', label: 'WhatsApp' },
    { id: 'form', label: 'Un formulario que llega a mi correo' },
    { id: 'phone', label: 'Teléfono' },
  ],
  // Decide cómo conviene vender: con precio fijo, cotizando cada pedido o pagando en el momento.
  offer: [
    { id: 'fixed', label: 'Productos con precio fijo' },
    { id: 'depends', label: 'Productos con precio según el pedido' },
    { id: 'service', label: 'Horas, cursos o entradas' },
  ],
  products: [
    { id: 'few', label: '1 a 5' },
    { id: 'mid', label: '6 a 30' },
    { id: 'many', label: '31 a 200' },
    { id: 'huge', label: 'Más de 200' },
  ],
  basket: [
    { id: 'one', label: 'Un solo producto' },
    { id: 'several', label: 'Varios productos distintos' },
  ],
  // Una tienda conviene cuando ya le compran a distancia: lo que vende en su local no cuenta.
  sales: [
    { id: 'local', label: 'En mi local' },
    { id: 'remote', label: 'Por mensaje o teléfono' },
    { id: 'web', label: 'En una web o app' },
    { id: 'none', label: 'Todavía no vendo' },
  ],
  listed: [
    { id: 'yes', label: 'Sí' },
    { id: 'no', label: 'No' },
  ],
  orders: [
    { id: 'none', label: 'Ninguno' },
    { id: 'some', label: '1 a 10' },
    { id: 'lots', label: 'Más de 10' },
  ],
  needs: [
    { id: 'stock', label: 'Stock' },
    { id: 'shipping', label: 'Despachos' },
    { id: 'accounts', label: 'Cuentas de cliente' },
  ],
  found: [
    { id: 'referral', label: 'Por recomendación' },
    { id: 'social', label: 'Por Instagram u otra red' },
    { id: 'google', label: 'Buscando en Google' },
    { id: 'local', label: 'Pasaron por mi local' },
    { id: 'other', label: 'De otra forma' },
  ],
  asked: [
    { id: 'fit', label: 'Si hago lo que necesitan' },
    { id: 'items', label: 'Qué productos tengo' },
    { id: 'work', label: 'Fotos o trabajos anteriores' },
    { id: 'price', label: 'Precios' },
    { id: 'hours', label: 'Horarios o disponibilidad' },
    { id: 'place', label: 'Dónde estoy' },
    { id: 'how', label: 'Quién soy o cómo trabajo' },
  ],
  types: [
    { id: 'few', label: '1 a 5' },
    { id: 'mid', label: '6 a 30' },
    { id: 'many', label: 'Más de 30' },
  ],
  priced: [
    { id: 'yes', label: 'Sí' },
    { id: 'no', label: 'No, dependen de cada pedido' },
  ],
  web: [
    { id: 'none', label: 'No tengo' },
    { id: 'weak', label: 'Sí, pero no me sirve como está' },
    { id: 'heavy', label: 'Sí, y tiene mucho contenido' },
  ],
  changed: [
    { id: 'month', label: 'Este mes' },
    { id: 'year', label: 'Este año' },
    { id: 'unknown', label: 'No me acuerdo' },
  ],
  ready: [
    { id: 'logo', label: 'Logo' },
    { id: 'photos', label: 'Fotos propias' },
    { id: 'none', label: 'Nada todavía' },
  ],
  budget: [
    { id: 'low', label: 'Hasta $450.000' },
    { id: 'mid', label: '$450.000 a $700.000' },
    { id: 'high', label: '$700.000 a $1.100.000' },
    { id: 'top', label: 'Más de $1.100.000' },
    { id: 'unknown', label: 'Todavía no sé' },
  ],
} satisfies Record<string, IntakeOption[]>;

export const intake = {
  title: 'Cuéntame de lo tuyo',
  lead: 'Son 2 minutos. Con tus respuestas te preparo una cotización exacta en 24 horas hábiles.',
  privacy: 'Uso tus respuestas solo para preparar tu cotización.',
  required: 'Responde todas las preguntas, salvo las que dicen «opcional».',
  optional: 'opcional',
  subject: 'Respuestas para cotizar',
  business: {
    title: '¿A qué te dedicas?',
    hint: 'Por ejemplo: soy psicóloga, hacemos cerveza, tengo una fundación.',
  },
  reasons: {
    title: '¿Para qué te buscan más?',
    hint: 'Un motivo por línea. Si recién partes, para qué te gustaría que te busquen.',
    starting: 'Recién estoy partiendo',
    audience: '¿Quiénes te buscan por esos motivos?',
  },
  goals: {
    title: '¿Qué quieres que haga la gente al entrar a tu web?',
    hint: 'Elige hasta 3.',
    max: 3,
    missing: 'Elige al menos una.',
    other: '¿Qué cosa? Por ejemplo, conocer tu historia o descargar algo.',
    main: '¿Cuál es la más importante?',
    channels: '¿Por dónde prefieres que te contacten?',
  },
  sell: {
    title: 'Sobre lo que vendes',
    noScript: 'Solo si quieres vender en tu web.',
    offer: '¿Qué vendes, o qué quieres vender?',
    products: '¿Cuántas cosas distintas son?',
    basket: 'Cuando alguien te compra, ¿qué lleva casi siempre?',
    listed: '¿Tienes tus productos y precios en un sistema o planilla?',
    sales: '¿Cómo te compran hoy?',
    orders: '¿Cuántos pedidos recibiste así el último mes, sin contar los del local?',
    needs: '¿Necesitas que la web controle algo de esto?',
  },
  last: {
    title: 'Piensa en las últimas 3 personas que te compraron o te contactaron',
    titleStarting: 'Piensa en las primeras personas que te van a contactar',
    noScript: 'Si recién partes, responde lo que crees que va a pasar.',
    found: '¿Cómo llegaron a ti?',
    asked: '¿Qué te preguntaron?',
    askedStarting: '¿Qué crees que te van a preguntar?',
    missing: 'Elige al menos una, o escribe otra pregunta.',
    askedOther: '¿Alguna otra pregunta?',
    notDo: '¿Qué cosas no haces, aunque te las pidan?',
    types: '¿Cuántos tipos de producto tienes?',
    priced: '¿Podrías mostrar tus precios en la web?',
  },
  web: { title: '¿Tienes web hoy?' },
  changed: {
    title: '¿Cuándo fue la última vez que cambiaste tus precios, tus horarios o lo que ofreces?',
  },
  ready: { title: '¿Qué tienes listo?', hint: 'Los textos no te los pido: los escribo yo.' },
  budget: {
    title: '¿Tienes un presupuesto en mente?',
    hint: 'Me sirve para proponerte por dónde partir, no para subir el precio.',
  },
  reply: {
    title: 'Para responderte',
    name: 'Tu nombre',
    contact: 'WhatsApp o correo',
    link: 'Tu Instagram, web o ficha de Google',
    notes: '¿Algo más que deba saber? Una fecha, un detalle o una duda.',
  },
  submit: 'Enviar respuestas',
  sending: 'Enviando…',
  success: {
    title: 'Listo, me llegaron tus respuestas',
    text: 'Las reviso y te escribo con la cotización en 24 horas hábiles. Si te acuerdas de algo más, mándamelo por WhatsApp.',
  },
  error: 'No se pudo enviar, pero no perdiste nada: mándame tus respuestas por WhatsApp.',
  preview:
    'Esta es una versión de prueba y no envía correos. Puedes mandarme tus respuestas por WhatsApp.',
  whatsapp: 'Mandarlas por WhatsApp',
  whatsappLead: 'Hola Javier, estas son mis respuestas para la cotización.',
  email: reach.email,
};
