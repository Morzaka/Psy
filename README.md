# Сайт психолога Галини Євгенівни

Односторінковий сайт на React і Vite. Адреса: https://evgenivna.com.ua/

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

Worker лише віддає готові файли, без серверного коду. Параметри у `wrangler.jsonc`,
адреса сайту для Google та соцмереж у `vite.config.ts`. Домени додаються в Cloudflare, а не в цьому файлі.
