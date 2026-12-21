// Mobile menu toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const nav = document.querySelector('.nav');

if (mobileMenuBtn && nav) {
  mobileMenuBtn.addEventListener('click', function() {
    this.classList.toggle('active');
    nav.classList.toggle('open');
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenuBtn.classList.remove('active');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// Search functionality
const searchInput = document.querySelector('.search-input');
const searchBtn = document.querySelector('.search-btn');

const peptides = [
  '5-Amino-1MQ', 'AOD-9604', 'BPC-157', 'Cagrilintide', 'CJC-1295',
  'DSIP', 'Enclomiphene', 'Epitalon', 'FOXO4-DRI', 'GHK-Cu',
  'Glutathione', 'HCG', 'IGF-1 LR3', 'Ipamorelin', 'Kisspeptin',
  'KPV', 'Melanotan', 'MK-677', 'MOTS-c', 'NAD+', 'PT-141',
  'Retatrutide', 'Selank', 'Semaglutide', 'Semax', 'Sermorelin',
  'SS-31', 'TB-500', 'Tesamorelin', 'Thymosin Alpha-1', 'Tirzepatide', 'Zepbound'
];

if (searchInput) {
  searchInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') handleSearch();
  });
}
if (searchBtn) {
  searchBtn.addEventListener('click', handleSearch);
}

function handleSearch() {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) return;

  const match = peptides.find(p => p.toLowerCase().includes(query));
  if (match) {
    const chips = document.querySelectorAll('.dosing-chip');
    for (const chip of chips) {
      if (chip.textContent.toLowerCase().includes(query)) {
        chip.scrollIntoView({ behavior: 'smooth', block: 'center' });
        chip.style.borderColor = 'var(--gold)';
        chip.style.color = 'var(--text-primary)';
        chip.style.background = 'var(--gold-muted)';
        setTimeout(() => {
          chip.style.borderColor = '';
          chip.style.color = '';
          chip.style.background = '';
        }, 3000);
        break;
      }
    }
  } else {
    document.getElementById('dosing').scrollIntoView({ behavior: 'smooth' });
  }
}

// Header scroll effect
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (scrollY > 100) {
    header.style.background = 'rgba(10,10,10,0.98)';
  } else {
    header.style.background = 'rgba(10,10,10,0.92)';
  }
  lastScroll = scrollY;
}, { passive: true });

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
