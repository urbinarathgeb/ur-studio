// The Verb Project: el inicio, elegir cómo jugar, una jugada en el tablero y el marcador.
const FORMS = {
  be: ['was', 'been'],
  begin: ['began', 'begun'],
  bring: ['brought'],
  build: ['built'],
  buy: ['bought'],
  catch: ['caught'],
  choose: ['chose', 'chosen'],
  come: ['came', 'come'],
  do: ['did', 'done'],
  drink: ['drank', 'drunk'],
  drive: ['drove', 'driven'],
  eat: ['ate', 'eaten'],
  fall: ['fell', 'fallen'],
  feel: ['felt'],
  find: ['found'],
  fly: ['flew', 'flown'],
  forget: ['forgot', 'forgotten'],
  get: ['got'],
  give: ['gave', 'given'],
  go: ['went', 'gone'],
  have: ['had'],
  hear: ['heard'],
  keep: ['kept'],
  know: ['knew', 'known'],
  leave: ['left'],
  lose: ['lost'],
  make: ['made'],
  meet: ['met'],
  pay: ['paid'],
  run: ['ran', 'run'],
  say: ['said'],
  see: ['saw', 'seen'],
  sell: ['sold'],
  send: ['sent'],
  sing: ['sang', 'sung'],
  sit: ['sat'],
  sleep: ['slept'],
  speak: ['spoke', 'spoken'],
  spend: ['spent'],
  stand: ['stood'],
  swim: ['swam', 'swum'],
  take: ['took', 'taken'],
  teach: ['taught'],
  tell: ['told'],
  think: ['thought'],
  understand: ['understood'],
  wear: ['wore', 'worn'],
  win: ['won'],
  write: ['wrote', 'written'],
};

const startBoard = async (page) => {
  await page.getByRole('button', { name: 'Jugar' }).click();
  await page.waitForTimeout(700);
  await page.locator('button').last().click();
  await page.waitForTimeout(4600); // la cuenta regresiva
};
// Una jugada que sí calza: el primer presente que el diccionario sabe resolver con lo que hay en pantalla.
const findMatch = async (page) => {
  const columns = await page.evaluate(() => {
    const cells = [...document.querySelectorAll('button.verb-cell')];
    const xs = [...new Set(cells.map((c) => Math.round(c.getBoundingClientRect().x / 50)))].sort(
      (a, b) => a - b,
    );
    return cells.map((c, i) => ({
      i,
      col: xs.indexOf(Math.round(c.getBoundingClientRect().x / 50)),
      word: c.querySelector('*')?.textContent?.trim() || c.textContent.trim(),
    }));
  });
  const cells = page.locator('button.verb-cell');
  for (const present of columns.filter((c) => c.col === 0)) {
    const verb = Object.keys(FORMS).find((v) => present.word.startsWith(v));
    if (!verb) continue;
    const [past, participle = past] = FORMS[verb];
    const p = columns.find((c) => c.col === 1 && c.word === past);
    const q = columns.find((c) => c.col === 2 && c.word === participle);
    if (p && q) return [cells.nth(present.i), cells.nth(p.i), cells.nth(q.i)];
  }
  throw new Error('No encontré una jugada en el tablero');
};
const playMatch = async (page, snap, [a, b, c]) => {
  await snap();
  for (const cell of [a, b, c]) {
    await cell.click();
    await page.waitForTimeout(160);
    await snap();
  }
};

const shots = (mobile) => [
  { name: 'home', move: 'pull', zoom: mobile ? 1.7 : 2.2, run: async (page) => page.locator('h1') },
  {
    name: 'modes',
    move: 'pan',
    zoom: mobile ? 1.6 : 2,
    run: async (page) => {
      await page.getByRole('button', { name: 'Jugar' }).click();
      await page.waitForTimeout(700);
      return [page.getByRole('button', { name: /Contrarreloj/ }), page.locator('button').last()];
    },
  },
  {
    name: 'board',
    move: 'pan',
    zoom: mobile ? 1.5 : 1.8,
    run: async (page) => {
      await startBoard(page);
      const match = await findMatch(page);
      return [match[0], match[2], ...match];
    },
    sequence: async (page, snap, targets) => playMatch(page, snap, targets.slice(2)),
  },
  {
    name: 'score',
    move: 'punch',
    zoom: mobile ? 1.8 : 2.6,
    run: async (page) => {
      await startBoard(page);
      for (const cell of await findMatch(page)) {
        await cell.click();
        await page.waitForTimeout(160);
      }
      await page.waitForTimeout(500);
      return page.locator('.hud-slot').nth(1);
    },
  },
  {
    name: 'how',
    move: 'punch',
    zoom: mobile ? 1.7 : 2.2,
    run: async (page) => {
      await page.getByRole('button', { name: '¿Cómo se juega?' }).click();
      await page.waitForTimeout(800);
      const heading = page.getByRole('heading', { name: 'Las tres formas de jugar' });
      await heading.evaluate((e) => e.scrollIntoView({ block: 'center' }));
      await page.waitForTimeout(300);
      return heading;
    },
  },
];

export default {
  url: 'https://theverbproject.vercel.app',
  variants: {
    // Loop del hero: un solo momento que prueba la palabra, sin barridos (se repite en el sitio).
    hero: {
      viewport: { width: 1440, height: 640 },
      video: { width: 1600, height: 712 },
      focus: { x: 0.5, y: 0.5 },
      loop: true,
      shot: 3.4,
      shots: [
        // open: entras y juegas, sin cuenta.
        {
          name: 'hero-loop',
          move: 'punch',
          zoom: 2.2,
          run: async (page) => page.getByRole('button', { name: 'Jugar' }),
        },
      ],
    },
    // El sitio es una columna angosta: se captura más chico para que el plano general no quede vacío.
    escritorio: {
      viewport: { width: 1000, height: 893 },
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
