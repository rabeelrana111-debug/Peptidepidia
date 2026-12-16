document.addEventListener('DOMContentLoaded', () => {
  const search = document.getElementById('pepSearch');
  const filters = document.querySelectorAll('.pep-filter');
  const cards = document.querySelectorAll('.pep-card');
  const count = document.getElementById('pepCount');
  const noResults = document.getElementById('pepNoResults');
  const grid = document.getElementById('pepGrid');
  let activeFilter = 'all';

  function updateView() {
    const query = search.value.toLowerCase().trim();
    let visible = 0;

    cards.forEach(card => {
      const name = card.dataset.name.toLowerCase();
      const category = card.dataset.category;
      const matchesFilter = activeFilter === 'all' || category === activeFilter;
      const matchesSearch = !query || name.includes(query);

      if (matchesFilter && matchesSearch) {
        card.classList.remove('hidden');
        visible++;
      } else {
        card.classList.add('hidden');
      }
    });

    count.textContent = visible + (visible === 1 ? ' peptide' : ' peptides');
    noResults.style.display = visible === 0 ? 'block' : 'none';
    grid.style.display = visible === 0 ? 'none' : '';
  }

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(f => f.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      updateView();
    });
  });

  search.addEventListener('input', updateView);

  updateView();
});
