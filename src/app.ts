import { Hono } from 'hono';
import { cors } from 'hono/cors';
import surah from './routes/surah';
import search from './routes/search';
import randomRoute from './routes/random';
import quranData from './data/quran.json';
import { TQuran } from './types/TQuran';
import { response } from './utils/response';

const quranList = quranData as TQuran[];
const app = new Hono();

app.use('*', cors({ origin: '*', allowMethods: ['GET', 'OPTIONS'] }));

app.use('*', async (c, next) => {
  const started = Date.now();
  await next();
  c.header('X-Response-Time', `${Date.now() - started}ms`);
});

app.route('/surah', surah);
app.route('/search', search);
app.route('/random', randomRoute);

app.get('/', (c) => {
  return c.json({
    status: 'Ok',
    message: 'Quran API is running',
  });
});

app.get('/health', (c) => {
  const totalAyahs = quranList.reduce((acc, s) => acc + s.ayahs.length, 0);
  return c.json(
    response.success('Quran API healthy', {
      surahs: quranList.length,
      ayahs: totalAyahs,
    })
  );
});

app.notFound((c) => {
  return c.json(response.error('Route not found'), 404);
});

app.onError((err, c) => {
  console.error(err);
  return c.json(response.error('Internal Server Error'), 500);
});

export default app;
