import { Hono } from 'hono'
import quran from '../data/quran.json'
import { response } from '../utils/response'
import { asyncHandler } from '../utils/handler'
import { TAyah, TQuran } from '../types/TQuran'
import { textNormalize } from '../utils/normalize'

const search = new Hono()

search.get(
  '/',
  asyncHandler((c) => {
    const query = textNormalize(c.req.query('q') || '')

    if (!query) {
      return c.json(response.error('Search query is required'), 400)
    }

    const results: any[] = []

    quran.forEach((surah: TQuran) => {
      surah.ayahs.forEach((ayah: TAyah) => {
        const textEn = textNormalize(ayah.text_en)
        const textAr = textNormalize(ayah.text_ar)


  })
)

export default search
