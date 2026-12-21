document.addEventListener('DOMContentLoaded', () => {
  const search = document.getElementById('pepSearch');
  const filters = document.querySelectorAll('.pdb-filter');
  const cards = document.querySelectorAll('.pdb-card');
  const countEl = document.getElementById('pepCount');
  const noResults = document.getElementById('pepNoResults');
  let activeFilter = 'all';

  function updateCounts() {
    filters.forEach(btn => {
      const f = btn.dataset.filter;
      if (f === 'all') return;
      const n = document.querySelectorAll(`.pdb-card[data-category="${f}"]`).length;
      const span = btn.querySelector('.pdb-filter-count');
      if (span) span.textContent = n;
    });
  }

  function applyFilters() {
    const q = search.value.toLowerCase().trim();
    let visible = 0;
    let available = 0;

    cards.forEach(card => {
      const cat = card.dataset.category;
      const name = card.dataset.name.toLowerCase();
      const text = card.textContent.toLowerCase();
      const matchFilter = activeFilter === 'all' || cat === activeFilter;
      const matchSearch = !q || name.includes(q) || text.includes(q);
      const show = matchFilter && matchSearch;
      card.classList.toggle('hidden', !show);
      if (show) {
        visible++;
        if (card.dataset.available) available++;
      }
    });

    countEl.innerHTML = `Showing <strong>${visible}</strong> peptide${visible !== 1 ? 's' : ''}`;
    const availEl = document.querySelector('.pdb-available');
    if (availEl) availEl.innerHTML = `<strong>${available}</strong> available to buy`;
    noResults.style.display = visible === 0 ? '' : 'none';
  }

  function activateFilter(filterValue) {
    const matchBtn = [...filters].find(b => b.dataset.filter === filterValue);
    if (matchBtn) {
      filters.forEach(b => b.classList.remove('active'));
      matchBtn.classList.add('active');
      activeFilter = filterValue;
      applyFilters();
      matchBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }

  function applyHashFilter() {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      activateFilter(hash);
    } else {
      activateFilter('all');
    }
  }

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      applyFilters();
    });
  });

  search.addEventListener('input', applyFilters);

  updateCounts();
  applyHashFilter();

  // Listen for hash changes (e.g., back/forward navigation)
  window.addEventListener('hashchange', applyHashFilter);

  // Header scroll
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  // Mobile menu
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const nav = document.querySelector('.nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      menuBtn.classList.toggle('active');
      nav.classList.toggle('open');
    });
  }
});
