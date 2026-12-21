// Escenario fijo: el scroll elige la escena, la rueda indica dónde estás y navega.
const root = document.documentElement;
const scenes = [...document.querySelectorAll<HTMLElement>('.scene')];
const snaps = [...document.querySelectorAll<HTMLElement>('.snaps span')];
const wheel = document.querySelector<HTMLElement>('.wheel')!;
const hit = wheel.querySelector<HTMLElement>('.hit')!;
const links = [...wheel.querySelectorAll<HTMLAnchorElement>('a')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const mobile = matchMedia('(max-width: 760px)');
// El scroll solo decide a qué escena ir; la transición tiene su propio tiempo,
// igual si llegas con la rueda del mouse, el dedo, el teclado o la rueda de navegación.
const DURATION = 650;
const last = scenes.length - 1;
const clamp = (n: number) => Math.max(0, Math.min(last, n));

let staged = false;
let shown = 0; // escena en pantalla
let anim = 0; // id de la transición en curso (0 = ninguna)

// Las posiciones salen de los puntos de encaje reales (no de innerHeight, que en el
// celular cambia cuando aparece o se esconde la barra del navegador). Uno por escena.
const sceneTop = (i: number) => (staged ? snaps[i] : scenes[i])?.offsetTop ?? 0;
const nearest = () => {
  if (!staged)
    return scenes.reduce((acc, s, j) => (s.offsetTop <= scrollY + innerHeight / 2 ? j : acc), 0);
  let best = 0;
  snaps.forEach((s, j) => {
    if (Math.abs(s.offsetTop - scrollY) < Math.abs((snaps[best]?.offsetTop ?? 0) - scrollY))
      best = j;
  });
  return best;
};

const setWheel = (p: number) => {
  root.style.setProperty('--p', String(p));
  const cur = Math.round(p);
  links.forEach((a, j) => a.setAttribute('aria-current', String(j === cur)));
  root.dataset.scene = scenes[cur]?.id ?? '';
};

function paint(from: number, to: number, r: number, wheelFrom = from) {
  root.dataset.dir = to > from ? 'fwd' : 'back';
  const moving = r > 0 && r < 1;
  scenes.forEach((s, j) => {
    let state = 'off';
    if (!moving) state = j === (r >= 1 ? to : from) ? 'on' : 'off';
    else if (j === from) state = 'under';
    else if (j === to) state = 'over';
    s.dataset.state = state;
    s.style.setProperty('--r', String(r));
  });
  root.style.setProperty('--r', String(r));
  root.style.setProperty('--wipe', moving ? 'visible' : 'hidden');
  // La rueda gira con la transición, directo de una escena a la otra.
  setWheel(wheelFrom + (to - wheelFrom) * r);
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

// Una sola transición, de la escena en pantalla a la destino, aunque haya otras entremedio.
function go(to: number, done?: () => void, wheelFrom = shown) {
  if (to === shown) {
    paint(shown, shown, 0);
    done?.();
    return;
  }
  const from = shown;
  const id = ++anim;
  const t0 = performance.now();
  let started = false;
  const finish = () => {
    if (id !== anim) return;
    anim = 0;
    shown = to;
    paint(from, to, 1, wheelFrom);
    done?.();
    // Si mientras tanto el scroll quedó en otra escena, sigue hacia allá.
    const next = nearest();
    if (next !== shown) go(next);
  };
  const step = (now: number) => {
    started = true;
    if (id !== anim) return;
    const t = Math.min(1, (now - t0) / DURATION);
    paint(from, to, ease(t), wheelFrom);
    if (t < 1) requestAnimationFrame(step);
    else finish();
  };
  requestAnimationFrame(step);
  // Si la pestaña no está pintando cuadros (en segundo plano), termina igual.
  setTimeout(() => !started && finish(), 150);
  setTimeout(finish, DURATION + 250);
}

function jump(i: number, wheelFrom?: number) {
  // Safari de iPhone devuelve un scroll hecho por código a la última escena a la que llegaste
  // con el dedo apenas algo cambia en la página (la transición), y el sitio rebota hacia allá.
  // Sin encaje mientras dura la transición, no tiene a dónde volver; al llegar se activa de nuevo.
  if (staged) root.style.scrollSnapType = 'none';
  scrollTo({ top: sceneTop(i) });
  history.replaceState(null, '', '#' + scenes[i]!.id);
  const focus = () => scenes[i]?.focus({ preventScroll: true });
  if (staged) {
    anim = 0;
    go(
      i,
      () => {
        root.style.scrollSnapType = '';
        focus();
      },
      wheelFrom,
    );
  } else focus();
}

function update() {
  if (dragging) return;
  if (!staged) return setWheel(nearest());
  if (!anim) go(nearest());
}

const setup = () => {
  staged = !reduced.matches;
  root.classList.toggle('staged', staged);
  shown = nearest();
  if (staged) paint(shown, shown, 0);
  else setWheel(shown);
};

document.querySelectorAll<HTMLAnchorElement>('[data-jump]').forEach((a) => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    if (moved) return; // fue un arrastre de la rueda, no un clic
    jump(Number(a.dataset.jump));
  });
});

