// === MENÚ HAMBURGUESA ===
const hamburger = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');

function toggleMenu() {
    const expanded = navMenu.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', expanded);
}

if (hamburger) {
    hamburger.addEventListener('click', toggleMenu);
}

const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });
});

// ELIMINADO: el código del formulario de contacto (contactForm) ya no es necesario.
// Los botones de correo y WhatsApp ahora son enlaces directos en el HTML.

// Ajuste del menú al redimensionar
window.addEventListener('resize', function() {
    if (window.innerWidth > 768 && navMenu) {
        navMenu.classList.remove('active');
        if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
    }
});

/* ===== CARRUSELES HORIZONTALES ===== */
function initCarousels() {
  document.querySelectorAll('.service-grid').forEach(grid => {


    // 1) Envolver el grid para poder pintar los degradados encima
    let wrap = grid.parentElement;
    if (!wrap.classList.contains('carousel-wrap')) {
      wrap = document.createElement('div');
      wrap.className = 'carousel-wrap';
      grid.parentNode.insertBefore(wrap, grid);
      wrap.appendChild(grid);
    }

    // 2) Mostrar/ocultar degradados según la posición
    const update = () => {
      const max = grid.scrollWidth - grid.clientWidth;
      wrap.classList.toggle('has-left',  grid.scrollLeft > 8);
      wrap.classList.toggle('has-right', grid.scrollLeft < max - 8);
    };
        // 3) Puntos indicadores
    const cards = [...grid.children];
    const dotsWrap = document.createElement('div');
    dotsWrap.className = 'carousel-dots';
    wrap.appendChild(dotsWrap);

    cards.forEach((card, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot';
      dot.setAttribute('aria-label', `Ir a la tarjeta ${i + 1}`);
      dot.addEventListener('click', () => {
        card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      });
      dotsWrap.appendChild(dot);
    });

    const syncDots = () => {
      const max = grid.scrollWidth - grid.clientWidth;
      const ratio = max > 0 ? grid.scrollLeft / max : 0;
      const idx = Math.round(ratio * (cards.length - 1));
      dotsWrap.querySelectorAll('.carousel-dot').forEach((d, i) =>
        d.classList.toggle('is-active', i === idx)
      );
    };
    grid.addEventListener('scroll', syncDots, { passive: true });
    syncDots();

    grid.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });
}

initCarousels();   // script.js ya usa defer, el DOM está listo
