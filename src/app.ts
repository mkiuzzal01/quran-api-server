import { Hono } from 'hono'
import { cors } from 'hono/cors'
import surah from './routes/surah'
import search from './routes/search'

const app = new Hono()

// Middleware
app.use('*', cors())



//main routes

app.route('/surah', surah)
app.route('/search', search)



export default app
