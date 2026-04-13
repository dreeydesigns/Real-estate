(function () {
  const mainImage = document.querySelector('[data-main-image]');
  const thumbs = document.querySelectorAll('[data-thumb]');
  const lightbox = document.querySelector('[data-lightbox]');
  const lightboxImg = document.querySelector('[data-lightbox-img]');
  const lightboxClose = document.querySelector('[data-lightbox-close]');

  if (mainImage && thumbs.length) {
    thumbs.forEach((thumb) => {
      thumb.addEventListener('click', () => {
        const src = thumb.getAttribute('data-full');
        mainImage.src = src;
        thumbs.forEach((t) => t.classList.remove('is-active'));
        thumb.classList.add('is-active');
      });
    });
  }

  if (mainImage && lightbox && lightboxImg) {
    mainImage.addEventListener('click', () => {
      lightboxImg.src = mainImage.src;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  const priceEl = document.querySelector('[data-animate-price]');
  if (priceEl) {
    const finalValue = Number(priceEl.getAttribute('data-animate-price'));
    const duration = 800;
    const start = performance.now();
    const formatter = new Intl.NumberFormat('en-KE');

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const value = Math.floor(finalValue * progress);
      priceEl.textContent = `KES ${formatter.format(value)}`;
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  }
})();
