import { Hono } from 'hono';
import quranData from '../data/quran.json';
import { TQuran } from '../types/TQuran';
import { asyncHandler } from '../utils/handler';
import { response } from '../utils/response';

const quranList = quranData as TQuran[];
const randomRoute = new Hono();

randomRoute.get(
  '/',
  asyncHandler((c) => {
    const surah = quranList[Math.floor(Math.random() * quranList.length)];
    const ayah = surah.ayahs[Math.floor(Math.random() * surah.ayahs.length)];
    return c.json(
      response.success('Random ayah fetched successfully', {
        surah: surah.surah,
        name_ar: surah.name_ar,
        name_en: surah.name_en,
        ayah,
      })
    );
  })
);

export default randomRoute;
