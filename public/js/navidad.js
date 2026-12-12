/**
 * Adorno navideño del banner: trineo de Santa cruzando + árbol con luces.
 * Animaciones Lottie (ver /anim/LICENCIAS.txt). Se carga después de que la
 * página terminó, para no frenar la tienda, y se omite si el usuario pidió
 * "reducir movimiento".
 */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var banner = document.querySelector('.hero-banner');
  if (!banner) return;

  var css = document.createElement('style');
  css.textContent =
    '.nav-deco{position:absolute;pointer-events:none;z-index:8;user-select:none}' +
    '#nav-trineo{top:-34px;left:-460px;width:min(440px,74vw);aspect-ratio:4/3;' +
      'animation:nav-cruce 42s linear 3s infinite;will-change:transform}' +
    '#nav-arbol{left:6px;bottom:4px;width:min(200px,24vw);aspect-ratio:1/1;' +
      'filter:drop-shadow(0 4px 8px rgba(0,0,0,.45))}' +
    '@keyframes nav-cruce{0%{transform:translate(0,0)}' +
      '8%{transform:translate(calc(var(--cruce)*.28),-14px)}' +
      '16%{transform:translate(calc(var(--cruce)*.56),6px)}' +
      '24%{transform:translate(calc(var(--cruce)*.8),-10px)}' +
      '30%,100%{transform:translate(var(--cruce),0)}}';
  document.head.appendChild(css);

  function crear(id, ruta, loop) {
    var el = document.createElement('div');
    el.id = id;
    el.className = 'nav-deco';
    el.setAttribute('aria-hidden', 'true');
    banner.appendChild(el);
    return window.lottie.loadAnimation({
      container: el, renderer: 'svg', loop: loop, autoplay: true, path: ruta,
      rendererSettings: { preserveAspectRatio: 'xMidYMid meet' }
    });
  }

  function iniciar() {
    banner.style.setProperty('--cruce', (banner.clientWidth + 960) + 'px');
    window.addEventListener('resize', function () {
      banner.style.setProperty('--cruce', (banner.clientWidth + 960) + 'px');
    });
    crear('nav-arbol', '/anim/arbol.json', true);
    crear('nav-trineo', '/anim/trineo.json', true);
  }

  window.addEventListener('load', function () {
    setTimeout(function () {
      var s = document.createElement('script');
      s.src = '/js/lottie_light.min.js';
      s.onload = iniciar;
      document.head.appendChild(s);
    }, 800);
  });
})();
