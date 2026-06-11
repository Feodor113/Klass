/**
 * Сканирует папки photos/ и обновляет data/albums.json
 * Запуск: node scripts/update-albums.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PHOTOS_DIR = path.join(ROOT, 'photos');
const ALBUMS_FILE = path.join(ROOT, 'data', 'albums.json');
const IMAGE_EXT = /\.(jpe?g|png|gif|webp|avif)$/i;

const data = JSON.parse(fs.readFileSync(ALBUMS_FILE, 'utf8'));

for (const album of data.albums) {
  const dir = path.join(PHOTOS_DIR, album.id);
  if (!fs.existsSync(dir)) {
    album.photos = [];
    continue;
  }
  album.photos = fs.readdirSync(dir)
    .filter(f => IMAGE_EXT.test(f))
    .sort((a, b) => a.localeCompare(b, 'ru'));
}

fs.writeFileSync(ALBUMS_FILE, JSON.stringify(data, null, 2) + '\n');
console.log('✓ albums.json обновлён');
data.albums.forEach(a => console.log(`  ${a.title}: ${(a.photos || []).length} фото`));
