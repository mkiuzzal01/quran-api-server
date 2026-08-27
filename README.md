# Quran API Server

RESTful JSON API for the Holy Qur'an built with **Node.js**, **TypeScript**, and **Hono**, deployable on Vercel serverless functions.

## Features
- **Complete Corpus**: 114 Surahs and full Arabic/English verses loaded from `src/data/quran.json`
- **Direct Lookup**: Fetch all Surahs (`GET /surah`), single Surah (`GET /surah/:id`), single verse (`GET /surah/:id/:ayah`), or random verse (`GET /random`)
- **Diacritic-Insensitive Search**: Search normalized English and Arabic verses with `GET /search?q=...&surah=&page=&limit=`
