import express from 'express';
import Database from 'better-sqlite3';
import { createServer as createViteServer } from 'vite';

const db = new Database('species.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS species (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    description TEXT,
    source TEXT,
    url TEXT,
    wow_index INTEGER,
    score_innovation INTEGER,
    score_utility INTEGER,
    score_potential INTEGER,
    score_tech INTEGER,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '50mb' }));

  app.get('/api/species', (req, res) => {
    const { timeframe } = req.query;
    let dateModifier = '-1 day';
    if (timeframe === 'week') dateModifier = '-7 days';
    if (timeframe === 'month') dateModifier = '-1 month';
    if (timeframe === 'year') dateModifier = '-1 year';

    let query = `SELECT * FROM species ORDER BY wow_index DESC, created_at DESC`;
    if (timeframe && timeframe !== 'all') {
      query = `SELECT * FROM species WHERE created_at >= datetime('now', '${dateModifier}') ORDER BY wow_index DESC, created_at DESC`;
    }

    try {
      const stmt = db.prepare(query);
      const rows = stmt.all();
      res.json(rows);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Database error' });
    }
  });

  app.post('/api/species', (req, res) => {
    const { title, description, source, url, wow_index, score_innovation, score_utility, score_potential, score_tech, image_url } = req.body;
    try {
      const stmt = db.prepare(`
        INSERT INTO species (title, description, source, url, wow_index, score_innovation, score_utility, score_potential, score_tech, image_url)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      const info = stmt.run(title, description, source, url, wow_index, score_innovation, score_utility, score_potential, score_tech, image_url);
      res.json({ id: info.lastInsertRowid });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Database error' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
  }

  app.listen(3000, '0.0.0.0', () => {
    console.log('Server running on port 3000');
  });
}

startServer();
