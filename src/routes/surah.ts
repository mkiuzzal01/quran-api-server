/**
 * Surah and Ayah retrieval routes.
 */
import { Hono } from 'hono';
import quranData from '../data/quran.json';
import { TQuran } from '../types/TQuran';
import { response } from '../utils/response';
import { asyncHandler } from '../utils/handler';

const quranList = quranData as TQuran[];
const surah = new Hono();

surah.get(
  '/stats/summary',
  asyncHandler((c) => {
    const totalSurahs = quranList.length;
    const totalAyahs = quranList.reduce((sum, s) => sum + s.ayahs.length, 0);
    return c.json(response.success('Dataset summary fetched', { totalSurahs, totalAyahs }));
  })
);

function parsePositiveInt(raw: string): number | null {
  const num = Number(raw);
  return Number.isInteger(num) && num > 0 ? num : null;
}

surah.get(
  '/',
  asyncHandler((c) => {
    const q = c.req.query('q')?.trim().toLowerCase();
    const filtered = q
      ? quranList.filter(
          (s) =>
            s.name_en.toLowerCase().includes(q) ||
            s.name_ar.includes(q) ||
            String(s.surah) === q
        )
      : quranList;
    const result = filtered.map((s) => ({
      id: s.surah,
      name_ar: s.name_ar,
      name_en: s.name_en,
      ayah_count: s.ayahs.length,
    }));

    return c.json(response.success('Surah list fetched successfully', result));
  })
);

surah.get(
  '/:id',
  asyncHandler((c) => {
    const id = parsePositiveInt(c.req.param('id'));
    if (id === null) {
      return c.json(response.error('Surah ID must be a positive integer'), 400);
    }
    const data = quranList.find((s) => s.surah === id);
    if (!data) {
      return c.json(response.error('Surah not found'), 404);
    }
    return c.json(response.success('Surah fetched successfully', data));
  })
);

surah.get(
  '/:id/:ayah',
  asyncHandler((c) => {
    const id = parsePositiveInt(c.req.param('id'));
    const ayahNo = parsePositiveInt(c.req.param('ayah'));
    if (id === null || ayahNo === null) {
      return c.json(response.error('Surah ID and Ayah number must be positive integers'), 400);
    }
    const targetSurah = quranList.find((s) => s.surah === id);
    if (!targetSurah) {
      return c.json(response.error('Surah not found'), 404);
    }
    const ayah = targetSurah.ayahs.find((a) => a.number === ayahNo);
    if (!ayah) {
      return c.json(response.error('Ayah not found in requested Surah'), 404);
    }
    return c.json(
      response.success('Ayah fetched successfully', {
        surah: targetSurah.surah,
        name_ar: targetSurah.name_ar,
        name_en: targetSurah.name_en,
        ayah,
      })
    );
  })
);

export default surah;
