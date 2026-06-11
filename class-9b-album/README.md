# Архив 9 Б класса — сайт-галерея

Бесплатный сайт с фотографиями и ссылкой на YouTube. Хостинг — GitHub Pages.

## Быстрый старт

### 1. Настрой сайт

Открой `config.json` и замени ссылку на YouTube:

```json
"youtubeUrl": "https://www.youtube.com/@ваш_канал"
```

### 2. Добавь фотографии

Кинь фото в нужную папку:

```
photos/
  1-klass/   ← фото за 1 класс
  2-klass/
  ...
  9-klass/   ← фото за 9 класс
```

Поддерживаются: `.jpg`, `.jpeg`, `.png`, `.gif`, `.webp`

### 3. Обнови список фото

**Windows** (двойной клик или в PowerShell):

```powershell
powershell -ExecutionPolicy Bypass -File scripts\update-albums.ps1
```

**Если установлен Node.js:**

```bash
node scripts/update-albums.js
```

Скрипт сам найдёт все фото в папках и обновит `data/albums.json`.

### 4. Выложи на GitHub Pages (бесплатно)

1. Создай аккаунт на [github.com](https://github.com) (если нет)
2. Создай новый репозиторий, например `9b-klass-album`
3. Загрузи туда всю папку `class-9b-album`
4. Зайди в **Settings → Pages**
5. В **Source** выбери ветку `main`, папку `/ (root)`
6. Сохрани — через 1–2 минуты сайт будет по адресу:

   `https://ТВОЙ_ЛОГИН.github.io/9b-klass-album/`

### 5. QR-код для альбома

Сгенерируй QR на этот адрес на [qr-code-generator.com](https://www.qr-code-generator.com) и вклей в альбом.

---

## Как добавлять фото потом

1. Закинь новые фото в нужную папку (`photos/9-klass/` и т.д.)
2. Запусти `node scripts/update-albums.js`
3. Загрузи изменения на GitHub (через сайт или GitHub Desktop)

Сайт обновится за пару минут.

### Через GitHub Desktop (проще всего с компа)

1. Скачай [GitHub Desktop](https://desktop.github.com)
2. Клонируй свой репозиторий
3. Кинь фото в папки, запусти скрипт
4. Нажми **Commit** → **Push**

### Через сайт github.com (с телефона сложнее, лучше с компа)

Зайди в репозиторий → **Add file** → **Upload files** → перетащи фото в нужную папку.

---

## Переименовать альбомы

Открой `data/albums.json` — там названия и описания. Можешь переименовать «1 класс» в «Лагерь 2020» и т.д.  
Папку `photos/` переименуй соответственно (поле `id` должно совпадать с именем папки).

## Добавить новый альбом

1. Создай папку `photos/выпускной/`
2. Добавь в `data/albums.json`:

```json
{
  "id": "vypusknoj",
  "title": "Выпускной",
  "description": "Лучший день"
}
```

3. Запусти `node scripts/update-albums.js`

---

## Лимиты GitHub (бесплатно)

- Репозиторий до **1 ГБ** — хватит на тысячи фото
- Один файл до **100 МБ** — сжимай большие фото перед загрузкой
- Совет: перед загрузкой уменьши фото до 1920px по длинной стороне (можно на [squoosh.app](https://squoosh.app))
