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

## Cloudflare

https://evgenivna.com.ua/ оновлюється після кожної зміни в `main`.
Build command: `npm run build`, deploy command: `npx wrangler deploy`.
