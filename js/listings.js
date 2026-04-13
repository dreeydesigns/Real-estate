(function () {
  const grid = document.querySelector('[data-listings-grid]');
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll('[data-card]'));
  const countEl = document.querySelector('[data-results-count]');
  const sortSelect = document.querySelector('[data-sort]');
  const clearBtn = document.querySelector('[data-clear-filters]');
  const drawer = document.querySelector('[data-filter-drawer]');
  const drawerToggle = document.querySelector('[data-filter-toggle]');
  const drawerClose = document.querySelector('[data-filter-close]');

  function getCheckedValues(name) {
    return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map(
      (el) => el.value
    );
  }

  function parsePriceRange(range) {
    if (!range || range === 'any') return null;
    const parts = range.split('-').map(Number);
    return { min: parts[0], max: parts[1] };
  }

  function matchesFilters(card) {
    const typeFilters = getCheckedValues('type');
    const locationFilters = getCheckedValues('location');
    const titleFilters = getCheckedValues('title');
    const statusFilters = getCheckedValues('status');
    const bedFilters = getCheckedValues('beds');
    const priceRange = parsePriceRange(document.querySelector('[name="price"]:checked')?.value);

    const cardType = card.dataset.type;
    const cardLocation = card.dataset.location;
    const cardTitle = card.dataset.title;
    const cardStatus = card.dataset.status;
    const cardBeds = card.dataset.beds;
    const cardPrice = Number(card.dataset.price);

    if (typeFilters.length && !typeFilters.includes(cardType)) return false;
    if (locationFilters.length && !locationFilters.includes(cardLocation)) return false;
    if (titleFilters.length && !titleFilters.includes(cardTitle)) return false;
    if (statusFilters.length && !statusFilters.includes(cardStatus)) return false;
    if (bedFilters.length && !bedFilters.includes(cardBeds)) return false;

    if (priceRange) {
      if (cardPrice < priceRange.min || cardPrice > priceRange.max) return false;
    }

    return true;
  }

  function updateCount(visibleCount) {
    if (countEl) {
      countEl.textContent = `${visibleCount} properties found`;
    }
  }

  function applyFilters() {
    let visibleCount = 0;
    cards.forEach((card) => {
      if (matchesFilters(card)) {
        card.style.display = '';
        visibleCount += 1;
      } else {
        card.style.display = 'none';
      }
    });
    updateCount(visibleCount);
  }

  function applySort() {
    if (!sortSelect) return;
    const mode = sortSelect.value;
    const sorted = [...cards].sort((a, b) => {
      const priceA = Number(a.dataset.price);
      const priceB = Number(b.dataset.price);
      const dateA = Number(a.dataset.new);
      const dateB = Number(b.dataset.new);

      if (mode === 'price-asc') return priceA - priceB;
      if (mode === 'price-desc') return priceB - priceA;
      if (mode === 'newest') return dateB - dateA;
      return 0;
    });

    sorted.forEach((card) => grid.appendChild(card));
  }

  function resetFilters() {
    document.querySelectorAll('input[type="checkbox"], input[type="radio"]').forEach((el) => {
      if (el.name === 'price') {
        el.checked = el.value === 'any';
      } else {
        el.checked = false;
      }
    });
    applyFilters();
  }

  document.querySelectorAll('.filter-panel input').forEach((input) => {
    input.addEventListener('change', applyFilters);
  });

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      applySort();
      applyFilters();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', resetFilters);
  }

  if (drawerToggle && drawer) {
    drawerToggle.addEventListener('click', () => {
      drawer.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }

  if (drawerClose && drawer) {
    drawerClose.addEventListener('click', () => {
      drawer.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  applySort();
  applyFilters();
})();