// La rueda se puede girar: con el dedo hacia los lados en el celular,
// y arrastrando hacia arriba o abajo en escritorio. Al soltar, va a la escena que quedó marcada.
let dragging = false;
let moved = false;
let start = 0;
let startP = 0;
let dragP = 0;
const pxPerStep = () => (mobile.matches ? 110 : 64);
const pos = (e: PointerEvent) => (mobile.matches ? e.clientX : e.clientY);
const down = (e: PointerEvent) => {
  dragging = true;
  moved = false;
  start = pos(e);
  startP = dragP = Number(getComputedStyle(root).getPropertyValue('--p')) || shown;
};
const move = (e: PointerEvent) => {
  if (!dragging) return;
  const d = pos(e) - start;
  if (!moved && Math.abs(d) < 8) return;
  moved = true;
  wheel.classList.add('dragging');
  dragP = Math.max(-0.4, Math.min(last + 0.4, startP - d / pxPerStep()));
  setWheel(dragP);
};
const up = () => {
  if (!dragging) return;
  dragging = false;
  wheel.classList.remove('dragging');
  if (moved) jump(clamp(Math.round(dragP)), dragP);
  // El clic que sigue a un arrastre no debe contar como clic.
  setTimeout(() => (moved = false), 0);
};
for (const el of [hit, ...links]) el.addEventListener('pointerdown', down);
addEventListener('pointermove', move);
addEventListener('pointerup', up);
// Si el navegador se queda con el gesto (deslizar hacia arriba o abajo sobre la rueda en el
// celular), la rueda vuelve a la escena actual sin saltar.
addEventListener('pointercancel', () => {
  if (!dragging) return;
  dragging = false;
  wheel.classList.remove('dragging');
  if (moved) setWheel(shown);
  setTimeout(() => (moved = false), 0);
});
// Rueda del mouse o trackpad sobre la rueda de navegación: avanza o retrocede una escena.
hit.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    if (anim || Math.abs(e.deltaY) < 4) return;
    jump(clamp(shown + Math.sign(e.deltaY)));
  },
  { passive: false },
);

addEventListener('scroll', update, { passive: true });
// Solo si cambia el ancho (girar el teléfono); la barra del navegador cambia el alto y no debe mover nada.
let lastW = innerWidth;
addEventListener('resize', () => {
  if (innerWidth === lastW) return;
  lastW = innerWidth;
  if (staged) scrollTo({ top: sceneTop(shown) });
});
reduced.addEventListener('change', setup);
setup();
// Entrar con un enlace directo (#contacto) cae en su escena.
const first = scenes.findIndex((s) => '#' + s.id === location.hash);
if (first > 0) {
  scrollTo({ top: sceneTop(first) });
  shown = first;
  if (staged) paint(first, first, 0);
  else setWheel(first);
}
export {};
