import { kv } from '@vercel/kv';

const KV_KEY = 'roadmap_data';

export default async function handler(req, res) {
  // Simple token auth — set ROADMAP_TOKEN in Vercel env vars
  const token = process.env.ROADMAP_TOKEN;
  if (token) {
    const sent = req.headers['x-token'] || '';
    if (sent !== token) {
      return res.status(401).json({ error: 'Invalid token' });
    }
  }

  if (req.method === 'GET') {
    try {
      const data = await kv.get(KV_KEY);
      return res.status(200).json(data || { projects: [], activeTab: 0 });
    } catch (e) {
      return res.status(500).json({ error: 'Failed to read data' });
    }
  }

  if (req.method === 'POST') {
    try {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      await kv.set(KV_KEY, body);
      return res.status(200).json({ ok: true });
    } catch (e) {
      return res.status(500).json({ error: 'Failed to save data' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
