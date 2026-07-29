import { Hono } from 'hono';
import quranData from '../data/quran.json';
import { response } from '../utils/response';
import { asyncHandler } from '../utils/handler';
import { AyahSearchMatch, TAyah, TQuran } from '../types/TQuran';
import { textNormalize } from '../utils/normalize';
import { parsePagination } from '../utils/pagination';

const quranList = quranData as TQuran[];
const search = new Hono();

search.get(
  '/',
  asyncHandler((c) => {
    const query = textNormalize(c.req.query('q') || '');
    if (!query || query.length < 2) {
      return c.json(response.error('Search query must be at least 2 characters'), 400);
    }
    const { limit, offset } = parsePagination(c.req.query('page'), c.req.query('limit'), 50, 100);
    const rawSurah = Number(c.req.query('surah'));
    const surahFilter = Number.isInteger(rawSurah) && rawSurah > 0 ? rawSurah : null;
    const results: AyahSearchMatch[] = [];
    const pool = surahFilter ? quranList.filter((s) => s.surah === surahFilter) : quranList;
    pool.forEach((surah: TQuran) => {
      surah.ayahs.forEach((ayah: TAyah) => {
        const textEn = textNormalize(ayah.text_en);
        const textAr = textNormalize(ayah.text_ar);
        if (textEn.includes(query) || textAr.includes(query)) {
          results.push({
            surah: surah.surah,
            surah_name_en: surah.name_en,
            surah_name_ar: surah.name_ar,
            ayah_number: ayah.number,
            text_en: ayah.text_en,
            text_ar: ayah.text_ar,
          });
        }
      });
    });
    return c.json(response.success(`Found ${results.length} results`, results.slice(offset, offset + limit)));
  })
);

export default search;
