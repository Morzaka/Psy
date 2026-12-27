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

## Cloudflare Workers

Worker підключено до цього репозиторію. Налаштування в Settings → Build:

- Production branch: `main`
- Build command: порожньо, Wrangler збирає сайт сам (`build` у `wrangler.jsonc`)
- Deploy command: `npx wrangler deploy`
- Build variable `SITE_URL`: адреса сайту, наприклад `https://example.com`. З неї беруться
  посилання для Google та соцмереж.

Решта параметрів у `wrangler.jsonc`. Домени додаються в Cloudflare, а не в цьому файлі.
