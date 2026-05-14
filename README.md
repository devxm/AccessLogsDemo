# AccessLogsDemo

A small Next.js app for generating varied HTTP access logs for demos.

## Pages

- `/` — Optimus Prime appreciation home page
- `/api-tester` — buttons that fire requests at the API routes to generate access logs

## API routes

| Path | Methods | Notes |
|---|---|---|
| `/api/health` | GET, HEAD | Always 200 |
| `/api/battle` | GET, POST | Returns battle outcomes |
| `/api/megatron` | GET, POST | Always 500 (Megatron is unreliable) |
| `/api/secret` | GET | Always 401 |
| `/api/redirect` | GET | 301 / 302 based on `?type=` |

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy

`amplify.yml` is configured for AWS Amplify Hosting (Next.js SSR build).
