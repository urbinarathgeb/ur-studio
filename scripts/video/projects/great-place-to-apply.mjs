// Great Place To Apply: buscar una empresa, cómo funciona, las mejor evaluadas y escribir tu experiencia.
const at = async (page, locator, block = 'center') => {
  await locator.evaluate((e, b) => e.scrollIntoView({ block: b }), block);
  await page.waitForTimeout(600);
};
const hover = async (page, locator) => {
  const b = await locator.boundingBox();
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await page.waitForTimeout(450);
};

const shots = (mobile) => [
  // Del titular al buscador.
  {
    name: 'hero',
    move: 'pan',
    zoom: mobile ? 1.6 : 2.2,
    run: async (page) => [page.locator('h1'), page.getByPlaceholder('Buscar empresa...').last()],
  },
  // Escribiendo una empresa en el buscador.
  {
    name: 'search',
    move: 'punch',
    zoom: mobile ? 1.7 : 2.6,
    typing: 'Universidad',
    run: async (page) => page.getByPlaceholder('Buscar empresa...').last(),
  },
  // Recorre las tres ideas, de las reviews anónimas a postular con confianza.
  {
    name: 'features',
    move: 'pan',
    zoom: mobile ? 1.6 : 2.4,
    run: async (page) => {
      const first = page.getByRole('heading', { name: 'Reviews anónimas' });
      await at(page, first);
      // En móvil las ideas van una bajo otra: el paneo llega a la segunda, que sí entra en el cuadro.
      const last = mobile ? 'Quienes lo vivieron lo cuentan' : 'Postula con más confianza';
      return [first, page.getByRole('heading', { name: last })];
    },
  },
  // Abre pegado a una empresa y se abre a las mejor evaluadas.
  {
    name: 'companies',
    move: 'pull',
    zoom: mobile ? 1.7 : 2.4,
    run: async (page) => {
      const title = page.getByRole('heading', { name: 'Empresas Top' });
      await at(page, title, 'start');
      const card = page.locator('a', { hasText: 'Aguas Araucanía' }).first();
      if (!mobile) await hover(page, card);
      return card;
    },
  },
  {
    name: 'review',
    move: 'punch',
    zoom: mobile ? 1.7 : 2.4,
    run: async (page) => {
      const cta = page.getByRole('link', { name: 'Escribir mi experiencia' });
      await at(page, cta);
      if (!mobile) await hover(page, cta);
      return cta;
    },
  },
];

export default {
  url: 'https://greatplacetoapply.vercel.app',
  variants: {
    // Loop del hero: un solo momento que prueba la palabra, sin barridos (se repite en el sitio).
    hero: {
      viewport: { width: 1440, height: 640 },
      video: { width: 1600, height: 712 },
      focus: { x: 0.5, y: 0.5 },
      loop: true,
      shot: 3.4,
      shots: [
        // visible: alguien busca y encuentra.
        {
          name: 'hero-loop',
          move: 'punch',
          zoom: 2.4,
          typing: 'Universidad',
          run: async (page) => page.getByPlaceholder('Buscar empresa...').last(),
        },
      ],
    },
    escritorio: {
      viewport: { width: 1440, height: 1290 },
      video: { width: 1120, height: 1000 },
      focus: { x: 0.56, y: 0.4 },
      shots: shots(false),
    },
    movil: {
      viewport: { width: 390, height: 875 },
      video: { width: 390, height: 700 },
      focus: { x: 0.5, y: 0.5 },
      fit: 0.78,
      inset: 0.8,
      mobile: true,
      shots: shots(true),
    },
  },
};
