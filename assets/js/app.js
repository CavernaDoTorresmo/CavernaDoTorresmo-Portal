(() => {
  'use strict';
  // Navegação do portal e acessibilidade do menu móvel.
  const menu = document.getElementById('mobile-menu');
  const shade = document.getElementById('mobile-shade');
  const rail = document.getElementById('side-rail');
  function toggle(open) {
    if (!menu || !rail || !shade) return;
    rail.classList.toggle('rail-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    shade.hidden = !open;
    document.body.classList.toggle('menu-open', open);
  }
  if (menu && rail && shade) {
    menu.addEventListener('click', () => toggle(!rail.classList.contains('rail-open')));
    shade.addEventListener('click', () => toggle(false));
    rail.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggle(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
  }
})();
