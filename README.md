# Quran API Server

RESTful JSON API for the Holy Qur'an built with **Node.js**, **TypeScript**, and **Hono**, deployable on Vercel serverless functions.

## Features
- **Complete Corpus**: 114 Surahs and full Arabic/English verses loaded from `src/data/quran.json`
- **Direct Lookup**: Fetch all Surahs (`GET /surah`), single Surah (`GET /surah/:id`), single verse (`GET /surah/:id/:ayah`), or random verse (`GET /random`)
- **Diacritic-Insensitive Search**: Search normalized English and Arabic verses with `GET /search?q=...&surah=&page=&limit=`

## API Endpoints
- `GET /` & `GET /health` — Server status and corpus counts
- `GET /surah?q=` — List or filter all 114 Surahs with `ayah_count`
- `GET /surah/:id` — Full Surah with all Ayahs
- `GET /surah/:id/:ayah` — Single Ayah details
- `GET /surah/stats/summary` — Dataset totals
- `GET /search?q=&surah=&page=1&limit=50` — Paginated full-text search
- `GET /random` — Random Ayah picker

## Tech Stack
- Node.js, TypeScript, Hono (`@hono/node-server`), Vercel (`@vercel/node`)

## Run Locally
```bash
npm install
npm run typecheck
npm run dev
```
Copy `.env.example` to `.env` if customizing `PORT` (defaults to `3001`).
