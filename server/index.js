import express from 'express';
import { listings } from '../src/data/listings';
const app = express();
const port = Number(process.env.PORT ?? 8787);
app.use(express.json());
app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.get('/api/listings', (req, res) => {
    const city = typeof req.query.city === 'string' ? req.query.city : undefined;
    res.json(city ? listings.filter((item) => item.city === city) : listings);
});
app.listen(port, () => console.log(`Homebase API running on http://localhost:${port}`));
