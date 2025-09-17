const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const INVIDIOUS_BASE = 'https://yewtu.cafe';

// 🔓 CORS を有効にする（すべてのオリジンを許可）
app.use(cors());

// API: /api/search
app.get('/api/search', async (req, res) => {
  const q = req.query.q;
  if (!q) return res.status(400).json({ error: 'Missing q' });
  try {
    const url = `${INVIDIOUS_BASE}/api/v1/search?q=${encodeURIComponent(q)}&type=video&limit=10`;
    const r = await fetch(url);
    const json = await r.json();
    res.json(json);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
