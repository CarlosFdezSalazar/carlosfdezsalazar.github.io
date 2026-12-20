/* Portfolio · script.js — vanilla JS, sin dependencias (GitHub Pages) */
'use strict';
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  // 1. Enlace activo del menú según la sección visible
  const links = new Map($$('.hud nav a').map((a) => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a, id) => id === en.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('section[id]').forEach((s) => io.observe(s));

  // 2. Vídeo de YouTube: miniatura + reproductor al pulsar (si no se puede incrustar, abre YouTube)
  $$('[data-yt]').forEach((a) => {
    const id = new URL(a.href).searchParams.get('v');
    if (!id) return;
    const img = $('img', a);
    const yt = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
    if (img) {
      // Si hay una miniatura propia (atributo src) se usa; si falla o no existe, se usa la de YouTube
      if (img.getAttribute('src')) img.addEventListener('error', () => { img.src = yt; }, { once: true });
      else img.src = yt;
    }
    a.addEventListener('click', (e) => {
      if (!/^https?:$/.test(location.protocol)) return; // en local, YouTube no permite incrustar: abre el enlace
      e.preventDefault();
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
      f.title = a.getAttribute('aria-label') || 'Vídeo';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      a.replaceWith(f);
    });
  });

  // 3. Año del pie de página
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
