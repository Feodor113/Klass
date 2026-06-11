const IMAGE_EXT = /\.(jpe?g|png|gif|webp|avif)$/i;

let config = {};
let albumsData = [];
let currentPhotos = [];
let currentIndex = 0;

async function loadData() {
  const [cfg, data] = await Promise.all([
    fetch('config.json').then(r => r.json()),
    fetch('data/albums.json').then(r => r.json()),
  ]);
  config = cfg;
  albumsData = data.albums;
}

function applyConfig() {
  document.title = `${config.className} — Архив`;
  document.getElementById('className').textContent = config.className;
  document.getElementById('subtitle').textContent = config.subtitle;
  document.getElementById('year').textContent = config.year;
  document.getElementById('youtubeLabel').textContent = config.youtubeLabel;
  document.getElementById('youtubeBtn').href = config.youtubeUrl;
}

function photoPath(albumId, filename) {
  return `photos/${albumId}/${encodeURIComponent(filename)}`;
}

function renderAlbums() {
  const grid = document.getElementById('albumsGrid');
  grid.innerHTML = albumsData.map(album => {
    const photos = album.photos || [];
    const cover = photos.length
      ? `<img src="${photoPath(album.id, photos[0])}" alt="${album.title}" loading="lazy">`
      : `<div class="album-card__placeholder">📷</div>`;
    const count = photos.length
      ? `<span class="album-card__count">${photos.length} фото</span>`
      : '';
    const desc = album.description
      ? `<p class="album-card__desc">${album.description}</p>`
      : '';

    return `
      <article class="album-card" data-id="${album.id}">
        <div class="album-card__cover">
          ${cover}
          ${count}
        </div>
        <div class="album-card__body">
          <h3 class="album-card__title">${album.title}</h3>
          ${desc}
        </div>
      </article>`;
  }).join('');

  grid.querySelectorAll('.album-card').forEach(card => {
    card.addEventListener('click', () => openAlbum(card.dataset.id));
  });
}

function openAlbum(id) {
  const album = albumsData.find(a => a.id === id);
  if (!album) return;

  document.getElementById('modalTitle').textContent = album.title;
  document.getElementById('modalDesc').textContent = album.description || '';
  const grid = document.getElementById('modalGrid');
  const photos = album.photos || [];

  if (!photos.length) {
    grid.innerHTML = '<p class="modal__empty">Пока нет фотографий — скоро добавим!</p>';
  } else {
    grid.innerHTML = photos.map((file, i) => `
      <button class="modal__thumb" data-index="${i}">
        <img src="${photoPath(album.id, file)}" alt="" loading="lazy">
      </button>
    `).join('');

    grid.querySelectorAll('.modal__thumb').forEach(btn => {
      btn.addEventListener('click', () => {
        currentPhotos = photos.map(f => photoPath(album.id, f));
        openLightbox(+btn.dataset.index);
      });
    });
  }

  document.getElementById('albumModal').hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('albumModal').hidden = true;
  document.body.style.overflow = '';
}

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  document.getElementById('lightbox').hidden = false;
}

function closeLightbox() {
  document.getElementById('lightbox').hidden = true;
}

function updateLightbox() {
  document.getElementById('lbImg').src = currentPhotos[currentIndex];
  document.getElementById('lbCounter').textContent =
    `${currentIndex + 1} / ${currentPhotos.length}`;
}

function navLightbox(dir) {
  currentIndex = (currentIndex + dir + currentPhotos.length) % currentPhotos.length;
  updateLightbox();
}

function setupEvents() {
  document.querySelectorAll('[data-close]').forEach(el => {
    el.addEventListener('click', () => {
      closeModal();
      closeLightbox();
    });
  });

  document.getElementById('lbPrev').addEventListener('click', e => {
    e.stopPropagation();
    navLightbox(-1);
  });
  document.getElementById('lbNext').addEventListener('click', e => {
    e.stopPropagation();
    navLightbox(1);
  });

  document.addEventListener('keydown', e => {
    const lb = document.getElementById('lightbox');
    if (!lb.hidden) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navLightbox(-1);
      if (e.key === 'ArrowRight') navLightbox(1);
      return;
    }
    const modal = document.getElementById('albumModal');
    if (!modal.hidden && e.key === 'Escape') closeModal();
  });

  let touchStartX = 0;
  const lb = document.getElementById('lightbox');
  lb.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 50) navLightbox(diff > 0 ? -1 : 1);
  });
}

async function init() {
  await loadData();
  applyConfig();
  renderAlbums();
  setupEvents();
}

init();
