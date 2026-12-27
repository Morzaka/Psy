# Сайт психолога Галини Євгенівни

Односторінковий сайт на React і Vite. Адреса: https://morzaka.github.io/Psy/

- Тексти, ціни й контакти: `src/content.ts`
- Портрет: покладіть файл у `public/` і впишіть його назву в `portrait` у `src/content.ts`

```sh
npm install
npm run dev      # http://localhost:3000
npm run lint     # перевірка типів
npm run build    # готовий сайт у dist/
```

Кожна зміна в `main` публікується автоматично (`.github/workflows/deploy.yml`).
Для цього в Settings → Pages → Source має бути вибрано «GitHub Actions».
