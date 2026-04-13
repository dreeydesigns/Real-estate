(function () {
  const body = document.body;
  body.classList.add('is-loading');

  window.addEventListener('load', function () {
    body.classList.remove('is-loading');
    body.classList.add('is-loaded');
  });

  const revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((item, index) => {
      const delay = item.getAttribute('data-delay');
      if (delay) {
        item.style.transitionDelay = delay;
      } else {
        item.style.transitionDelay = `${index * 80}ms`;
      }
      observer.observe(item);
    });
  }

  const lazyImages = document.querySelectorAll('img.lazy-image');
  lazyImages.forEach((img) => {
    if (img.complete) {
      img.classList.add('is-loaded');
    } else {
      img.addEventListener('load', () => img.classList.add('is-loaded'));
    }
  });
})();
