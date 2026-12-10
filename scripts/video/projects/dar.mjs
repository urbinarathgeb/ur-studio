// DAR Ingeniería: cada toma deja la página en un momento y devuelve el detalle (o los dos detalles de un paneo).
// Los detalles se reparten por la pantalla y los movimientos se alternan, para que el corte no se repita.
const at = async (page, selector, offset = -72) => {
  await page.evaluate(
    ([s, o]) => scrollTo(0, document.querySelector(s).getBoundingClientRect().top + scrollY + o),
    [selector, offset],
  );
  await page.waitForTimeout(700);
};
// El primero de los elementos que está dentro de la pantalla.
const onScreen = async (page, locator) => {
  const { width, height } = page.viewportSize();
  for (let i = 0; i < (await locator.count()); i++) {
    const b = await locator.nth(i).boundingBox();
    if (
      b &&
      b.width > 0 &&
      b.x >= 0 &&
      b.x + b.width <= width &&
      b.y >= 0 &&
      b.y + b.height <= height
    ) {
      return locator.nth(i);
    }
  }
  return locator.first();
};
const hover = async (page, locator) => {
  const b = await locator.boundingBox();
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await page.waitForTimeout(500);
};
const text = (page, scope, t) => onScreen(page, page.locator(scope).getByText(t));

export default {
  url: 'https://daringenieria.cl',
  variants: {
    // Loop del hero: un solo momento que prueba la palabra, sin barridos (se repite en el sitio).
    hero: {
      viewport: { width: 1440, height: 640 },
      video: { width: 1600, height: 712 },
      focus: { x: 0.5, y: 0.5 },
      loop: true,
      shot: 3.4,
      shots: [
        // online: el sitio arriba, del plano general al titular.
        {
          name: 'hero-loop',
          move: 'punch',
          zoom: 2,
          run: async (page) => page.locator('#hero h1'),
        },
      ],
    },
    escritorio: {
      viewport: { width: 1440, height: 1290 },
      // El ">" de la escena mide cerca de 1,12:1 y el titular tapa abajo a la izquierda.
      video: { width: 1120, height: 1000 },
      focus: { x: 0.56, y: 0.4 },
      shots: [
        // Del titular a la escalera, a la derecha.
        {
          name: 'hero',
          move: 'pan',
          zoom: 2.2,
          run: async (page) => [
            page.locator('#hero h1'),
            await onScreen(page, page.locator('#hero img')),
          ],
        },
        // Una tarjeta de la columna derecha, en hover.
        {
          name: 'services',
          move: 'punch',
          zoom: 2.4,
          run: async (page) => {
            await at(page, '#services');
            const card = page.locator('#services a', { hasText: 'Hidráulica y sanitaria' }).first();
            await hover(page, card);
            return card;
          },
        },
        // Abre pegado al proyecto y se abre al carrusel.
        {
          name: 'projects',
          move: 'pull',
          zoom: 3,
          run: async (page) => {
            await at(page, '#projects');
            return text(page, '#projects', 'ECORA – BHP');
          },
        },
        // Recorre los datos, de la norma al control de calidad.
        {
          name: 'about',
          move: 'pan',
          zoom: 2.6,
          run: async (page) => {
            await at(page, '#about-us');
            return [
              await text(page, '#about-us', /NCh433/),
              await text(page, '#about-us', /Rev\. A/),
            ];
          },
        },
        // El nombre escribiéndose.
        {
          name: 'contact',
          move: 'punch',
          zoom: 2.8,
          typing: 'Andrea Soto',
          run: async (page) => {
            await at(page, '#contact', 120);
            return page.locator('#contact input:not([type=hidden]):not([type=checkbox])').first();
          },
        },
      ],
    },
    movil: {
      // Alto, como el cuadro del teléfono. El sitio ocupa el 80 % del ancho (inset) y la cámara nunca acerca
      // más de lo que deja el detalle entero (fit): en móvil los textos van de borde a borde.
      viewport: { width: 390, height: 875 },
      video: { width: 390, height: 700 },
      focus: { x: 0.5, y: 0.5 },
      fit: 0.78,
      inset: 0.8,
      mobile: true,
      shots: [
        { name: 'hero', move: 'pull', zoom: 1.6, run: async (page) => page.locator('#hero h1') },
        {
          name: 'menu',
          move: 'punch',
          zoom: 1.8,
          run: async (page) => {
            await page.locator('header button').last().click();
            await page.waitForTimeout(900);
            return onScreen(page, page.getByRole('link', { name: 'Proyectos', exact: true }));
          },
        },
        // Baja por la tarjeta, del título al enlace.
        {
          name: 'services',
          move: 'pan',
          zoom: 1.5,
          run: async (page) => {
            await at(page, '#services', 120);
            const card = page
              .locator('#services a', { hasText: 'Arquitectura y permisos' })
              .first();
            return [card.getByText('Arquitectura y permisos'), card.getByText(/Ver disciplina/i)];
          },
        },
        {
          name: 'about',
          move: 'punch',
          zoom: 1.6,
          run: async (page) => {
            await at(page, '#about-us', 260);
            return text(page, '#about-us', /BIM 3D/);
          },
        },
        {
          name: 'contact',
          move: 'punch',
          zoom: 1.6,
          typing: 'Andrea Soto',
          run: async (page) => {
            await at(page, '#contact', 120);
            return page.locator('#contact input:not([type=hidden]):not([type=checkbox])').first();
          },
        },
      ],
    },
  },
};
