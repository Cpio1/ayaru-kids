# «Айару» балабақшасы — сайт

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Motion · Lucide. Статический экспорт (`out/`), готов к GitHub Pages.

## Запуск

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # статическая сборка в ./out
npx tsc --noEmit   # проверка типов
npm run lint
```

## Где менять данные

| Что | Файл |
| --- | --- |
| Название, адрес, телефоны, режим работы, группы, кружки, документы, меню, карта | `src/config/kindergarten.ts` |
| Все тексты интерфейса (KZ / RU) | `src/i18n/translations.ts` |

## Фотографии

Просто положите файлы (`.jpg .jpeg .png .webp .avif`) в папки и пересоберите сайт — они подхватятся автоматически при сборке. Пустая папка = красивая иллюстрация-заглушка, битых картинок не будет.

```
public/images/hero/           ← 1 фото для главного экрана (берётся первое по алфавиту)
public/images/about/          ← 1 фото для «Біз туралы»
public/images/groups/group-1/ ← фото 1-топ
public/images/groups/group-2/ ← фото 2-топ
public/images/groups/group-3/ ← фото 3-топ
public/images/gallery/        ← все фото галереи (порядок — по имени: 01.jpg, 02.jpg …)
```

Рекомендуется сжимать фото до ~1600 px по длинной стороне.

## Документы

Добавьте записи в `documents` в `src/config/kindergarten.ts`:

```ts
documents: [
  { title: { kz: "Жарғы", ru: "Устав" }, source: "local", file: "/documents/charter.pdf" }, // файл в public/documents
  { title: { kz: "...", ru: "..." }, source: "gdrive", url: "https://drive.google.com/file/d/<ID>/view" },
  { title: { kz: "...", ru: "..." }, source: "mailru", url: "https://cloud.mail.ru/public/..." },
],
```

- Кнопка «Жүктеу» показывается только там, где скачивание реально работает (локальный PDF, Google Drive, или `downloadUrl` для `source: "link"`). У Mail.ru Cloud — только «Қарау».
- Локальный документ, файла которого нет в `public/documents`, на сайт не попадает.

## Меню питания

Заполните `menu` в конфиге (дни недели → приёмы пищи) — появится блок с вкладками. Пока пусто, показывается «Апталық ас мәзірі жақын арада жарияланады».

## Карта 2GIS

Пока точный адрес неизвестен, кнопка ведёт на поиск района Шугыла в 2GIS. Когда будут координаты, укажите `map.coordinates: { lat, lon }` — кнопка откроет точную точку. При появлении номера здания заполните `address.building`.

## Языки

Казахский — всегда по умолчанию. Русский включается только вручную (переключатель KZ | RU), выбор сохраняется в `localStorage`. Язык браузера, геолокация, IP и т. п. не используются.

## Деплой на GitHub Pages

1. Создайте репозиторий и запушьте проект в ветку `main`.
2. Settings → Pages → Source: **GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` сам проверит типы, линт, соберёт и опубликует сайт.

`basePath` подставляется автоматически (`actions/configure-pages`): для адреса `https://<user>.github.io/<repo>/` — `/<repo>`, для собственного домена — пусто. Для ручной сборки под подпапку: `NEXT_PUBLIC_BASE_PATH=/repo-name npm run build`.

Собственный домен: добавьте его в Settings → Pages (файл `CNAME` в проекте не создан намеренно). Если домен известен, можно задать `NEXT_PUBLIC_SITE_URL=https://домен` для абсолютных Open Graph ссылок.
