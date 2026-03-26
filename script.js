const data = [
  { id: 1, type: 'logo', title: 'Brand Mark Suite', image: 'https://images.unsplash.com/photo-1593642634443-44adaa06623a?&auto=format&fit=crop&w=1400&q=80' },
  { id: 2, type: 'poster', title: 'Cinematic Event Poster', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?&auto=format&fit=crop&w=1400&q=80' },
  { id: 3, type: 'social', title: 'Social Media Carousel', image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?&auto=format&fit=crop&w=1400&q=80' },
  { id: 4, type: 'branding', title: 'Corporate Identity Set', image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?&auto=format&fit=crop&w=1400&q=80' },
  { id: 5, type: 'logo', title: 'Neon Logo Exploration', image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?&auto=format&fit=crop&w=1400&q=80' },
  { id: 6, type: 'poster', title: 'Seasonal Promo Banner', image: 'https://images.unsplash.com/photo-1481277542470-605612bd2d61?&auto=format&fit=crop&w=1400&q=80' },
  { id: 7, type: 'social', title: 'Story Post Collection', image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?&auto=format&fit=crop&w=1400&q=80' },
  { id: 8, type: 'branding', title: 'Product Launch Identity', image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?&auto=format&fit=crop&w=1400&q=80' }
];

const portfolioGrid = document.getElementById('portfolio-grid');
const filters = document.querySelectorAll('.filter');
const loader = document.getElementById('loader');
const loaderCount = document.getElementById('loader-count');
const previewOverlay = document.getElementById('preview-overlay');
const previewImage = document.getElementById('preview-image');
const previewCaption = document.getElementById('preview-caption');
const closePreview = document.getElementById('close-preview');
const navLinks = document.querySelectorAll('.nav-items a');
const cursor = document.getElementById('custom-cursor');

function appendPortfolio(items) {
  portfolioGrid.innerHTML = '';
  items.forEach(item => {
    const card = document.createElement('article');
    card.className = 'portfolio-item';
    card.setAttribute('data-category', item.type);
    card.innerHTML = `
      <div class="portfolio-content">
        <h3>${item.title}</h3>
        <small>${item.type.toUpperCase()}</small>
      </div>
    `;
    card.style.backgroundImage = `url('${item.image}')`;
    card.style.backgroundSize = 'cover';
    card.style.backgroundPosition = 'center';

    card.addEventListener('click', () => {
      previewImage.src = item.image;
      previewCaption.textContent = `${item.title} · ${item.type}`;
      previewOverlay.classList.add('active');
      previewOverlay.setAttribute('aria-hidden', 'false');
    });

    portfolioGrid.appendChild(card);
  });
}

function filterPortfolio(filter) {
  const active = document.querySelector('.filter.active');
  if (active) active.classList.remove('active');
  filter.classList.add('active');

  const category = filter.getAttribute('data-filter');
  const items = category === 'all' ? data : data.filter(i => i.type === category);

  portfolioGrid.classList.add('in-transition');
  setTimeout(() => {
    appendPortfolio(items);
    portfolioGrid.classList.remove('in-transition');
  }, 200);
}

filters.forEach(button => {
  button.addEventListener('click', () => filterPortfolio(button));
});

function runLoader() {
  let progress = 0;
  const t = setInterval(() => {
    progress += Math.ceil(Math.random() * 6);
    if (progress >= 100) {
      progress = 100;
      loaderCount.textContent = progress;
      clearInterval(t);
      setTimeout(() => {
        loader.classList.add('loaded');
        loader.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        loader.style.opacity = 0;
        loader.style.transform = 'scale(1.02)';
        document.body.style.overflow = 'auto';
        setTimeout(() => loader.style.display = 'none', 850);
      }, 300);
      return;
    }
    loaderCount.textContent = progress;
  }, 40);
}

function closePreviewOverlay() {
  previewOverlay.classList.remove('active');
  previewOverlay.setAttribute('aria-hidden', 'true');
  previewImage.src = '';
}

closePreview.addEventListener('click', closePreviewOverlay);
previewOverlay.addEventListener('click', (ev) => {
  if (ev.target === previewOverlay) closePreviewOverlay();
});

document.addEventListener('keyup', ev => {
  if (ev.key === 'Escape') closePreviewOverlay();
});

const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const scroll = window.pageYOffset;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const width = (scroll / height) * 100;
  progressBar.style.width = `${width}%`;

  document.querySelectorAll('section').forEach(section => {
    const top = section.offsetTop - 90;
    const bottom = top + section.offsetHeight;
    if (scroll >= top && scroll < bottom) {
      const id = section.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
});

window.addEventListener('mousemove', (event) => {
  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;
});

document.querySelectorAll('a, .filter, .btn-primary, .portfolio-item, .contact-btn, .close-preview').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '44px';
    cursor.style.height = '44px';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '24px';
    cursor.style.height = '24px';
  });
});

function animateBars() {
  document.querySelectorAll('.progress-line span').forEach((bar, idx) => {
    setTimeout(() => {
      bar.style.width = `${bar.dataset.progress}%`;
    }, 200 + idx * 120);
  });
}

function createParticles() {
  const container = document.getElementById('particle-bg');
  const count = 50;
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('div');
    dot.className = 'particle';
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${Math.random() * 100}%`;
    dot.style.width = `${2 + Math.random() * 3}px`;
    dot.style.height = dot.style.width;
    dot.style.opacity = 0.35 + Math.random() * 0.65;
    dot.style.animationDuration = `${10 + Math.random() * 16}s`;
    dot.style.animationDelay = `${-Math.random() * 20}s`;
    container.appendChild(dot);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  document.body.style.overflow = 'hidden';
  appendPortfolio(data);
  runLoader();
  createParticles();
  animateBars();
  filterPortfolio(document.querySelector('.filter[data-filter="all"]'));
});
