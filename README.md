# Dr. Kshetra

Multilingual farmer knowledge and agricultural support app (V2.1.5 AGRI) in English, Telugu, Tamil, Kannada, Malayalam and Hindi.

## Structure

| Path | Purpose |
| --- | --- |
| `public/index.html` | App shell |
| `public/js/app.js` | Translations, product data, API layer, routing and screens |
| `public/js/farmer-diary.js` | Farmer diary |
| `public/js/startup-guard.js` | Shows a recovery message if startup fails |
| `public/css/styles.css` | Styles |
| `Caddyfile`, `Dockerfile` | Hosting |

The scripts are plain browser scripts sharing globals, so keep their order in `index.html`.

## Run locally

```sh
docker build -t dr-kshetra .
docker run --rm -e PORT=8080 -p 8080:8080 dr-kshetra
```

Open http://localhost:8080. Health check: `/health`.

## Deploy

Live at https://web-production-a265259f.up.railway.app

Railway builds the `Dockerfile` and redeploys on every push to `main`. The `/health` check and region (Singapore) are set on the Railway service.

## Current limits

- Registration uses a demo OTP shown on screen; no SMS is sent.
- Farmer records, diary entries and requests are stored only in the user's browser.
- The assistant uses built-in answers, and crop photo analysis is off, until `aiProxy` and `cropImageProxy` are set in `INTEGRATIONS` (`public/js/app.js`). Keep API keys on that server, never in this repo.
- Weather, mandi prices and locations come from public third-party APIs with their own rate limits.
