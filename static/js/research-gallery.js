(() => {
  function initialiseResearchGalleries() {
    document.querySelectorAll('.research-gallery').forEach((gallery) => {
      if (gallery.dataset.ready === 'true') return;
      gallery.dataset.ready = 'true';

      const slides = Array.from(gallery.querySelectorAll('.research-gallery-slide'));
      const dots = Array.from(gallery.querySelectorAll('.research-gallery-dot'));
      const previous = gallery.querySelector('.research-gallery-prev');
      const next = gallery.querySelector('.research-gallery-next');
      if (slides.length < 2 || !previous || !next) return;

      let current = Math.max(0, slides.findIndex((slide) => slide.classList.contains('is-active')));
      let timer = null;
      const delay = 5000;

      function show(index) {
        current = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => {
          const active = i === current;
          slide.classList.toggle('is-active', active);
          slide.setAttribute('aria-hidden', active ? 'false' : 'true');
        });
        dots.forEach((dot, i) => {
          const active = i === current;
          dot.classList.toggle('is-active', active);
          dot.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      }

      function stop() {
        if (timer !== null) {
          window.clearInterval(timer);
          timer = null;
        }
      }

      function start() {
        stop();
        if (!document.hidden) timer = window.setInterval(() => show(current + 1), delay);
      }

      previous.addEventListener('click', () => { show(current - 1); start(); });
      next.addEventListener('click', () => { show(current + 1); start(); });
      dots.forEach((dot, index) => dot.addEventListener('click', () => { show(index); start(); }));
      gallery.addEventListener('mouseenter', stop);
      gallery.addEventListener('mouseleave', start);
      gallery.addEventListener('focusin', stop);
      gallery.addEventListener('focusout', (event) => {
        if (!gallery.contains(event.relatedTarget)) start();
      });
      document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());

      show(current);
      start();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialiseResearchGalleries);
  } else {
    initialiseResearchGalleries();
  }
})();
