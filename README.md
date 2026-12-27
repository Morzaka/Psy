# Сайт психолога Галини Євгенівни

Односторінковий сайт на React і Vite. Адреса: https://morzaka.github.io/Psy/

- Тексти, ціни й контакти: `src/content.ts`
- Портрет: `public/portrait.webp`

```sh
npm install
npm run dev      # http://localhost:3000
npm run lint     # перевірка типів
npm run build    # готовий сайт у dist/
```

Кожна зміна в `main` публікується автоматично (`.github/workflows/deploy.yml`).
Для цього в Settings → Pages → Source має бути вибрано «GitHub Actions».

## Cloudflare Pages

Workers & Pages → Create application → Pages → репозиторій `Psy`:

- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `dist`

Збірка сама розпізнає Cloudflare. Після підключення власного домену додайте змінну
`SITE_URL`, наприклад `https://example.com`, і запустіть збірку ще раз: з неї беруться
адреси для Google та соцмереж.
