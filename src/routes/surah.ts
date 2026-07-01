import { Hono } from 'hono';
import quranData from '../data/quran.json';
import { TQuran } from '../types/TQuran';
import { response } from '../utils/response';
import { asyncHandler } from '../utils/handler';

const quranList = quranData as TQuran[];
const surah = new Hono();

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

export default surah;
